import type { LucideIcon } from 'lucide-react';

export type Destination = { href: string; label: string };
export type MenuSection = { title: string; items: Destination[] };
export type MenuCopy = { allLabel: string; subtitle: string; allHref: string };
export interface MenuItem extends Destination {
  id: string;
  megaMenuId: string;
  icon: LucideIcon;
  sections: MenuSection[];
}
