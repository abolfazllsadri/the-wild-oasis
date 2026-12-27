import type { MobileLayout } from '@/ui/data/Table';

// Phone layout: photo on the left, details on the right
export const CABIN_CARD: MobileLayout = {
  breakpoint: 620,
  columns: '9.6rem minmax(0, 1fr) auto',
  slots: ['photo', 'name', 'capacity', 'price', 'discount', 'menu'],
  areas: ['photo name menu', 'photo capacity capacity', 'photo price discount'],
};
