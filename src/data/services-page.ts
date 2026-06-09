export interface ServiceCard {
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  desc: string;
  price: string;
  badge: string | null;
  badgeColor: string;
  category: 'all' | 'residential' | 'commercial';
}

export const servicesPageCards: ServiceCard[] = [
  {
    icon: 'emergency_home',
    iconBg: 'bg-tertiary-container/10',
    iconColor: 'text-tertiary',
    title: "24/7 Emergency Repair",
    desc: "Burst pipes, severe flooding, or gas leaks. We arrive within 60 minutes with a fully stocked truck to resolve crises immediately.",
    price: '$189',
    badge: 'POPULAR',
    badgeColor: 'bg-tertiary-container text-on-tertiary-container',
    category: 'residential',
  },
  {
    icon: 'handyman',
    iconBg: 'bg-primary-container/10',
    iconColor: 'text-primary',
    title: "Advanced Pipe Repair",
    desc: "Trenchless pipe relining and precision copper repair using high-end diagnostics to minimize property damage and maximize longevity.",
    price: '$249',
    badge: null,
    badgeColor: '',
    category: 'residential',
  },
  {
    icon: 'water_damage',
    iconBg: 'bg-secondary-container/10',
    iconColor: 'text-secondary',
    title: "Sewer Line Service",
    desc: "Full HD camera inspections and high-pressure jetting. We clear the toughest obstructions and restore main-line flow efficiency.",
    price: '$325',
    badge: null,
    badgeColor: '',
    category: 'commercial',
  },
];
