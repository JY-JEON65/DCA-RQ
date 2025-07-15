
export const MENU_ITEMS = [
  'Home',
  'Products',
  'Design & Construct',
  'Projects',
  'CA storage',
  'Research & Development',
  'Storage systems',
] as const;

export type Page = typeof MENU_ITEMS[number];
