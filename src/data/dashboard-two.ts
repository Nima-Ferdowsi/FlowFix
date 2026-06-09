export interface CountdownItem {
  value: string;
  label: string;
}

export const countdownItems: CountdownItem[] = [
  { value: '02', label: 'DAYS' },
  { value: '14', label: 'HRS' },
  { value: '35', label: 'MIN' },
];

export interface ServiceHistoryRow {
  date: string;
  service: string;
  detail: string;
}

export const dashboardTwoServiceHistory: ServiceHistoryRow[] = [
  { date: 'Oct 24, 2023', service: 'Emergency Leak Repair', detail: 'Kitchen Island Sink' },
  { date: 'Sep 12, 2023', service: 'HVAC Maintenance', detail: 'Annual Inspection' },
  { date: 'Aug 05, 2023', service: 'Water Heater Flush', detail: 'Preventative Care' },
];
