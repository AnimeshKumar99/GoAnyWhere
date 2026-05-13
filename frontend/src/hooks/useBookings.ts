import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../lib/api';
import { Booking } from '../types';

export function useBookings() {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: async () => {
      const res = await api.get<Booking[]>('/bookings');
      return res.data;
    },
    staleTime: 60_000,
  });
}

export function useBooking(id: string | undefined) {
  return useQuery({
    queryKey: ['booking', id],
    queryFn: async () => {
      const res = await api.get<Booking>(`/bookings/${id}`);
      return res.data;
    },
    enabled: !!id,
    staleTime: 60_000,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Partial<Booking>) => {
      const res = await api.post<Booking>('/bookings', data);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useTracking(bookingId: string | undefined) {
  return useQuery({
    queryKey: ['tracking', bookingId],
    queryFn: async () => {
      const res = await api.get(`/tracking/${bookingId}`);
      return res.data;
    },
    enabled: !!bookingId,
    refetchInterval: 10_000,
  });
}
