/**
 * Everything a café owner edits lives in this file and in menu.ts.
 * All sample values below (name, address, phone, hours) are placeholders.
 */
export type Locale = 'vi' | 'en';
export const locales: Locale[] = ['vi', 'en'];

export const site = {
  name: 'Nhà Phin',
  phone: '0900000000',
  phoneDisplay: '0900 000 000',
  /** Zalo, Messenger or any booking link. Leave empty to use the phone number. */
  bookingUrl: '',
  email: 'hello@example.com',
  address: '12 Đường Mẫu, Buôn Ma Thuột, Đắk Lắk',
  /** Text Google Maps searches for in the embedded map. */
  mapQuery: 'Buôn Ma Thuột, Đắk Lắk',
  instagram: '',
  facebook: '',
  /** Opening hours: day index 0 = Sunday. Times are 24h "HH:MM". */
  hours: [
    { days: [1, 2, 3, 4, 5], open: '06:30', close: '22:00' },
    { days: [0, 6], open: '07:00', close: '22:30' },
  ],
  priceRange: '₫₫',
};

/** UI and page copy. Every key must exist in both locales. */
export const copy = {
  vi: {
    nav: { menu: 'Thực đơn', story: 'Câu chuyện', visit: 'Ghé quán' },
    book: 'Đặt bàn',
    heroEyebrow: 'Cà phê Robusta Đắk Lắk · Rang tại quán',
    heroTitle: 'Một ly phin chậm cho buổi sáng của bạn',
    heroLead:
      'Hạt Robusta từ vườn Cư M’gar, rang mộc mỗi tuần, pha phin truyền thống hoặc espresso theo ý bạn.',
    seeMenu: 'Xem thực đơn',
    signatureTitle: 'Món nên thử',
    storyTitle: 'Từ vườn đến ly',
    storyBody: [
      'Nhà Phin bắt đầu từ một mảnh vườn cà phê nhỏ ở Đắk Lắk. Chúng tôi chọn hạt chín đỏ, phơi trên giàn tre và rang mẻ nhỏ để giữ vị đậm, hậu ngọt của Robusta.',
      'Quán là chỗ để ngồi lâu: bàn rộng, ổ cắm ở mọi góc, wifi ổn định và không ai giục bạn về.',
    ],
    facts: [
      { value: '100%', label: 'Robusta & Culi Đắk Lắk' },
      { value: '7 ngày', label: 'mỗi mẻ rang tươi' },
      { value: '40 chỗ', label: 'trong nhà và sân vườn' },
    ],
    visitTitle: 'Ghé quán',
    hoursTitle: 'Giờ mở cửa',
    addressTitle: 'Địa chỉ',
    contactTitle: 'Liên hệ',
    openNow: 'Đang mở cửa',
    closedNow: 'Đã đóng cửa',
    menuTitle: 'Thực đơn',
    menuLead: 'Giá đã gồm VAT. Hỏi nhân viên nếu bạn muốn ít ngọt hoặc thêm sữa hạt.',
    days: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    credit: 'Giao diện Robusta, thiết kế bởi',
    switchLang: 'English',
    currency: (n: number) => `${new Intl.NumberFormat('vi-VN').format(n)}đ`,
  },
  en: {
    nav: { menu: 'Menu', story: 'Our story', visit: 'Visit' },
    book: 'Book a table',
    heroEyebrow: 'Dak Lak Robusta · Roasted in house',
    heroTitle: 'A slow phin coffee for your morning',
    heroLead:
      'Robusta beans from Cu M’gar farms, roasted every week, brewed the traditional phin way or as espresso.',
    seeMenu: 'See the menu',
    signatureTitle: 'House favourites',
    storyTitle: 'From farm to cup',
    storyBody: [
      'Nhà Phin started from a small coffee farm in Dak Lak. We pick ripe red cherries, sun-dry them on bamboo racks and roast in small batches to keep Robusta’s bold body and sweet finish.',
      'The café is made for staying: wide tables, power outlets in every corner, steady wifi and nobody rushing you out.',
    ],
    facts: [
      { value: '100%', label: 'Dak Lak Robusta & Peaberry' },
      { value: '7 days', label: 'from roast to cup' },
      { value: '40 seats', label: 'indoors and in the garden' },
    ],
    visitTitle: 'Visit us',
    hoursTitle: 'Opening hours',
    addressTitle: 'Address',
    contactTitle: 'Contact',
    openNow: 'Open now',
    closedNow: 'Closed now',
    menuTitle: 'Menu',
    menuLead: 'Prices include VAT. Ask us for less sugar or plant milk.',
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    credit: 'Robusta theme, designed by',
    switchLang: 'Tiếng Việt',
    currency: (n: number) => `${new Intl.NumberFormat('en-US').format(n)} ₫`,
  },
} as const;

/** Prefix a path with the deploy base and locale, e.g. href('en', 'menu/'). */
export function href(locale: Locale, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return `${base}${locale === 'vi' ? '' : 'en/'}${path}`;
}
