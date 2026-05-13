import { useQuery, useMutation } from '@tanstack/react-query';
import api from '../lib/api';
import { User } from '../types';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const res = await api.get<User>('/profile');
      return res.data;
    },
    staleTime: 5 * 60_000,
    gcTime: 30 * 60_000,
  });
}

export function useUpdateProfile() {
  return useMutation({
    mutationFn: async (data: { name?: string; phone?: string }) => {
      const res = await api.put<User>('/profile', data);
      return res.data;
    },
  });
}
