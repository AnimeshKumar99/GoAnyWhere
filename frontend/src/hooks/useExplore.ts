import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { Destination, Deal } from '../types';

export function useDestinations() {
  return useQuery({
    queryKey: ['destinations'],
    queryFn: async () => {
      const res = await api.get<Destination[]>('/explore/destinations');
      return res.data;
    },
    staleTime: 30 * 60_000,
    gcTime: 60 * 60_000,
  });
}

export function useDestination(slug: string | undefined) {
  return useQuery({
    queryKey: ['destination', slug],
    queryFn: async () => {
      const res = await api.get<Destination>(`/explore/destinations/${slug}`);
      return res.data;
    },
    enabled: !!slug,
    staleTime: 30 * 60_000,
    gcTime: 60 * 60_000,
  });
}

export function useDeals() {
  return useQuery({
    queryKey: ['deals'],
    queryFn: async () => {
      const res = await api.get<Deal[]>('/explore/deals');
      return res.data;
    },
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });
}
