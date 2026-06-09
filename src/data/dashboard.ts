export interface ActionLink {
  icon: string;
  title: string;
  sub: string;
  bg: string;
  text: string;
}

export const dashboardActionLinks: ActionLink[] = [
  { icon: 'list_alt', title: 'Bulk Service Request', sub: 'Schedule multiple sites', bg: 'bg-primary/10', text: 'text-primary' },
  { icon: 'verified_user', title: 'Compliance Reports', sub: 'Download city certifications', bg: 'bg-tertiary/10', text: 'text-tertiary' },
  { icon: 'badge', title: 'Account Manager', sub: 'Direct line to James Wilson', bg: 'bg-secondary/10', text: 'text-secondary' },
];

export interface ServiceHistoryRow {
  date: string;
  service: string;
  detail: string;
}

export const dashboardServiceHistory: ServiceHistoryRow[] = [
  { date: 'Oct 24, 2023', service: 'Emergency Leak Repair', detail: 'Kitchen Island Sink' },
  { date: 'Sep 12, 2023', service: 'HVAC Maintenance', detail: 'Annual Inspection' },
  { date: 'Aug 05, 2023', service: 'Water Heater Flush', detail: 'Preventative Care' },
];
