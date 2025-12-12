import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SavedSearch {
  id: string;
  name: string;
  query: string;
  filters: {
    location?: string;
    skills?: string[];
    companies?: string[];
    experienceMin?: number;
    experienceMax?: number;
    educationLevel?: string;
  };
  resultsCount?: number;
  createdAt: Date;
  lastRunAt?: Date;
  isPinned: boolean;
}

interface SavedSearchesState {
  savedSearches: SavedSearch[];
  recentSearches: string[];
  addSavedSearch: (search: Omit<SavedSearch, 'id' | 'createdAt' | 'isPinned'>) => void;
  updateSavedSearch: (id: string, updates: Partial<SavedSearch>) => void;
  deleteSavedSearch: (id: string) => void;
  togglePinSearch: (id: string) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  runSavedSearch: (id: string) => SavedSearch | undefined;
}

export const useSavedSearchesStore = create<SavedSearchesState>()(
  persist(
    (set, get) => ({
      savedSearches: [],
      recentSearches: [],

      addSavedSearch: (search) => {
        const newSearch: SavedSearch = {
          ...search,
          id: `search-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date(),
          isPinned: false,
        };

        set((state) => ({
          savedSearches: [newSearch, ...state.savedSearches],
        }));
      },

      updateSavedSearch: (id, updates) => {
        set((state) => ({
          savedSearches: state.savedSearches.map((search) =>
            search.id === id ? { ...search, ...updates } : search
          ),
        }));
      },

      deleteSavedSearch: (id) => {
        set((state) => ({
          savedSearches: state.savedSearches.filter((search) => search.id !== id),
        }));
      },

      togglePinSearch: (id) => {
        set((state) => ({
          savedSearches: state.savedSearches.map((search) =>
            search.id === id ? { ...search, isPinned: !search.isPinned } : search
          ),
        }));
      },

      addRecentSearch: (query) => {
        if (!query.trim()) return;

        set((state) => {
          const filtered = state.recentSearches.filter((q) => q !== query);
          return {
            recentSearches: [query, ...filtered].slice(0, 10), // Keep last 10
          };
        });
      },

      clearRecentSearches: () => {
        set({ recentSearches: [] });
      },

      runSavedSearch: (id) => {
        const search = get().savedSearches.find((s) => s.id === id);
        if (search) {
          set((state) => ({
            savedSearches: state.savedSearches.map((s) =>
              s.id === id ? { ...s, lastRunAt: new Date() } : s
            ),
          }));
        }
        return search;
      },
    }),
    {
      name: 'talist-saved-searches',
    }
  )
);
