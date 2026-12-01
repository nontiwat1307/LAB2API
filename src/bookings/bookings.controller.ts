import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import {
  parseDateFilter, parseEnumFilter, parsePagination, requireKeyword,
} from '../common/query';
import { Schema, validateCreate, validatePatch } from '../common/validation';
import { ROOMS } from './bookings.data';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';

const schema: Schema = {
  room: { kind: 'enum', values: ROOMS },
  bookedBy: { kind: 'string', min: 1, max: 80 },
  date: { kind: 'date' },
  startHour: { kind: 'int', min: 8, max: 18 },
  hours: { kind: 'int', min: 1, max: 4 },
};

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  findAll(
    @Query('room') room?: unknown,
    @Query('date') date?: unknown,
    @Query('page') page?: unknown,
    @Query('limit') limit?: unknown,
  ) {
    const filter = {
      room: parseEnumFilter('room', room, ROOMS),
      date: parseDateFilter('date', date),
    };
    const p = parsePagination(page, limit);
    return this.bookingsService.findAll(filter, p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่ก่อน :id เสมอ
  @Get('search')
  search(@Query('q') q?: unknown) {
    return { data: this.bookingsService.search(requireKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateBookingDto) {
    const input = validateCreate<CreateBookingDto>(schema, body);
    return this.bookingsService.create(input);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateBookingDto) {
    const changes = validatePatch<UpdateBookingDto>(schema, body);
    return this.bookingsService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}
