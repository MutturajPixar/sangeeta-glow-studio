export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  serviceName: string;
  beauticianId: string;
  beauticianName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  notes?: string;
  price: number;
  createdAt: string;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // minutes
  price: number;
  category: ServiceCategory;
  imageUrl?: string;
  isActive: boolean;
}

export type ServiceCategory =
  | "facial"
  | "hair"
  | "makeup"
  | "nails"
  | "eyebrows"
  | "waxing"
  | "bridal"
  | "other";

export interface Beautician {
  id: string;
  name: string;
  specializations: string[];
  experience: number; // years
  bio: string;
  avatarUrl?: string;
  isAvailable: boolean;
  rating: number;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  source: string;
  notes?: string;
  status: LeadStatus;
  createdAt: string;
  interestedServices: string[];
}

export type LeadStatus = "new" | "contacted" | "booked" | "lost";

export interface BookingFormData {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceId: string;
  beauticianId: string;
  date: string;
  time: string;
  notes?: string;
}

export interface User {
  principal: string;
  role: UserRole;
  name?: string;
  phone?: string;
  email?: string;
}

export type UserRole = "admin" | "client" | "beautician";

export interface NavItem {
  label: string;
  href: string;
  requiresAuth?: boolean;
  requiresAdmin?: boolean;
}
