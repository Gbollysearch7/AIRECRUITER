import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  EmailSequence,
  SequenceStep,
  SequenceEnrollment,
  SequenceCondition,
  SequenceAction,
} from '@/lib/types/outreach';
import { mockEmailSequences } from '@/lib/data/mockData';

interface SequencesState {
  sequences: EmailSequence[];
  enrollments: SequenceEnrollment[];

  // Sequence CRUD
  createSequence: (sequence: Omit<EmailSequence, 'id' | 'createdAt' | 'updatedAt' | 'enrolledCount' | 'completedCount' | 'openRate' | 'responseRate' | 'unsubscribeRate'>) => string;
  updateSequence: (id: string, updates: Partial<EmailSequence>) => void;
  deleteSequence: (id: string) => void;
  duplicateSequence: (id: string) => string;

  // Sequence status
  toggleSequenceActive: (id: string) => void;
  pauseSequence: (id: string) => void;
  activateSequence: (id: string) => void;

  // Step management
  addStep: (sequenceId: string, step: Omit<SequenceStep, 'id' | 'order'>) => void;
  updateStep: (sequenceId: string, stepId: string, updates: Partial<SequenceStep>) => void;
  removeStep: (sequenceId: string, stepId: string) => void;
  reorderSteps: (sequenceId: string, stepIds: string[]) => void;

  // Enrollment
  enrollCandidate: (sequenceId: string, candidateId: string) => string;
  enrollCandidates: (sequenceId: string, candidateIds: string[]) => string[];
  unenrollCandidate: (enrollmentId: string) => void;
  pauseEnrollment: (enrollmentId: string) => void;
  resumeEnrollment: (enrollmentId: string) => void;
  completeEnrollment: (enrollmentId: string) => void;
  advanceEnrollment: (enrollmentId: string) => void;

  // Queries
  getSequenceById: (id: string) => EmailSequence | undefined;
  getEnrollmentsBySequence: (sequenceId: string) => SequenceEnrollment[];
  getEnrollmentsByCandidate: (candidateId: string) => SequenceEnrollment[];
  getActiveEnrollments: () => SequenceEnrollment[];
  getPendingEmails: () => Array<{ enrollment: SequenceEnrollment; sequence: EmailSequence; step: SequenceStep }>;

  // Analytics helpers
  updateSequenceStats: (sequenceId: string) => void;
}

