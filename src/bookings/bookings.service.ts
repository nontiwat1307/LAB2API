import { Injectable } from '@nestjs/common';
import { MemoryStore } from '../common/memory-store';
import { paginate } from '../common/query';
import { Booking, bookings } from './bookings.data';

@Injectable()
export class BookingsService extends MemoryStore<Booking> {
  constructor() {
    super(bookings, 'การจอง');
  }

  findAll(filter: { room?: Booking['room']; date?: string }, page: number, limit: number) {
    const filtered = this.items.filter(
      (b) =>
        (filter.room === undefined || b.room === filter.room) &&
        (filter.date === undefined || b.date === filter.date),
    );
    return paginate(filtered, page, limit);
  }

  // ค้นจากชื่อผู้จอง
  search(keyword: string) {
    return this.items.filter((b) => b.bookedBy.toLowerCase().includes(keyword));
  }
}
