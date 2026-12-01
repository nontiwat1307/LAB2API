import { Menu } from '../menus.data';

export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: Menu['category'];
  price?: number;
  spicyLevel?: number;
}
