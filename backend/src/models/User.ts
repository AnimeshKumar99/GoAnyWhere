import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
  stats: {
    trips: number;
    saved: number;
    status: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  };
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, default: '' },
  passwordHash: { type: String, default: '' },
  createdAt: { type: String, default: () => new Date().toISOString() },
  stats: {
    trips: { type: Number, default: 0 },
    saved: { type: Number, default: 0 },
    status: { type: String, enum: ['Bronze', 'Silver', 'Gold', 'Platinum'], default: 'Bronze' },
  },
});

export const UserModel = mongoose.model<IUser>('User', UserSchema);
