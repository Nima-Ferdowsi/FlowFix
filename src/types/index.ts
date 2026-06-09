export interface ServiceItem {
  name: string;
  icon: string;
  price: number;
}

export interface TimeSlot {
  label: string;
  value: string;
}

export interface BookingFormData {
  service: string;
  date: string;
  time: string;
  priority: 'Standard' | 'Emergency';
  address: string;
  fullName: string;
  phone: string;
}

export interface TechStatus {
  initials: string;
  name: string;
  color: string;
  status: 'available' | 'dispatched' | 'on-site';
}
