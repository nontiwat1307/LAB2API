export const MENU_CATEGORIES = ['rice', 'noodle', 'drink', 'dessert'] as const;

export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: (typeof MENU_CATEGORIES)[number];
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูกรอบ', shop: 'ร้านป้าแดง', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ข้าวมันไก่', shop: 'ร้านลุงชัย', category: 'rice', price: 45, spicyLevel: 0 },
  { id: 3, name: 'ก๋วยเตี๋ยวเรือหมู', shop: 'ร้านป้าแดง', category: 'noodle', price: 50, spicyLevel: 2 },
  { id: 4, name: 'ผัดไทยกุ้งสด', shop: 'ร้านลุงชัย', category: 'noodle', price: 70, spicyLevel: 1 },
  { id: 5, name: 'ชาเย็น', shop: 'ร้านน้ำใส', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 6, name: 'กาแฟเย็น', shop: 'ร้านน้ำใส', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 7, name: 'บัวลอยไข่หวาน', shop: 'ร้านหวานเย็น', category: 'dessert', price: 30, spicyLevel: 0 },
  { id: 8, name: 'ข้าวเหนียวมะม่วง', shop: 'ร้านหวานเย็น', category: 'dessert', price: 60, spicyLevel: 0 },
  { id: 9, name: 'ส้มตำไทยไข่เค็ม', shop: 'ร้านป้าแดง', category: 'rice', price: 40, spicyLevel: 5 },
  { id: 10, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ร้านลุงชัย', category: 'noodle', price: 55, spicyLevel: 0 },
];
