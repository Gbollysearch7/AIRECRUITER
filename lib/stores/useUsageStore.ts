import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SearchHistoryItem {
  id: string;
  query: string;
  resultsCount: number;
  timestamp: Date;
}

interface UsageState {
  // Search stats
  totalSearches: number;
  searchesThisMonth: number;
  lastSearchDate: Date | null;
  searchHistory: SearchHistoryItem[];

  // Credits
  creditsRemaining: number;
  creditsUsedThisMonth: number;
  monthlyCreditsLimit: number;

  // Candidates stats
  totalCandidatesFound: number;
  candidatesSavedToLists: number;
  candidatesInPipeline: number;

  // Actions
  recordSearch: (query: string, resultsCount: number) => void;
  useCredits: (amount: number) => boolean;
  resetMonthlyUsage: () => void;
  updateCandidateStats: (saved: number, pipeline: number) => void;

  // Computed
  getUsagePercentage: () => number;
  getSearchesPercentage: () => number;
}

const MONTHLY_SEARCH_LIMIT = 100; // Free tier limit
const MONTHLY_CREDITS_LIMIT = 500; // Free tier credits

export const useUsageStore = create<UsageState>()(
  persist(
    (set, get) => ({
      totalSearches: 0,
      searchesThisMonth: 0,
      lastSearchDate: null,
      searchHistory: [],

      creditsRemaining: MONTHLY_CREDITS_LIMIT,
      creditsUsedThisMonth: 0,
      monthlyCreditsLimit: MONTHLY_CREDITS_LIMIT,

      totalCandidatesFound: 0,
      candidatesSavedToLists: 0,
      candidatesInPipeline: 0,

      recordSearch: (query: string, resultsCount: number) => {
        const now = new Date();
        const searchItem: SearchHistoryItem = {
          id: `search_${Date.now()}`,
          query,
          resultsCount,
          timestamp: now,
        };

        // Check if we need to reset monthly stats (new month)
        const lastSearch = get().lastSearchDate;
        const isNewMonth = lastSearch &&
          (now.getMonth() !== new Date(lastSearch).getMonth() ||
           now.getFullYear() !== new Date(lastSearch).getFullYear());

        if (isNewMonth) {
          set({
            searchesThisMonth: 1,
            creditsUsedThisMonth: resultsCount,
            creditsRemaining: MONTHLY_CREDITS_LIMIT - resultsCount,
          });
        } else {
          set((state) => ({
            searchesThisMonth: state.searchesThisMonth + 1,
            creditsUsedThisMonth: state.creditsUsedThisMonth + resultsCount,
            creditsRemaining: Math.max(0, state.creditsRemaining - resultsCount),
          }));
        }

        set((state) => ({
          totalSearches: state.totalSearches + 1,
          lastSearchDate: now,
          totalCandidatesFound: state.totalCandidatesFound + resultsCount,
          searchHistory: [searchItem, ...state.searchHistory].slice(0, 50), // Keep last 50
        }));
      },

      useCredits: (amount: number) => {
        const { creditsRemaining } = get();
        if (creditsRemaining < amount) {
          return false;
        }
        set((state) => ({
          creditsRemaining: state.creditsRemaining - amount,
          creditsUsedThisMonth: state.creditsUsedThisMonth + amount,
        }));
        return true;
      },

      resetMonthlyUsage: () => {
        set({
          searchesThisMonth: 0,
          creditsUsedThisMonth: 0,
          creditsRemaining: MONTHLY_CREDITS_LIMIT,
        });
      },

      updateCandidateStats: (saved: number, pipeline: number) => {
        set({
          candidatesSavedToLists: saved,
          candidatesInPipeline: pipeline,
        });
      },

      getUsagePercentage: () => {
        const { creditsUsedThisMonth, monthlyCreditsLimit } = get();
        return Math.round((creditsUsedThisMonth / monthlyCreditsLimit) * 100);
      },

      getSearchesPercentage: () => {
        const { searchesThisMonth } = get();
        return Math.round((searchesThisMonth / MONTHLY_SEARCH_LIMIT) * 100);
      },
    }),
    {
      name: 'talist-usage',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects
          if (data.state?.lastSearchDate) {
            data.state.lastSearchDate = new Date(data.state.lastSearchDate);
          }
          if (data.state?.searchHistory) {
            data.state.searchHistory = data.state.searchHistory.map((item: SearchHistoryItem) => ({
              ...item,
              timestamp: new Date(item.timestamp),
            }));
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
