import mongoose, { Schema, Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export interface IBooking extends Document {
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

const BookingSchema = new Schema<IBooking>({
  id: { type: String, default: () => `GA-${Date.now()}-${uuidv4().slice(0, 4).toUpperCase()}` },
  userId: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  fromCode: { type: String, required: true },
  toCode: { type: String, required: true },
  date: { type: String, required: true },
  mode: { type: String, enum: ['train', 'cab', 'bus', 'flight', 'bike'], required: true },
  provider: { type: String, required: true },
  seat: { type: String, default: '—' },
  passengers: { type: Number, default: 1 },
  amount: { type: Number, required: true },
  gst: { type: Number, default: 0 },
  status: { type: String, enum: ['confirmed', 'pending', 'cancelled'], default: 'pending' },
  createdAt: { type: String, default: () => new Date().toISOString() },
});

export const BookingModel = mongoose.model<IBooking>('Booking', BookingSchema);
