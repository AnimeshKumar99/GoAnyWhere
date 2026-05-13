import { create } from 'zustand';
import { Booking, SearchResult } from '../types';

interface BookingState {
  pendingBooking: Partial<Booking> | null;
  confirmedBooking: Booking | null;
  selectedSeat: string;
  passengers: { adults: number; children: number };
  setPendingBooking: (b: Partial<Booking>) => void;
  setConfirmedBooking: (b: Booking) => void;
  setSelectedSeat: (s: string) => void;
  setPassengers: (p: { adults: number; children: number }) => void;
  buildFromResult: (result: SearchResult, from: string, to: string, fromCode: string, toCode: string, date: string) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  pendingBooking: null,
  confirmedBooking: null,
  selectedSeat: 'A1',
  passengers: { adults: 1, children: 0 },
  setPendingBooking: (b) => set({ pendingBooking: b }),
  setConfirmedBooking: (b) => set({ confirmedBooking: b }),
  setSelectedSeat: (s) => set({ selectedSeat: s }),
  setPassengers: (p) => set({ passengers: p }),
  buildFromResult: (result, from, to, fromCode, toCode, date) => {
    const baseAmount = result.price;
    const gst = Math.round(baseAmount * 0.05);
    const serviceFee = Math.round(baseAmount * 0.1);
    set({
      pendingBooking: {
        from, to, fromCode, toCode, date,
        mode: result.mode,
        provider: result.provider,
        amount: baseAmount + gst + serviceFee,
        gst,
        passengers: 1,
        status: 'pending',
      },
    });
  },
  reset: () => set({ pendingBooking: null, confirmedBooking: null, selectedSeat: 'A1', passengers: { adults: 1, children: 0 } }),
}));
