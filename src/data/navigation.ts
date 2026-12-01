import type { NavItem, PageRoute } from '../types';

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    label: 'Home',
    path: '/',
    title: 'Dream Signage | 3D Sign Boards, Branding & Printing in Karachi',
    description:
      'Dream Signage provides custom 3D LED sign boards, acrylic letters, ACP sign boards, commercial signage, interior branding, and printing in Karachi since 2016.',
  },
  {
    label: 'About Us',
    path: '/about',
    title: 'About Dream Signage | Signage & Branding Company Since 2016',
    description:
      'Learn about Dream Signage in Nazimabad, Karachi — delivering signage, branding, interior visual merchandising, and printing solutions since 2016.',
  },
  {
    label: 'Services',
    path: '/services',
    title: 'Our Services | 3D Signage, Illuminated Signs & Installation in Karachi',
    description:
      'Explore Dream Signage services: 3D lettering, illuminated signage, commercial outdoor sign boards, branding & printing, interior branding, and signage installation.',
  },
  {
    label: 'Work',
    path: '/work',
    title: 'Our Work | 3D LED Sign Boards, Acrylic Letters & ACP Signage Portfolio',
    description:
      'Browse Dream Signage capabilities across 3D LED sign boards, acrylic letters, ACP sign boards, stainless steel letters, LED neon signs, and office signage.',
  },
  {
    label: 'Clients',
    path: '/clients',
    title: 'Clients | Brands We Have Worked With — Dream Signage Karachi',
    description:
      'View the client portfolio directory supplied by Dream Signage across food & beverage, retail, banking, automotive, FMCG, healthcare, and institutional sectors.',
  },
  {
    label: 'Order Now',
    path: '/order',
    isPrimaryCta: true,
    title: 'Order Now | Customize Your 3D Signage & Request a WhatsApp Quote',
    description:
      'Configure your custom 3D sign board, dimensions, material, and LED lighting preferences to send a direct quotation request to Dream Signage on WhatsApp.',
  },
  {
    label: 'Contact Us',
    path: '/contact',
    title: 'Contact Us | Dream Signage Nazimabad, Karachi',
    description:
      'Contact Dream Signage in Block 1, Nazimabad, Karachi by phone, WhatsApp (+92 345 8866688), or email for commercial sign boards and branding projects.',
  },
];

export const VALID_ROUTES: PageRoute[] = NAVIGATION_ITEMS.map((item) => item.path);

export function getNavMetadata(path: PageRoute): NavItem {
  return NAVIGATION_ITEMS.find((item) => item.path === path) ?? NAVIGATION_ITEMS[0];
}
