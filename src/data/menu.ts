/** Menu. Prices are in VND. `featured` items also show on the home page. */
export interface MenuItem {
  name: { vi: string; en: string };
  note?: { vi: string; en: string };
  price: number;
  featured?: boolean;
}

export interface MenuSection {
  title: { vi: string; en: string };
  items: MenuItem[];
}

export const menu: MenuSection[] = [
  {
    title: { vi: 'Cà phê phin', en: 'Phin coffee' },
    items: [
      {
        name: { vi: 'Phin đen đá', en: 'Iced black phin' },
        note: { vi: 'Robusta rang mộc, đậm và hậu ngọt', en: 'Plain-roasted Robusta, bold with a sweet finish' },
        price: 25000,
        featured: true,
      },
      {
        name: { vi: 'Phin sữa đá', en: 'Iced phin with condensed milk' },
        price: 29000,
        featured: true,
      },
      {
        name: { vi: 'Bạc xỉu', en: 'Bac xiu (milk-forward)' },
        price: 32000,
      },
      {
        name: { vi: 'Cà phê muối', en: 'Salted cream coffee' },
        note: { vi: 'Kem muối đánh tay', en: 'Hand-whipped salted cream' },
        price: 35000,
        featured: true,
      },
    ],
  },
  {
    title: { vi: 'Espresso', en: 'Espresso bar' },
    items: [
      { name: { vi: 'Espresso', en: 'Espresso' }, price: 30000 },
      { name: { vi: 'Americano', en: 'Americano' }, price: 35000 },
      { name: { vi: 'Latte', en: 'Latte' }, price: 45000 },
      {
        name: { vi: 'Cold brew Culi', en: 'Peaberry cold brew' },
        note: { vi: 'Ủ lạnh 18 giờ', en: 'Steeped for 18 hours' },
        price: 45000,
        featured: true,
      },
    ],
  },
  {
    title: { vi: 'Không cà phê', en: 'Not coffee' },
    items: [
      { name: { vi: 'Trà đào cam sả', en: 'Peach, orange & lemongrass tea' }, price: 39000 },
      { name: { vi: 'Ca cao Đắk Lắk', en: 'Dak Lak cocoa' }, price: 39000 },
      { name: { vi: 'Nước ép theo mùa', en: 'Seasonal juice' }, price: 35000 },
    ],
  },
  {
    title: { vi: 'Ăn nhẹ', en: 'Bites' },
    items: [
      { name: { vi: 'Bánh mì que', en: 'Stick baguette' }, price: 15000 },
      { name: { vi: 'Bánh chuối nướng', en: 'Baked banana cake' }, price: 25000 },
      { name: { vi: 'Croissant bơ', en: 'Butter croissant' }, price: 30000 },
    ],
  },
];
