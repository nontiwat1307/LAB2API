import { Equipment } from '../equipments.data';

export class CreateEquipmentDto {
  name: string;
  type: Equipment['type'];
  status: Equipment['status'];
  pricePerDay: number;
  year: number;
}
