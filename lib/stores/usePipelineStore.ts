import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage } from '@/lib/types/outreach';

interface PipelineCandidate extends Candidate {
  addedAt: Date;
  notes?: string;
}

interface PipelineState {
  candidates: PipelineCandidate[];

  // Actions
  addCandidate: (candidate: Candidate, stage?: PipelineStage) => void;
  addCandidates: (candidates: Candidate[], stage?: PipelineStage) => void;
  removeCandidate: (candidateId: string) => void;
  updateStage: (candidateId: string, stage: PipelineStage) => void;
  updateNotes: (candidateId: string, notes: string) => void;

  // Queries
  getCandidateById: (id: string) => PipelineCandidate | undefined;
  getCandidatesByStage: (stage: PipelineStage) => PipelineCandidate[];
  isInPipeline: (candidateId: string) => boolean;
  getStats: () => {
    total: number;
    byStage: Record<string, number>;
    hiredCount: number;
    conversionRate: number;
  };
}

const generateId = () => `pipe_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const usePipelineStore = create<PipelineState>()(
  persist(
    (set, get) => ({
      candidates: [],

      addCandidate: (candidate, stage = PipelineStage.SOURCED) => {
        const existing = get().candidates.find((c) => c.id === candidate.id);
        if (existing) return; // Don't add duplicates

        const pipelineCandidate: PipelineCandidate = {
          ...candidate,
          pipelineStage: stage,
          addedAt: new Date(),
        };

        set((state) => ({
          candidates: [...state.candidates, pipelineCandidate],
        }));
      },

      addCandidates: (candidates, stage = PipelineStage.SOURCED) => {
        const existingIds = new Set(get().candidates.map((c) => c.id));
        const newCandidates = candidates
          .filter((c) => !existingIds.has(c.id))
          .map((c) => ({
            ...c,
            pipelineStage: stage,
            addedAt: new Date(),
          }));

        if (newCandidates.length === 0) return;

        set((state) => ({
          candidates: [...state.candidates, ...newCandidates],
        }));
      },

      removeCandidate: (candidateId) => {
        set((state) => ({
          candidates: state.candidates.filter((c) => c.id !== candidateId),
        }));
      },

      updateStage: (candidateId, stage) => {
        set((state) => ({
          candidates: state.candidates.map((c) =>
            c.id === candidateId ? { ...c, pipelineStage: stage } : c
          ),
        }));
      },

      updateNotes: (candidateId, notes) => {
        set((state) => ({
          candidates: state.candidates.map((c) =>
            c.id === candidateId ? { ...c, notes } : c
          ),
        }));
      },

      getCandidateById: (id) => {
        return get().candidates.find((c) => c.id === id);
      },

      getCandidatesByStage: (stage) => {
        return get().candidates.filter((c) => c.pipelineStage === stage);
      },

      isInPipeline: (candidateId) => {
        return get().candidates.some((c) => c.id === candidateId);
      },

      getStats: () => {
        const candidates = get().candidates;
        const byStage: Record<string, number> = {};

        candidates.forEach((c) => {
          const stage = c.pipelineStage || 'sourced';
          byStage[stage] = (byStage[stage] || 0) + 1;
        });

        const hiredCount = byStage['hired'] || 0;
        const total = candidates.length;

        return {
          total,
          byStage,
          hiredCount,
          conversionRate: total > 0 ? (hiredCount / total) * 100 : 0,
        };
      },
    }),
    {
      name: 'talist-pipeline',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects
          if (data.state?.candidates) {
            data.state.candidates = data.state.candidates.map((c: PipelineCandidate) => ({
              ...c,
              addedAt: new Date(c.addedAt),
              lastUpdated: c.lastUpdated ? new Date(c.lastUpdated) : undefined,
              lastContacted: c.lastContacted ? new Date(c.lastContacted) : undefined,
              nextFollowUp: c.nextFollowUp ? new Date(c.nextFollowUp) : undefined,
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
