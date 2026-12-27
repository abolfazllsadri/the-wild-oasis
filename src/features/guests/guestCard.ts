import type { MobileLayout } from '@/ui/data/Table';

// Phone layout: name and menu on top, details below
export const GUEST_CARD: MobileLayout = {
  breakpoint: 680,
  columns: 'minmax(0, 1fr) auto',
  slots: ['name', 'email', 'id', 'nationality', 'menu'],
  areas: ['name menu', 'email email', 'id nationality'],
};