const generateId = () => `seq_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
const generateEnrollmentId = () => `enr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
const generateStepId = () => `step_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const useSequencesStore = create<SequencesState>()(
  persist(
    (set, get) => ({
      sequences: mockEmailSequences,
      enrollments: [],

      // Sequence CRUD
      createSequence: (sequenceData) => {
        const id = generateId();
        const now = new Date();
        const newSequence: EmailSequence = {
          ...sequenceData,
          id,
          createdAt: now,
          updatedAt: now,
          enrolledCount: 0,
          completedCount: 0,
          openRate: 0,
          responseRate: 0,
          unsubscribeRate: 0,
        };
        set((state) => ({
          sequences: [...state.sequences, newSequence],
        }));
        return id;
      },

      updateSequence: (id, updates) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === id
              ? { ...seq, ...updates, updatedAt: new Date() }
              : seq
          ),
        }));
      },

      deleteSequence: (id) => {
        set((state) => ({
          sequences: state.sequences.filter((seq) => seq.id !== id),
          // Also remove all enrollments for this sequence
          enrollments: state.enrollments.filter((e) => e.sequenceId !== id),
        }));
      },

      duplicateSequence: (id) => {
        const original = get().sequences.find((s) => s.id === id);
        if (!original) return '';

        const newId = generateId();
        const now = new Date();
        const duplicated: EmailSequence = {
          ...original,
          id: newId,
          name: `${original.name} (Copy)`,
          createdAt: now,
          updatedAt: now,
          isActive: false,
          enrolledCount: 0,
          completedCount: 0,
          steps: original.steps.map((step) => ({
            ...step,
            id: generateStepId(),
          })),
        };

        set((state) => ({
          sequences: [...state.sequences, duplicated],
        }));
        return newId;
      },

      // Sequence status
      toggleSequenceActive: (id) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === id
              ? { ...seq, isActive: !seq.isActive, updatedAt: new Date() }
              : seq
          ),
        }));
      },

      pauseSequence: (id) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === id
              ? { ...seq, isActive: false, updatedAt: new Date() }
              : seq
          ),
        }));
      },

      activateSequence: (id) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === id
              ? { ...seq, isActive: true, updatedAt: new Date() }
              : seq
          ),
        }));
      },

      // Step management
      addStep: (sequenceId, stepData) => {
        const sequence = get().sequences.find((s) => s.id === sequenceId);
        if (!sequence) return;

        const newStep: SequenceStep = {
          ...stepData,
          id: generateStepId(),
          order: sequence.steps.length + 1,
        };

        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === sequenceId
              ? {
                  ...seq,
                  steps: [...seq.steps, newStep],
                  updatedAt: new Date(),
                }
              : seq
          ),
        }));
      },

      updateStep: (sequenceId, stepId, updates) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === sequenceId
              ? {
                  ...seq,
                  steps: seq.steps.map((step) =>
                    step.id === stepId ? { ...step, ...updates } : step
                  ),
                  updatedAt: new Date(),
                }
              : seq
          ),
        }));
      },

      removeStep: (sequenceId, stepId) => {
        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === sequenceId
              ? {
                  ...seq,
                  steps: seq.steps
                    .filter((step) => step.id !== stepId)
                    .map((step, idx) => ({ ...step, order: idx + 1 })),
                  updatedAt: new Date(),
                }
              : seq
          ),
        }));
      },

      reorderSteps: (sequenceId, stepIds) => {
        set((state) => ({
          sequences: state.sequences.map((seq) => {
            if (seq.id !== sequenceId) return seq;

            const reorderedSteps = stepIds.map((stepId, idx) => {
              const step = seq.steps.find((s) => s.id === stepId);
              return step ? { ...step, order: idx + 1 } : null;
            }).filter((s): s is SequenceStep => s !== null);

            return {
              ...seq,
              steps: reorderedSteps,
              updatedAt: new Date(),
            };
          }),
        }));
      },

      // Enrollment
      enrollCandidate: (sequenceId, candidateId) => {
        const existingEnrollment = get().enrollments.find(
          (e) =>
            e.sequenceId === sequenceId &&
            e.candidateId === candidateId &&
            e.status === 'active'
        );
        if (existingEnrollment) return existingEnrollment.id;

        const sequence = get().sequences.find((s) => s.id === sequenceId);
        if (!sequence || !sequence.isActive) return '';

        const enrollmentId = generateEnrollmentId();
        const now = new Date();

        // Calculate next scheduled time based on first step delay
        const firstStep = sequence.steps.find((s) => s.order === 1);
        const nextScheduled = new Date(now);
        if (firstStep) {
          nextScheduled.setDate(nextScheduled.getDate() + firstStep.delayDays);
        }

        const enrollment: SequenceEnrollment = {
          id: enrollmentId,
          sequenceId,
          candidateId,
          currentStep: 1,
          status: 'active',
          enrolledAt: now,
          nextScheduledAt: nextScheduled,
        };

        set((state) => ({
          enrollments: [...state.enrollments, enrollment],
          sequences: state.sequences.map((seq) =>
            seq.id === sequenceId
              ? { ...seq, enrolledCount: seq.enrolledCount + 1 }
              : seq
          ),
        }));

        return enrollmentId;
      },

      enrollCandidates: (sequenceId, candidateIds) => {
        const enrollmentIds: string[] = [];
        candidateIds.forEach((candidateId) => {
          const id = get().enrollCandidate(sequenceId, candidateId);
          if (id) enrollmentIds.push(id);
        });
        return enrollmentIds;
      },

      unenrollCandidate: (enrollmentId) => {
        const enrollment = get().enrollments.find((e) => e.id === enrollmentId);
        if (!enrollment) return;

        set((state) => ({
          enrollments: state.enrollments.filter((e) => e.id !== enrollmentId),
          sequences: state.sequences.map((seq) =>
            seq.id === enrollment.sequenceId
              ? { ...seq, enrolledCount: Math.max(0, seq.enrolledCount - 1) }
              : seq
          ),
        }));
      },

      pauseEnrollment: (enrollmentId) => {
        set((state) => ({
          enrollments: state.enrollments.map((e) =>
            e.id === enrollmentId ? { ...e, status: 'paused' } : e
          ),
        }));
      },

      resumeEnrollment: (enrollmentId) => {
        set((state) => ({
          enrollments: state.enrollments.map((e) =>
            e.id === enrollmentId ? { ...e, status: 'active' } : e
          ),
        }));
      },

      completeEnrollment: (enrollmentId) => {
        const enrollment = get().enrollments.find((e) => e.id === enrollmentId);
        if (!enrollment) return;

        set((state) => ({
          enrollments: state.enrollments.map((e) =>
            e.id === enrollmentId
              ? { ...e, status: 'completed', completedAt: new Date() }
              : e
          ),
          sequences: state.sequences.map((seq) =>
            seq.id === enrollment.sequenceId
              ? { ...seq, completedCount: seq.completedCount + 1 }
              : seq
          ),
        }));
      },

      advanceEnrollment: (enrollmentId) => {
        const enrollment = get().enrollments.find((e) => e.id === enrollmentId);
        if (!enrollment || enrollment.status !== 'active') return;

        const sequence = get().sequences.find((s) => s.id === enrollment.sequenceId);
        if (!sequence) return;

        const nextStepNum = enrollment.currentStep + 1;
        const nextStep = sequence.steps.find((s) => s.order === nextStepNum);

        if (!nextStep) {
          // No more steps, complete the enrollment
          get().completeEnrollment(enrollmentId);
          return;
        }

        const nextScheduled = new Date();
        nextScheduled.setDate(nextScheduled.getDate() + nextStep.delayDays);

        set((state) => ({
          enrollments: state.enrollments.map((e) =>
            e.id === enrollmentId
              ? {
                  ...e,
                  currentStep: nextStepNum,
                  nextScheduledAt: nextScheduled,
                }
              : e
          ),
        }));
      },

      // Queries
      getSequenceById: (id) => {
        return get().sequences.find((seq) => seq.id === id);
      },

      getEnrollmentsBySequence: (sequenceId) => {
        return get().enrollments.filter((e) => e.sequenceId === sequenceId);
      },

      getEnrollmentsByCandidate: (candidateId) => {
        return get().enrollments.filter((e) => e.candidateId === candidateId);
      },

      getActiveEnrollments: () => {
        return get().enrollments.filter((e) => e.status === 'active');
      },

      getPendingEmails: () => {
        const now = new Date();
        const activeEnrollments = get().enrollments.filter(
          (e) => e.status === 'active' && e.nextScheduledAt && e.nextScheduledAt <= now
        );

        return activeEnrollments.map((enrollment) => {
          const sequence = get().sequences.find((s) => s.id === enrollment.sequenceId)!;
          const step = sequence.steps.find((s) => s.order === enrollment.currentStep)!;
          return { enrollment, sequence, step };
        }).filter((item) => item.sequence && item.step);
      },

      // Analytics helpers
      updateSequenceStats: (sequenceId) => {
        const enrollments = get().enrollments.filter((e) => e.sequenceId === sequenceId);
        const totalEnrolled = enrollments.length;
        const completed = enrollments.filter((e) => e.status === 'completed').length;
        const replied = enrollments.filter((e) => e.repliedAt).length;

        set((state) => ({
          sequences: state.sequences.map((seq) =>
            seq.id === sequenceId
              ? {
                  ...seq,
                  enrolledCount: totalEnrolled,
                  completedCount: completed,
                  responseRate: totalEnrolled > 0 ? (replied / totalEnrolled) * 100 : 0,
                }
              : seq
          ),
        }));
      },
    }),
    {
      name: 'talist-sequences',
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const data = JSON.parse(str);

          // Restore Date objects for sequences
          if (data.state?.sequences) {
            data.state.sequences = data.state.sequences.map((seq: EmailSequence) => ({
              ...seq,
              createdAt: new Date(seq.createdAt),
              updatedAt: new Date(seq.updatedAt),
            }));
          }

          // Restore Date objects for enrollments
          if (data.state?.enrollments) {
            data.state.enrollments = data.state.enrollments.map((e: SequenceEnrollment) => ({
              ...e,
              enrolledAt: new Date(e.enrolledAt),
              nextScheduledAt: e.nextScheduledAt ? new Date(e.nextScheduledAt) : undefined,
              completedAt: e.completedAt ? new Date(e.completedAt) : undefined,
              repliedAt: e.repliedAt ? new Date(e.repliedAt) : undefined,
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
