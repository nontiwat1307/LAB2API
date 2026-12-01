import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/memory-store';
import { paginate } from '../common/query';
import { Menu, menus } from './menus.data';

@Injectable()
export class MenusService extends MemoryStore<Menu> {
  constructor() {
    super(menus, 'เมนู');
  }

  findAll(filter: { shop?: string; maxPrice?: number }, page: number, limit: number) {
    const shop = filter.shop?.toLowerCase();
    const filtered = this.items.filter(
      (m) =>
        (shop === undefined || m.shop.toLowerCase() === shop) &&
        (filter.maxPrice === undefined || m.price <= filter.maxPrice),
    );
    return paginate(filtered, page, limit);
  }

  // ค้นจากชื่ออาหารและชื่อร้าน
  search(keyword: string) {
    return this.items.filter((m) =>
      `${m.name} ${m.shop}`.toLowerCase().includes(keyword),
    );
  }
}
