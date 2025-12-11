import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Candidate } from '@/lib/types/candidate';
import { CandidateList } from '@/lib/types/outreach';

interface ListsState {
  lists: CandidateList[];
  savedCandidates: Record<string, Candidate>; // candidateId -> Candidate data

  // List actions
  createList: (list: Omit<CandidateList, 'id' | 'createdAt' | 'updatedAt'>) => string;
  updateList: (id: string, updates: Partial<CandidateList>) => void;
  deleteList: (id: string) => void;

  // Candidate actions
  addCandidateToList: (listId: string, candidate: Candidate) => void;
  removeCandidateFromList: (listId: string, candidateId: string) => void;
  getCandidatesInList: (listId: string) => Candidate[];

  // Utility
  getListById: (id: string) => CandidateList | undefined;
  getCandidateById: (id: string) => Candidate | undefined;
  isInList: (listId: string, candidateId: string) => boolean;
}

const generateId = () => `list_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useListsStore = create<ListsState>()(
  persist(
    (set, get) => ({
      lists: [],
      savedCandidates: {},

      createList: (listData) => {
        const id = generateId();
        const now = new Date();
        const newList: CandidateList = {
          ...listData,
          id,
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          lists: [...state.lists, newList],
        }));
        return id;
      },

      updateList: (id, updates) => {
        set((state) => ({
          lists: state.lists.map((list) =>
            list.id === id
              ? { ...list, ...updates, updatedAt: new Date() }
              : list
          ),
        }));
      },

      deleteList: (id) => {
        set((state) => ({
          lists: state.lists.filter((list) => list.id !== id),
        }));
      },

      addCandidateToList: (listId, candidate) => {
        set((state) => {
          // Save the candidate data
          const updatedSavedCandidates = {
            ...state.savedCandidates,
            [candidate.id]: candidate,
          };

          // Add to the list if not already there
          const updatedLists = state.lists.map((list) => {
            if (list.id === listId && !list.candidateIds.includes(candidate.id)) {
              return {
                ...list,
                candidateIds: [...list.candidateIds, candidate.id],
                updatedAt: new Date(),
              };
            }
            return list;
          });

          return {
            lists: updatedLists,
            savedCandidates: updatedSavedCandidates,
          };
        });
      },

      removeCandidateFromList: (listId, candidateId) => {
        set((state) => {
          const updatedLists = state.lists.map((list) => {
            if (list.id === listId) {
              return {
                ...list,
                candidateIds: list.candidateIds.filter((id) => id !== candidateId),
                updatedAt: new Date(),
              };
            }
            return list;
          });

          return { lists: updatedLists };
        });
      },

      getCandidatesInList: (listId) => {
        const state = get();
        const list = state.lists.find((l) => l.id === listId);
        if (!list) return [];

        return list.candidateIds
          .map((id) => state.savedCandidates[id])
          .filter((c): c is Candidate => c !== undefined);
      },

      getListById: (id) => {
        return get().lists.find((list) => list.id === id);
      },

      getCandidateById: (id) => {
        return get().savedCandidates[id];
      },

      isInList: (listId, candidateId) => {
        const list = get().lists.find((l) => l.id === listId);
        return list ? list.candidateIds.includes(candidateId) : false;
      },
    }),
    {
      name: 'talist-candidate-lists',
      // Handle Date serialization/deserialization
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);
          // Restore Date objects
          if (data.state?.lists) {
            data.state.lists = data.state.lists.map((list: CandidateList) => ({
              ...list,
              createdAt: new Date(list.createdAt),
              updatedAt: new Date(list.updatedAt),
            }));
          }
          if (data.state?.savedCandidates) {
            Object.keys(data.state.savedCandidates).forEach((key) => {
              const candidate = data.state.savedCandidates[key];
              if (candidate.lastUpdated) {
                candidate.lastUpdated = new Date(candidate.lastUpdated);
              }
              if (candidate.lastContacted) {
                candidate.lastContacted = new Date(candidate.lastContacted);
              }
              if (candidate.nextFollowUp) {
                candidate.nextFollowUp = new Date(candidate.nextFollowUp);
              }
            });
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
