import {
  Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query,
} from '@nestjs/common';
import {
  parseNonNegativeInt, parsePagination, parseTextFilter, requireKeyword,
} from '../common/query';
import { Schema, validateCreate, validatePatch } from '../common/validation';
import { CreateMenuDto } from './dto/create-menu.dto';
import { UpdateMenuDto } from './dto/update-menu.dto';
import { MENU_CATEGORIES } from './menus.data';
import { MenusService } from './menus.service';

const schema: Schema = {
  name: { kind: 'string', min: 1, max: 120 },
  shop: { kind: 'string', min: 1, max: 60 },
  category: { kind: 'enum', values: MENU_CATEGORIES },
  price: { kind: 'int', min: 10, max: 500 },
  spicyLevel: { kind: 'int', min: 0, max: 5 },
};

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
  findAll(
    @Query('shop') shop?: unknown,
    @Query('maxPrice') maxPrice?: unknown,
    @Query('page') page?: unknown,
    @Query('limit') limit?: unknown,
  ) {
    const filter = {
      shop: parseTextFilter('shop', shop),
      maxPrice: parseNonNegativeInt('maxPrice', maxPrice),
    };
    const p = parsePagination(page, limit);
    return this.menusService.findAll(filter, p.page, p.limit);
  }

  // เส้นทางคงที่ต้องอยู่ก่อน :id เสมอ
  @Get('search')
  search(@Query('q') q?: unknown) {
    return { data: this.menusService.search(requireKeyword(q)) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateMenuDto) {
    const input = validateCreate<CreateMenuDto>(schema, body);
    return this.menusService.create(input);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: UpdateMenuDto) {
    const changes = validatePatch<UpdateMenuDto>(schema, body);
    return this.menusService.update(id, changes);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}
