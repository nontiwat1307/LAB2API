import { BadRequestException } from '@nestjs/common';
import { isValidDate } from './validation';

export const MAX_LIMIT = 50;

function toInt(value: unknown): number | null {
  if (typeof value !== 'string' || !/^\d+$/.test(value)) return null;
  const n = Number(value);
  return Number.isSafeInteger(n) ? n : null;
}

/** page ค่าเริ่มต้น 1, limit ค่าเริ่มต้น 10 เพดาน 50 */
export function parsePagination(page: unknown = '1', limit: unknown = '10') {
  const pageNumber = toInt(page);
  const limitNumber = toInt(limit);
  if (pageNumber === null || pageNumber < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  if (limitNumber === null || limitNumber < 1 || limitNumber > MAX_LIMIT) {
    throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
  }
  return { page: pageNumber, limit: limitNumber };
}

/** ตัวกรองจำนวนเต็มตั้งแต่ 0 ขึ้นไป ไม่ส่งมาคืน undefined */
export function parseNonNegativeInt(name: string, value: unknown): number | undefined {
  if (value === undefined) return undefined;
  const n = toInt(value);
  if (n === null) {
    throw new BadRequestException(`${name} ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป`);
  }
  return n;
}

/** ตัวกรองที่รับเฉพาะค่าที่กำหนด ไม่ส่งมาคืน undefined */
export function parseEnumFilter<T extends string>(
  name: string,
  value: unknown,
  allowed: readonly T[],
): T | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !allowed.includes(value as T)) {
    throw new BadRequestException(`${name} ต้องเป็นหนึ่งใน ${allowed.join(', ')}`);
  }
  return value as T;
}

/** ตัวกรองข้อความธรรมดา ไม่ส่งมาคืน undefined */
export function parseTextFilter(name: string, value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || value.trim() === '') {
    throw new BadRequestException(`${name} ต้องเป็นข้อความที่ไม่ว่าง`);
  }
  return value.trim();
}

/** ตัวกรองวันที่รูปแบบ YYYY-MM-DD */
export function parseDateFilter(name: string, value: unknown): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !isValidDate(value)) {
    throw new BadRequestException(`${name} ต้องเป็นวันที่รูปแบบ YYYY-MM-DD ที่มีอยู่จริง`);
  }
  return value;
}

/** คำค้นของ /search ต้องมีและไม่ว่าง */
export function requireKeyword(q: unknown): string {
  if (typeof q !== 'string' || q.trim() === '') {
    throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
  }
  return q.trim().toLowerCase();
}

export function paginate<T>(items: T[], page: number, limit: number) {
  const start = (page - 1) * limit;
  return {
    data: items.slice(start, start + limit),
    meta: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
}
