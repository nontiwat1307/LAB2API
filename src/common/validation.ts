import { BadRequestException } from '@nestjs/common';

/** กฎตรวจสอบเขตข้อมูลหนึ่งตัว */
export type Rule =
  | { kind: 'string'; min: number; max: number }
  | { kind: 'enum'; values: readonly string[] }
  | { kind: 'int'; min: number; max: number }
  | { kind: 'date' }; // YYYY-MM-DD และต้องเป็นวันที่มีจริง

export type Schema = Record<string, Rule>;

export function isValidDate(value: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(2000, mo - 1, d));
  dt.setUTCFullYear(y);
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function checkField(name: string, rule: Rule, value: unknown): string | null {
  switch (rule.kind) {
    case 'string': {
      if (typeof value !== 'string') return `${name} ต้องเป็นข้อความ`;
      const len = value.trim().length;
      if (len < rule.min || len > rule.max) {
        return `${name} ต้องมีความยาว ${rule.min} ถึง ${rule.max} อักขระ`;
      }
      return null;
    }
    case 'enum':
      if (typeof value !== 'string' || !rule.values.includes(value)) {
        return `${name} ต้องเป็นหนึ่งใน ${rule.values.join(', ')}`;
      }
      return null;
    case 'int':
      if (typeof value !== 'number' || !Number.isInteger(value)) {
        return `${name} ต้องเป็นจำนวนเต็ม`;
      }
      if (value < rule.min || value > rule.max) {
        return `${name} ต้องอยู่ระหว่าง ${rule.min} ถึง ${rule.max}`;
      }
      return null;
    case 'date':
      if (typeof value !== 'string' || !isValidDate(value)) {
        return `${name} ต้องเป็นวันที่รูปแบบ YYYY-MM-DD ที่มีอยู่จริง`;
      }
      return null;
  }
}

function validate(schema: Schema, body: unknown, partial: boolean): Record<string, unknown> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new BadRequestException('Body ต้องเป็นอ็อบเจกต์ JSON');
  }
  const input = body as Record<string, unknown>;
  const errors: string[] = [];

  // ไม่รับเขตข้อมูลที่ไม่รู้จัก (รวมถึง id ซึ่งระบบเป็นผู้กำหนดเอง)
  const extra = Object.keys(input).filter((k) => !(k in schema));
  if (extra.length > 0) {
    errors.push(`ไม่อนุญาตให้ส่งเขตข้อมูล: ${extra.join(', ')}`);
  }

  const result: Record<string, unknown> = {};
  for (const [name, rule] of Object.entries(schema)) {
    if (!(name in input) || input[name] === undefined) {
      if (!partial) errors.push(`ต้องระบุ ${name}`);
      continue;
    }
    const err = checkField(name, rule, input[name]);
    if (err) {
      errors.push(err);
    } else {
      const v = input[name];
      result[name] = typeof v === 'string' && rule.kind === 'string' ? v.trim() : v;
    }
  }

  if (partial && Object.keys(input).length === 0) {
    errors.push('ต้องส่งอย่างน้อยหนึ่งเขตข้อมูลที่ต้องการแก้ไข');
  }
  if (errors.length > 0) throw new BadRequestException(errors.join('; '));
  return result;
}

/** POST: ต้องส่งครบทุกเขตข้อมูล */
export function validateCreate<T>(schema: Schema, body: unknown): T {
  return validate(schema, body, false) as T;
}

/** PATCH: ส่งเฉพาะบางเขตข้อมูลได้ แต่ต้องมีอย่างน้อยหนึ่งตัว */
export function validatePatch<T>(schema: Schema, body: unknown): Partial<T> {
  return validate(schema, body, true) as Partial<T>;
}
