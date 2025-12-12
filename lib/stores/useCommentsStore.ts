import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Comment, Mention, Reaction } from '@/lib/types/comment';

interface CommentsState {
  comments: Comment[];
  addComment: (comment: Omit<Comment, 'id' | 'createdAt' | 'updatedAt' | 'reactions'>) => void;
  updateComment: (id: string, content: string, mentions: Mention[]) => void;
  deleteComment: (id: string) => void;
  addReaction: (commentId: string, emoji: string, userId: string, userName: string) => void;
  removeReaction: (commentId: string, emoji: string, userId: string) => void;
  getCommentsByCandidateId: (candidateId: string) => Comment[];
  getCommentReplies: (parentId: string) => Comment[];
}

// Mock initial comments
const initialComments: Comment[] = [
  {
    id: 'comment-1',
    candidateId: '1',
    authorId: 'user-1',
    authorName: 'Sarah Chen',
    content: 'Great candidate! Strong technical skills and excellent communication. @Marcus Johnson can you follow up with a technical interview?',
    mentions: [
      { userId: 'user-2', userName: 'Marcus Johnson', startIndex: 70, endIndex: 85 },
    ],
    createdAt: new Date('2024-12-10T10:30:00'),
    updatedAt: new Date('2024-12-10T10:30:00'),
    reactions: [
      { emoji: '👍', userId: 'user-2', userName: 'Marcus Johnson' },
      { emoji: '🎯', userId: 'user-3', userName: 'Emily Rodriguez' },
    ],
  },
  {
    id: 'comment-2',
    candidateId: '1',
    authorId: 'user-2',
    authorName: 'Marcus Johnson',
    content: 'Scheduled for next Tuesday. @Sarah Chen the candidate requested a 2pm slot.',
    mentions: [
      { userId: 'user-1', userName: 'Sarah Chen', startIndex: 30, endIndex: 42 },
    ],
    createdAt: new Date('2024-12-10T14:15:00'),
    updatedAt: new Date('2024-12-10T14:15:00'),
    parentId: 'comment-1',
    reactions: [],
  },
  {
    id: 'comment-3',
    candidateId: '2',
    authorId: 'user-3',
    authorName: 'Emily Rodriguez',
    content: 'Just had an initial call. Very impressive background in distributed systems. Definitely worth pursuing.',
    mentions: [],
    createdAt: new Date('2024-12-09T16:45:00'),
    updatedAt: new Date('2024-12-09T16:45:00'),
    reactions: [
      { emoji: '🔥', userId: 'user-1', userName: 'Sarah Chen' },
    ],
  },
];

export const useCommentsStore = create<CommentsState>()(
  persist(
    (set, get) => ({
      comments: initialComments,

      addComment: (commentData) => {
        const newComment: Comment = {
          ...commentData,
          id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date(),
          updatedAt: new Date(),
          reactions: [],
        };

        set((state) => ({
          comments: [...state.comments, newComment],
        }));
      },

      updateComment: (id, content, mentions) => {
        set((state) => ({
          comments: state.comments.map((comment) =>
            comment.id === id
              ? { ...comment, content, mentions, updatedAt: new Date() }
              : comment
          ),
        }));
      },

      deleteComment: (id) => {
        set((state) => ({
          // Also delete all replies to this comment
          comments: state.comments.filter(
            (comment) => comment.id !== id && comment.parentId !== id
          ),
        }));
      },

      addReaction: (commentId, emoji, userId, userName) => {
        set((state) => ({
          comments: state.comments.map((comment) => {
            if (comment.id !== commentId) return comment;

            // Check if user already reacted with this emoji
            const existingReaction = comment.reactions.find(
              (r) => r.emoji === emoji && r.userId === userId
            );

            if (existingReaction) return comment;

            return {
              ...comment,
              reactions: [...comment.reactions, { emoji, userId, userName }],
            };
          }),
        }));
      },

      removeReaction: (commentId, emoji, userId) => {
        set((state) => ({
          comments: state.comments.map((comment) => {
            if (comment.id !== commentId) return comment;

            return {
              ...comment,
              reactions: comment.reactions.filter(
                (r) => !(r.emoji === emoji && r.userId === userId)
              ),
            };
          }),
        }));
      },

      getCommentsByCandidateId: (candidateId) => {
        return get()
          .comments.filter(
            (comment) => comment.candidateId === candidateId && !comment.parentId
          )
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      },

      getCommentReplies: (parentId) => {
        return get()
          .comments.filter((comment) => comment.parentId === parentId)
          .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      },
    }),
    {
      name: 'talist-comments',
      partialize: (state) => ({
        comments: state.comments.map((comment) => ({
          ...comment,
          createdAt: comment.createdAt instanceof Date ? comment.createdAt.toISOString() : comment.createdAt,
          updatedAt: comment.updatedAt instanceof Date ? comment.updatedAt.toISOString() : comment.updatedAt,
        })),
      }),
    }
  )
);
