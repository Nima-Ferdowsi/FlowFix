export const quickActions = [
  'Leaking toilet',
  'Low water pressure',
  'Clogged drain',
  'Water heater not working',
  'Pipe burst',
  'What are your prices?',
  'What areas do you serve?',
  'Membership plans',
];

export const aiPlumberNavItems = ['Services', 'Reviews', 'About'];

export interface FooterColumn {
  title: string;
  links: string[];
}

export const aiFooterColumns: FooterColumn[] = [
  { title: 'Services', links: ['Emergency Services', 'Leak Detection', 'Pipe Repair'] },
  { title: 'Company', links: ['Service Areas', 'Careers', 'About Us'] },
  { title: 'Support', links: ['Privacy Policy', 'Terms of Service', 'Help Center'] },
];
