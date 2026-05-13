// Shared TypeScript types for frontend

export type TransportMode = 'train' | 'cab' | 'bus' | 'flight' | 'bike' | 'all';
export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
export type UserStatus = 'Bronze' | 'Silver' | 'Gold' | 'Platinum';

export interface UserStats {
  trips: number;
  saved: number;
  status: UserStatus;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  stats: UserStats;
}

export interface SearchResult {
  id: string;
  mode: TransportMode;
  provider: string;
  providerType: string;
  icon: string;
  price: number;
  priceUnit: string;
  duration: string;
  durationMins: number;
  seats: number;
  rating: number;
  departTime: string;
  arrivalTime: string;
  tags: string[];
  isBestValue: boolean;
}

export interface Booking {
  id: string;
  userId: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  date: string;
  mode: TransportMode;
  provider: string;
  seat: string;
  passengers: number;
  amount: number;
  gst: number;
  status: BookingStatus;
  createdAt: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  state: string;
  icon: string;
  bgGradient: string;
  desc: string;
  fromCity: string;
  distanceTime: string;
  cheapestFare: number;
  bestMonth: string;
  rating: number;
  reviews: number;
  tags: string[];
  routes: DestinationRoute[];
  tips: string[];
}

export interface DestinationRoute {
  mode: string;
  icon: string;
  name: string;
  meta: string;
  price: number;
  bestPick?: boolean;
}

export interface Deal {
  id: string;
  icon: string;
  iconBg: string;
  title: string;
  meta: string;
  tag: 'hot' | 'new' | 'end';
  tagLabel: string;
  code: string;
  discount: string;
}

export interface TrackingData {
  bookingId: string;
  from: { name: string; code: string; lat: number; lng: number };
  to: { name: string; code: string; lat: number; lng: number };
  vehicle: { lat: number; lng: number; type: string };
  eta: string;
  distance: string;
  timeLeft: string;
  status: string;
  steps: { name: string; time: string; status: 'done' | 'current' | 'upcoming' }[];
}

export interface SearchParams {
  from: string;
  to: string;
  fromCode?: string;
  toCode?: string;
  date: string;
  mode: TransportMode;
  passengers: number;
}

export interface PaymentMethod {
  id: string;
  icon: string;
  name: string;
  detail: string;
  type: 'card' | 'upi' | 'wallet' | 'netbanking';
}
