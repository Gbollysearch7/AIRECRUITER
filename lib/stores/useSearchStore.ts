import { create } from 'zustand';
import { Candidate, SearchFilters } from '@/lib/types/candidate';

interface SearchProgress {
  completion: number; // 0-100
  found: number;
  message: string;
}

interface SearchState {
  query: string;
  candidates: Candidate[];
  selectedCandidate: Candidate | null;
  filters: SearchFilters;
  isSearching: boolean;
  searchProgress: SearchProgress | null;
  websetId: string | null;
  viewMode: 'grid' | 'list' | 'kanban';
  savedSearches: SavedSearch[];
  setQuery: (query: string) => void;
  setCandidates: (candidates: Candidate[]) => void;
  setSelectedCandidate: (candidate: Candidate | null) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setIsSearching: (isSearching: boolean) => void;
  setSearchProgress: (progress: SearchProgress | null) => void;
  setWebsetId: (websetId: string | null) => void;
  setViewMode: (mode: 'grid' | 'list' | 'kanban') => void;
  addSavedSearch: (search: SavedSearch) => void;
  removeSavedSearch: (id: string) => void;
}

interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: SearchFilters;
  createdAt: Date;
  resultCount: number;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  candidates: [],
  selectedCandidate: null,
  filters: {
    query: '',
  },
  isSearching: false,
  searchProgress: null,
  websetId: null,
  viewMode: 'grid',
  savedSearches: [],
  setQuery: (query) => set({ query }),
  setCandidates: (candidates) => set({ candidates }),
  setSelectedCandidate: (candidate) => set({ selectedCandidate: candidate }),
  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),
  setIsSearching: (isSearching) => set({ isSearching }),
  setSearchProgress: (progress) => set({ searchProgress: progress }),
  setWebsetId: (websetId) => set({ websetId }),
  setViewMode: (mode) => set({ viewMode: mode }),
  addSavedSearch: (search) =>
    set((state) => ({
      savedSearches: [...state.savedSearches, search],
    })),
  removeSavedSearch: (id) =>
    set((state) => ({
      savedSearches: state.savedSearches.filter((s) => s.id !== id),
    })),
}));
