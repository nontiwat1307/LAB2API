import { Module } from '@nestjs/common';
import { BookingsModule } from './bookings/bookings.module';
import { EquipmentsModule } from './equipments/equipments.module';
import { MenusModule } from './menus/menus.module';

@Module({ imports: [EquipmentsModule, MenusModule, BookingsModule] })
export class AppModule {}
