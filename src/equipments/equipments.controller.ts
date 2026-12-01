import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import {
  parseEnumFilter, parsePagination, requireKeyword,
} from '../common/query';
import { Schema, validateCreate, validatePatch } from '../common/validation';
import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { EQUIPMENT_STATUSES, EQUIPMENT_TYPES } from './equipments.data';
import { EquipmentsService } from './equipments.service';

const schema: Schema = {
  name: { kind: 'string', min: 1, max: 120 },
  type: { kind: 'enum', values: EQUIPMENT_TYPES },
  status: { kind: 'enum', values: EQUIPMENT_STATUSES },
  pricePerDay: { kind: 'int', min: 0, max: 5000 },
  year: { kind: 'int', min: 2550, max: 2569 },
};

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
    @Query('type') type?: unknown,
    @Query('status') status?: unknown,
    @Query('page') page?: unknown,
    @Query('limit') limit?: unknown,
  ) {
    const filter = {
      type: parseEnumFilter('type', type, EQUIPMENT_TYPES),
      status: parseEnumFilter('status', status, EQUIPMENT_STATUSES),
    };
    const p = parsePagination(page, limit);
    return this.equipmentsService.findAll(filter, p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่ก่อน :id เสมอ
  @Get('search')
  search(@Query('q') q?: unknown) {
    return { data: this.equipmentsService.search(requireKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateEquipmentDto) {
    const input = validateCreate<CreateEquipmentDto>(schema, body);
    return this.equipmentsService.create(input);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateEquipmentDto) {
    const changes = validatePatch<UpdateEquipmentDto>(schema, body);
    return this.equipmentsService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}
