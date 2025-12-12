'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCommentsStore } from '@/lib/stores/useCommentsStore';
import { mockTeamMembers } from '@/lib/types/comment';
import { CommentInput } from './CommentInput';
import { CommentItem } from './CommentItem';

interface CommentSectionProps {
  candidateId: string;
  currentUserId?: string;
}

export function CommentSection({
  candidateId,
  currentUserId = 'user-1',
}: CommentSectionProps) {
  const { addComment, getCommentsByCandidateId } = useCommentsStore();
  const comments = getCommentsByCandidateId(candidateId);

  const handleAddComment = (content: string, mentions: any[]) => {
    const currentUser = mockTeamMembers.find((m) => m.id === currentUserId);
    addComment({
      candidateId,
      authorId: currentUserId,
      authorName: currentUser?.name || 'Unknown User',
      content,
      mentions,
    });
  };

  const totalComments = comments.reduce((total, comment) => {
    // Count parent + replies
    const store = useCommentsStore.getState();
    const replies = store.getCommentReplies(comment.id);
    return total + 1 + replies.length;
  }, 0);

  return (
    <Card className="p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Team Notes</h3>
          {totalComments > 0 && (
            <Badge variant="secondary" className="text-xs">
              {totalComments}
            </Badge>
          )}
        </div>
      </div>

      {/* Add Comment Input */}
      <div className="mb-6">
        <CommentInput onSubmit={handleAddComment} />
      </div>

      {/* Comments List */}
      <div className="space-y-6">
        {comments.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p className="text-sm">No comments yet</p>
            <p className="text-xs mt-1">
              Be the first to add notes about this candidate
            </p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUserId={currentUserId}
            />
          ))
        )}
      </div>
    </Card>
  );
}
