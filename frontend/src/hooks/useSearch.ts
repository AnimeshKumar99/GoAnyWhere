import { useQuery } from '@tanstack/react-query';
import api from '../lib/api';
import { SearchResult } from '../types';

export function useSearch(params: { from: string; to: string; date: string; mode: string } | null) {
  // Serialize to a stable string so React Query doesn't see a new key on every render
  const stableKey = params ? `${params.from}|${params.to}|${params.date}|${params.mode}` : null;
  return useQuery({
    queryKey: ['search', stableKey],
    queryFn: async () => {
      const res = await api.get<{ results: SearchResult[]; from: string; to: string }>('/search', { params });
      return res.data;
    },
    enabled: !!(params?.from && params?.to),
    staleTime: 5 * 60_000,   // 5 min — same search won't re-fire
    gcTime: 10 * 60_000,
  });
}

export function usePopularRoutes() {
  return useQuery({
    queryKey: ['popular-routes'],
    queryFn: async () => {
      const res = await api.get('/search/popular');
      return res.data;
    },
    staleTime: 30 * 60_000,  // popular routes rarely change
    gcTime: 60 * 60_000,
  });
}

export function useSuggestions(q: string) {
  return useQuery({
    queryKey: ['suggestions', q],
    queryFn: async () => {
      const res = await api.get<string[]>('/search/suggestions', { params: { q } });
      return res.data;
    },
    enabled: q.length >= 1,
    staleTime: 60 * 60_000,  // city list never changes
    gcTime: 60 * 60_000,
  });
}
