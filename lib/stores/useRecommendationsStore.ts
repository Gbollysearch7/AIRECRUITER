import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Candidate } from '@/lib/types/candidate';

export interface RecommendationProfile {
  id: string;
  name: string;
  description?: string;
  // Job criteria
  jobTitle?: string;
  requiredSkills: string[];
  preferredSkills: string[];
  experienceLevel: 'entry' | 'mid' | 'senior' | 'lead' | 'executive' | null;
  location?: string;
  remotePreference: 'remote' | 'hybrid' | 'onsite' | 'any';
  // Learning from interactions
  likedCandidateIds: string[];
  dislikedCandidateIds: string[];
  savedCandidateIds: string[];
  // Derived preferences
  preferredCompanies: string[];
  preferredTitles: string[];
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

export interface CandidateRecommendation {
  candidate: Candidate;
  score: number;
  reasons: string[];
  matchedSkills: string[];
  matchedCriteria: string[];
}

interface RecommendationsState {
  profiles: RecommendationProfile[];
  activeProfileId: string | null;
  recommendations: CandidateRecommendation[];
  isGenerating: boolean;
  lastGeneratedAt: Date | null;

  // Profile management
  createProfile: (profile: Omit<RecommendationProfile, 'id' | 'createdAt' | 'updatedAt' | 'likedCandidateIds' | 'dislikedCandidateIds' | 'savedCandidateIds' | 'preferredCompanies' | 'preferredTitles'>) => string;
  updateProfile: (id: string, updates: Partial<RecommendationProfile>) => void;
  deleteProfile: (id: string) => void;
  setActiveProfile: (id: string | null) => void;

  // Candidate interactions
  likeCandidate: (candidateId: string, candidate?: Candidate) => void;
  dislikeCandidate: (candidateId: string) => void;
  saveCandidate: (candidateId: string, candidate?: Candidate) => void;
  clearInteractions: () => void;

  // Recommendations
  setRecommendations: (recommendations: CandidateRecommendation[]) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  setLastGeneratedAt: (date: Date | null) => void;
}

export const useRecommendationsStore = create<RecommendationsState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeProfileId: null,
      recommendations: [],
      isGenerating: false,
      lastGeneratedAt: null,

      createProfile: (profile) => {
        const id = `profile-${Date.now()}`;
        const newProfile: RecommendationProfile = {
          ...profile,
          id,
          likedCandidateIds: [],
          dislikedCandidateIds: [],
          savedCandidateIds: [],
          preferredCompanies: [],
          preferredTitles: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };

        set((state) => ({
          profiles: [...state.profiles, newProfile],
          activeProfileId: id,
        }));

        return id;
      },

      updateProfile: (id, updates) => {
        set((state) => ({
          profiles: state.profiles.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          ),
        }));
      },

      deleteProfile: (id) => {
        set((state) => ({
          profiles: state.profiles.filter((p) => p.id !== id),
          activeProfileId: state.activeProfileId === id ? null : state.activeProfileId,
        }));
      },

      setActiveProfile: (id) => {
        set({ activeProfileId: id });
      },

      likeCandidate: (candidateId, candidate) => {
        const { activeProfileId, profiles } = get();
        if (!activeProfileId) return;

        set((state) => ({
          profiles: state.profiles.map((p) => {
            if (p.id !== activeProfileId) return p;

            const likedCandidateIds = p.likedCandidateIds.includes(candidateId)
              ? p.likedCandidateIds
              : [...p.likedCandidateIds, candidateId];

            const dislikedCandidateIds = p.dislikedCandidateIds.filter(
              (id) => id !== candidateId
            );

            // Learn from the candidate
            let preferredCompanies = [...p.preferredCompanies];
            let preferredTitles = [...p.preferredTitles];

            if (candidate) {
              if (candidate.company && !preferredCompanies.includes(candidate.company)) {
                preferredCompanies = [...preferredCompanies, candidate.company].slice(-10);
              }
              if (candidate.title && !preferredTitles.includes(candidate.title)) {
                preferredTitles = [...preferredTitles, candidate.title].slice(-10);
              }
            }

            return {
              ...p,
              likedCandidateIds,
              dislikedCandidateIds,
              preferredCompanies,
              preferredTitles,
              updatedAt: new Date(),
            };
          }),
        }));
      },

      dislikeCandidate: (candidateId) => {
        const { activeProfileId } = get();
        if (!activeProfileId) return;

        set((state) => ({
          profiles: state.profiles.map((p) => {
            if (p.id !== activeProfileId) return p;

            const dislikedCandidateIds = p.dislikedCandidateIds.includes(candidateId)
              ? p.dislikedCandidateIds
              : [...p.dislikedCandidateIds, candidateId];

            const likedCandidateIds = p.likedCandidateIds.filter(
              (id) => id !== candidateId
            );

            return {
              ...p,
              dislikedCandidateIds,
              likedCandidateIds,
              updatedAt: new Date(),
            };
          }),
        }));
      },

      saveCandidate: (candidateId, candidate) => {
        const { activeProfileId } = get();
        if (!activeProfileId) return;

        set((state) => ({
          profiles: state.profiles.map((p) => {
            if (p.id !== activeProfileId) return p;

            const savedCandidateIds = p.savedCandidateIds.includes(candidateId)
              ? p.savedCandidateIds
              : [...p.savedCandidateIds, candidateId];

            // Learn from saved candidates
            let preferredCompanies = [...p.preferredCompanies];
            let preferredTitles = [...p.preferredTitles];

            if (candidate) {
              if (candidate.company && !preferredCompanies.includes(candidate.company)) {
                preferredCompanies = [...preferredCompanies, candidate.company].slice(-10);
              }
              if (candidate.title && !preferredTitles.includes(candidate.title)) {
                preferredTitles = [...preferredTitles, candidate.title].slice(-10);
              }
            }

            return {
              ...p,
              savedCandidateIds,
              preferredCompanies,
              preferredTitles,
              updatedAt: new Date(),
            };
          }),
        }));
      },

      clearInteractions: () => {
        const { activeProfileId } = get();
        if (!activeProfileId) return;

        set((state) => ({
          profiles: state.profiles.map((p) =>
            p.id === activeProfileId
              ? {
                  ...p,
                  likedCandidateIds: [],
                  dislikedCandidateIds: [],
                  savedCandidateIds: [],
                  preferredCompanies: [],
                  preferredTitles: [],
                  updatedAt: new Date(),
                }
              : p
          ),
        }));
      },

      setRecommendations: (recommendations) => {
        set({ recommendations });
      },

      setIsGenerating: (isGenerating) => {
        set({ isGenerating });
      },

      setLastGeneratedAt: (date) => {
        set({ lastGeneratedAt: date });
      },
    }),
    {
      name: 'talist-recommendations',
      partialize: (state) => ({
        profiles: state.profiles,
        activeProfileId: state.activeProfileId,
      }),
    }
  )
);
