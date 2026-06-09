export interface KPICard {
  icon: string;
  label: string;
  value: string;
  accent: string;
  accentClass: string;
}

export const kpiCards: KPICard[] = [
  { icon: 'payments', label: 'Daily Revenue', value: '$14,280', accent: '+12% vs LW', accentClass: 'text-emerald-400' },
  { icon: 'schedule', label: 'Pending Appts', value: '28', accent: 'Urgent Priority', accentClass: 'text-[#f97316]' },
  { icon: 'star', label: 'CSAT Score', value: '4.92/5.0', accent: 'Top Tier', accentClass: 'text-[#94a3b8]' },
  { icon: 'distance', label: 'Trucks in Field', value: '14/16', accent: 'Live Data', accentClass: 'text-[#3b82f6]' },
];

export interface Technician {
  initials: string;
  name: string;
  bg: string;
}

export const technicians: Technician[] = [
  { initials: 'DM', name: 'David Miller', bg: 'bg-blue-500/20 text-blue-500' },
  { initials: 'SJ', name: 'Sarah Jenkins', bg: 'bg-orange-500/20 text-orange-500' },
  { initials: 'RT', name: 'Robert Tang', bg: 'bg-emerald-500/20 text-emerald-500' },
  { initials: 'AK', name: 'Alex Kim', bg: 'bg-purple-500/20 text-purple-500' },
];

export const ganttTimeHeaders = [
  '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM',
];

export interface AIEscalation {
  name: string;
  time: string;
  msg: string;
  tag: string;
  tagClass: string;
  id: string;
}

export const aiEscalations: AIEscalation[] = [
  { name: 'Mark Stevenson', time: '2 mins ago', msg: "The automated assistant doesn't understand that the leak is from the ceiling, not the tap...", tag: 'STRUCTURAL RISK', tagClass: 'bg-[#ffdad6]/20 text-[#ffdad6]', id: '#4401' },
  { name: 'Elena Rodriguez', time: '14 mins ago', msg: 'FixBot keeps asking for my serial number but the label is melted...', tag: 'MODEL MISMATCH', tagClass: 'bg-[#ea580c]/20 text-[#f97316]', id: '#4405' },
  { name: 'Global Enterprise Tech', time: '1 hour ago', msg: 'Complex commercial routing required. FixBot suggested residential pricing...', tag: 'SALES OPPORTUNITY', tagClass: 'bg-[#3b82f6]/20 text-[#3b82f6]', id: '#4388' },
];

export interface BarData {
  h: string;
  value: string;
  active: boolean;
}

export const serviceVelocityBars: BarData[] = [
  { h: '40%', value: '2.4k', active: false },
  { h: '60%', value: '3.8k', active: false },
  { h: '55%', value: '3.1k', active: false },
  { h: '90%', value: '5.2k', active: true },
  { h: '70%', value: '4.2k', active: false },
  { h: '85%', value: '4.9k', active: false },
];

export interface LegendItem {
  color: string;
  label: string;
}

export const fleetLegend: LegendItem[] = [
  { color: 'bg-[#3b82f6]', label: 'Active' },
  { color: 'bg-[#f97316]', label: 'Emergency' },
  { color: 'bg-[#475569]', label: 'Offline' },
];

export const dayLabels = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
