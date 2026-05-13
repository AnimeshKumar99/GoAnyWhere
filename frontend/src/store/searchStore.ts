import { create } from 'zustand';
import { SearchParams, SearchResult, TransportMode } from '../types';

interface SearchState {
  params: SearchParams;
  results: SearchResult[];
  selectedResult: SearchResult | null;
  setParams: (p: Partial<SearchParams>) => void;
  setResults: (r: SearchResult[]) => void;
  selectResult: (r: SearchResult) => void;
  reset: () => void;
}

const defaultParams: SearchParams = {
  from: '',
  to: '',
  fromCode: '',
  toCode: '',
  date: new Date().toISOString().split('T')[0],
  mode: 'all' as TransportMode,
  passengers: 1,
};

export const useSearchStore = create<SearchState>((set) => ({
  params: defaultParams,
  results: [],
  selectedResult: null,
  setParams: (p) => set((s) => ({ params: { ...s.params, ...p } })),
  setResults: (results) => set({ results }),
  selectResult: (r) => set({ selectedResult: r }),
  reset: () => set({ params: defaultParams, results: [], selectedResult: null }),
}));
