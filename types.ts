
export const MENU_ITEMS = [
  'Home',
  'Products',
  'Design & Construct',
  'Projects',
  'DCA Storage',
  'Research & Development',
  'Storage Systems',
  'About Us', // 새 메뉴 추가
  'Media', // 새 메뉴 추가
] as const;

export type Page = typeof MENU_ITEMS[number];
