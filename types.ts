
export type ServiceCategory = 'Bridal' | 'Facial' | 'Skin' | 'Makeup' | 'Nails' | 'Threading' | 'Waxing' | 'Hair';

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface StatusHistoryItem {
  status: AppointmentStatus;
  timestamp: string;
  note?: string;
}

export interface Booking {
  id: string;
  type: 'salon' | 'home';
  clientName: string;
  phone: string;
  email?: string;
  address?: string; // For home
  area?: string; // For home
  services: string[];
  totalAmount: number; 
  date: string;
  time: string; 
  instructions?: string;
  internalNotes?: string;
  status: AppointmentStatus;
  statusHistory: StatusHistoryItem[];
  otp?: string; // 6-digit verification code
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CallRequest {
  id: string;
  name: string;
  phone: string;
  address: string;
  area: string;
  services: string[];
  date: string;
  timeSlot: string;
  instructions: string;
  status: 'pending' | 'called' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  message: string;
  type: 'new_request' | 'status_change' | 'deletion' | 'otp_verify';
}

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  subCategory?: string;
  description: string;
  price: number;
  duration: string;
  imageUrl: string;
  priceHome?: number;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  isVerified: boolean;
}

export interface GalleryImage {
  id: string;
  url: string;
  category: string;
  title: string;
  description?: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  landmark?: string;
}

export interface Stylist {
  id: string;
  name: string;
  rating: number;
  experience: string;
  imageUrl: string;
  specialization: string[];
  status: 'active' | 'busy';
  phone: string;
}

export interface HomeBooking {
  id: string;
  userId: string;
  stylistId: string;
  bookingDate: string;
  bookingTime: string;
  address: string;
  landmark?: string;
  status: 'pending' | 'in-transit' | 'arrived' | 'completed';
  totalAmount: number;
  paymentMethod: string;
  paymentStatus: string;
}

export interface TrackingInfo {
  id: string;
  bookingId: string;
  stylistLat: number;
  stylistLng: number;
  updatedAt: string;
}
