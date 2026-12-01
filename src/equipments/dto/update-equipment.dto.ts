import { Equipment } from '../equipments.data';

export class UpdateEquipmentDto {
  name?: string;
  type?: Equipment['type'];
  status?: Equipment['status'];
  pricePerDay?: number;
  year?: number;
}
