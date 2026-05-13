import { v4 as uuidv4 } from 'uuid';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
  stats: { trips: number; saved: number; status: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' };
}

// In-memory store (swap with Supabase/Postgres later)
export const users: User[] = [
  {
    id: 'user-001',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+919876543210',
    passwordHash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhy2', // "password123"
    createdAt: '2025-01-15T10:00:00Z',
    stats: { trips: 28, saved: 12000, status: 'Gold' },
  },
];

// OTP store: phone -> { otp, expiresAt }
export const otpStore = new Map<string, { otp: string; expiresAt: number }>();

// Bookings
export interface Booking {
  id: string;
  userId: string;
  from: string;
  to: string;
  fromCode: string;
  toCode: string;
  date: string;
  mode: 'train' | 'cab' | 'bus' | 'flight' | 'bike';
  provider: string;
  seat: string;
  passengers: number;
  amount: number;
  gst: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export const bookings: Booking[] = [
  {
    id: 'GA-2026-1122',
    userId: 'user-001',
    from: 'Mumbai',
    to: 'Pune',
    fromCode: 'MUM',
    toCode: 'PUNE',
    date: '2026-03-22',
    mode: 'train',
    provider: 'Shatabdi Express',
    seat: 'B3',
    passengers: 1,
    amount: 404,
    gst: 19,
    status: 'confirmed',
    createdAt: '2026-03-20T08:30:00Z',
  },
  {
    id: 'GA-2026-1089',
    userId: 'user-001',
    from: 'Delhi',
    to: 'Agra',
    fromCode: 'DEL',
    toCode: 'AGRA',
    date: '2026-03-15',
    mode: 'cab',
    provider: 'Uber Intercity',
    seat: '—',
    passengers: 1,
    amount: 1850,
    gst: 84,
    status: 'confirmed',
    createdAt: '2026-03-13T14:00:00Z',
  },
  {
    id: 'GA-2026-0982',
    userId: 'user-001',
    from: 'Bangalore',
    to: 'Chennai',
    fromCode: 'BLR',
    toCode: 'MAS',
    date: '2026-02-28',
    mode: 'bus',
    provider: 'Volvo AC Sleeper',
    seat: '14A',
    passengers: 1,
    amount: 620,
    gst: 28,
    status: 'confirmed',
    createdAt: '2026-02-26T11:00:00Z',
  },
  {
    id: 'GA-2026-0911',
    userId: 'user-001',
    from: 'Hyderabad',
    to: 'Vizag',
    fromCode: 'HYD',
    toCode: 'VTZ',
    date: '2026-02-10',
    mode: 'flight',
    provider: 'IndiGo 6E-402',
    seat: '14A',
    passengers: 1,
    amount: 3200,
    gst: 145,
    status: 'confirmed',
    createdAt: '2026-02-08T09:00:00Z',
  },
];

export function createBookingId(): string {
  return `GA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function getUserByPhone(phone: string): User | undefined {
  return users.find((u) => u.phone === phone);
}

export function addUser(user: Omit<User, 'id'>): User {
  const newUser: User = { id: uuidv4(), ...user };
  users.push(newUser);
  return newUser;
}

export function addBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
  const newBooking: Booking = {
    id: createBookingId(),
    createdAt: new Date().toISOString(),
    ...booking,
  };
  bookings.push(newBooking);
  return newBooking;
}
