export interface SidebarLink {
  label: string;
  icon: string;
  to: string;
}

export const crmSidebarLinks: SidebarLink[] = [
  { label: 'Dashboard', icon: 'dashboard', to: '/crm' },
  { label: 'Technicians', icon: 'engineering', to: '/crm' },
  { label: 'Calendar', icon: 'calendar_today', to: '/crm' },
  { label: 'Customers', icon: 'group', to: '/crm' },
  { label: 'Analytics', icon: 'analytics', to: '/crm' },
];

export interface DashSidebarLink extends SidebarLink {
  key: string;
}

export const dashSidebarLinks: DashSidebarLink[] = [
  { key: 'overview', label: 'Overview', icon: 'dashboard', to: '/dashboard' },
  { key: 'appointments', label: 'My Appointments', icon: 'calendar_today', to: '/dashboard' },
  { key: 'commercial', label: 'Commercial Portal', icon: 'business', to: '/dashboard' },
  { key: 'billing', label: 'Billing', icon: 'receipt_long', to: '/dashboard' },
  { key: 'support', label: 'Support', icon: 'support_agent', to: '/dashboard' },
];
