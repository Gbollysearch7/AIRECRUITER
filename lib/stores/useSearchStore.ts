import { create } from 'zustand';
import { persist } from 'zustand/middleware';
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
  viewMode: 'grid' | 'list' | 'table';
  savedSearches: SavedSearch[];
  setQuery: (query: string) => void;
  setCandidates: (candidates: Candidate[]) => void;
  setSelectedCandidate: (candidate: Candidate | null) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setIsSearching: (isSearching: boolean) => void;
  setSearchProgress: (progress: SearchProgress | null) => void;
  setWebsetId: (websetId: string | null) => void;
  setViewMode: (mode: 'grid' | 'list' | 'table') => void;
  addSavedSearch: (search: SavedSearch) => void;
  removeSavedSearch: (id: string) => void;
  clearCandidates: () => void;
}

interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: SearchFilters;
  createdAt: Date;
  resultCount: number;
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set) => ({
      query: '',
      candidates: [],
      selectedCandidate: null,
      filters: {
        query: '',
      },
      isSearching: false,
      searchProgress: null,
      websetId: null,
      viewMode: 'table',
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
      clearCandidates: () => set({ candidates: [], query: '' }),
    }),
    {
      name: 'talist-search',
      partialize: (state) => ({
        // Only persist these fields - not isSearching or searchProgress
        query: state.query,
        candidates: state.candidates,
        selectedCandidate: state.selectedCandidate,
        filters: state.filters,
        viewMode: state.viewMode,
        savedSearches: state.savedSearches,
      }),
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects for saved searches
          if (data.state?.savedSearches) {
            data.state.savedSearches = data.state.savedSearches.map((s: SavedSearch) => ({
              ...s,
              createdAt: new Date(s.createdAt),
            }));
          }

          // Restore Date objects for candidates
          if (data.state?.candidates) {
            data.state.candidates = data.state.candidates.map((c: Candidate) => ({
              ...c,
              lastUpdated: c.lastUpdated ? new Date(c.lastUpdated) : undefined,
              lastContacted: c.lastContacted ? new Date(c.lastContacted) : undefined,
              nextFollowUp: c.nextFollowUp ? new Date(c.nextFollowUp) : undefined,
            }));
          }

          if (data.state?.selectedCandidate) {
            const c = data.state.selectedCandidate;
            data.state.selectedCandidate = {
              ...c,
              lastUpdated: c.lastUpdated ? new Date(c.lastUpdated) : undefined,
              lastContacted: c.lastContacted ? new Date(c.lastContacted) : undefined,
              nextFollowUp: c.nextFollowUp ? new Date(c.nextFollowUp) : undefined,
            };
          }

          return data;
        },
        setItem: (name, value) => {
          localStorage.setItem(name, JSON.stringify(value));
        },
        removeItem: (name) => {
          localStorage.removeItem(name);
        },
      },
    }
  )
);
