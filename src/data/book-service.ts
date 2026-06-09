export interface BookableService {
  name: string;
  icon: string;
  price: number;
}

export const bookableServices: BookableService[] = [
  { name: 'Leak Repair', icon: 'water_damage', price: 150 },
  { name: 'Drain Cleaning', icon: 'sanitizer', price: 120 },
  { name: 'Water Heater', icon: 'hot_tub', price: 200 },
  { name: 'Toilet/Fixtures', icon: 'chair_alt', price: 130 },
  { name: 'Pipe Rerouting', icon: 'rebase_edit', price: 450 },
  { name: 'Inspection', icon: 'search_check', price: 99 },
];

export const timeSlots = [
  '8:00 - 10:00 AM',
  '10:00 - 12:00 PM',
  '1:00 - 3:00 PM',
  '3:00 - 5:00 PM',
];

export const stepLabels = ['Service', 'Schedule', 'Priority', 'Details'];

export const navLinks = [
  { label: 'Services', to: '/' },
  { label: 'Reviews', to: '/' },
  { label: 'About', to: '/' },
];
