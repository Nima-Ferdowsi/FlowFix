export interface HomeFeature {
  icon: string;
  title: string;
  desc: string;
}

export const homeFeatures: HomeFeature[] = [
  {
    icon: 'payments',
    title: 'Upfront Pricing',
    desc: 'No surprises here. We provide transparent, flat-rate pricing before any work begins on your home.',
  },
  {
    icon: 'schedule',
    title: 'On-Time Arrival',
    desc: 'We value your time. Our technicians arrive within the scheduled window, or we make it right.',
  },
  {
    icon: 'engineering',
    title: 'Expert Technicians',
    desc: 'Every plumber on our team is fully licensed, background-checked, and highly trained in modern tech.',
  },
];
