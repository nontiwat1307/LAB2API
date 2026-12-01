import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/memory-store';
import { paginate } from '../common/query';
import { Equipment, equipments } from './equipments.data';

@Injectable()
export class EquipmentsService extends MemoryStore<Equipment> {
  constructor() {
    super(equipments, 'อุปกรณ์');
  }

  findAll(
    filter: { type?: Equipment['type']; status?: Equipment['status'] },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (e) =>
        (filter.type === undefined || e.type === filter.type) &&
        (filter.status === undefined || e.status === filter.status),
    );
    return paginate(filtered, page, limit);
  }

  search(keyword: string) {
    return this.items.filter((e) => e.name.toLowerCase().includes(keyword));
  }
}
