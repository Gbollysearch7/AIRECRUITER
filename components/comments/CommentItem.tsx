'use client';

import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import {
  MoreHorizontal,
  Reply,
  Pencil,
  Trash2,
  SmilePlus,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Comment, mockTeamMembers } from '@/lib/types/comment';
import { useCommentsStore } from '@/lib/stores/useCommentsStore';
import { CommentInput } from './CommentInput';
import { cn } from '@/lib/utils';

interface CommentItemProps {
  comment: Comment;
  currentUserId?: string;
  isReply?: boolean;
}

const REACTION_EMOJIS = ['👍', '❤️', '🎯', '🔥', '👀', '🚀', '💡', '✅'];

export function CommentItem({
  comment,
  currentUserId = 'user-1', // Default to first user for demo
  isReply = false,
}: CommentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [showReactions, setShowReactions] = useState(false);

  const {
    updateComment,
    deleteComment,
    addReaction,
    removeReaction,
    addComment,
    getCommentReplies,
  } = useCommentsStore();

  const replies = getCommentReplies(comment.id);
  const isOwner = comment.authorId === currentUserId;

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Parse content with mentions highlighted
  const renderContent = (content: string) => {
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;

    // Sort mentions by start index
    const sortedMentions = [...comment.mentions].sort(
      (a, b) => a.startIndex - b.startIndex
    );

    sortedMentions.forEach((mention, idx) => {
      // Add text before mention
      if (mention.startIndex > lastIndex) {
        parts.push(
          <span key={`text-${idx}`}>
            {content.slice(lastIndex, mention.startIndex)}
          </span>
        );
      }

      // Add mention with highlight
      parts.push(
        <span
          key={`mention-${idx}`}
          className="text-primary font-medium bg-primary/10 px-1 rounded"
        >
          @{mention.userName}
        </span>
      );

      lastIndex = mention.endIndex;
    });

    // Add remaining text
    if (lastIndex < content.length) {
      parts.push(<span key="text-end">{content.slice(lastIndex)}</span>);
    }

    // If no mentions, return plain content
    if (parts.length === 0) {
      return content;
    }

    return parts;
  };

  const handleEdit = (newContent: string, mentions: any[]) => {
    updateComment(comment.id, newContent, mentions);
    setIsEditing(false);
  };

  const handleReply = (content: string, mentions: any[]) => {
    const currentUser = mockTeamMembers.find((m) => m.id === currentUserId);
    addComment({
      candidateId: comment.candidateId,
      authorId: currentUserId,
      authorName: currentUser?.name || 'Unknown User',
      content,
      mentions,
      parentId: comment.id,
    });
    setIsReplying(false);
  };

  const handleReaction = (emoji: string) => {
    const hasReacted = comment.reactions.some(
      (r) => r.emoji === emoji && r.userId === currentUserId
    );

    if (hasReacted) {
      removeReaction(comment.id, emoji, currentUserId);
    } else {
      const currentUser = mockTeamMembers.find((m) => m.id === currentUserId);
      addReaction(
        comment.id,
        emoji,
        currentUserId,
        currentUser?.name || 'Unknown User'
      );
    }
    setShowReactions(false);
  };

  const groupedReactions = comment.reactions.reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = [];
    }
    acc[reaction.emoji].push(reaction);
    return acc;
  }, {} as Record<string, typeof comment.reactions>);

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return formatDistanceToNow(dateObj, { addSuffix: true });
  };

  return (
    <div className={cn('group', isReply && 'ml-10')}>
      <div className="flex gap-3">
        <Avatar className={cn('border', isReply ? 'w-8 h-8' : 'w-10 h-10')}>
          <AvatarImage src={comment.authorAvatar} alt={comment.authorName} />
          <AvatarFallback className="text-xs bg-primary/10 text-primary">
            {getInitials(comment.authorName)}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-medium text-sm">{comment.authorName}</span>
              <span className="text-xs text-muted-foreground ml-2">
                {formatDate(comment.createdAt)}
                {comment.updatedAt !== comment.createdAt && ' (edited)'}
              </span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {!isReply && (
                  <DropdownMenuItem onClick={() => setIsReplying(true)}>
                    <Reply className="w-4 h-4 mr-2" />
                    Reply
                  </DropdownMenuItem>
                )}
                {isOwner && (
                  <>
                    <DropdownMenuItem onClick={() => setIsEditing(true)}>
                      <Pencil className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="text-red-600"
                      onClick={() => deleteComment(comment.id)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {isEditing ? (
            <div className="mt-2">
              <CommentInput
                initialValue={comment.content}
                onSubmit={handleEdit}
                onCancel={() => setIsEditing(false)}
                submitLabel="Save"
                autoFocus
              />
            </div>
          ) : (
            <p className="text-sm mt-1 whitespace-pre-wrap">
              {renderContent(comment.content)}
            </p>
          )}

          {/* Reactions */}
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {Object.entries(groupedReactions).map(([emoji, reactions]) => {
              const hasUserReacted = reactions.some(
                (r) => r.userId === currentUserId
              );
              return (
                <button
                  key={emoji}
                  onClick={() => handleReaction(emoji)}
                  className={cn(
                    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border transition-colors',
                    hasUserReacted
                      ? 'bg-primary/10 border-primary/30 text-primary'
                      : 'bg-muted/50 border-border hover:bg-muted'
                  )}
                  title={reactions.map((r) => r.userName).join(', ')}
                >
                  <span>{emoji}</span>
                  <span>{reactions.length}</span>
                </button>
              );
            })}

            {/* Add Reaction Button */}
            <Popover open={showReactions} onOpenChange={setShowReactions}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <SmilePlus className="w-4 h-4 text-muted-foreground" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-2" align="start">
                <div className="flex gap-1 flex-wrap max-w-[200px]">
                  {REACTION_EMOJIS.map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => handleReaction(emoji)}
                      className="p-1.5 hover:bg-muted rounded transition-colors text-lg"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>

            {/* Reply Button */}
            {!isReply && !isReplying && (
              <Button
                variant="ghost"
                size="sm"
                className="h-6 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => setIsReplying(true)}
              >
                <Reply className="w-3 h-3 mr-1" />
                Reply
              </Button>
            )}
          </div>

          {/* Reply Input */}
          {isReplying && (
            <div className="mt-3">
              <CommentInput
                onSubmit={handleReply}
                onCancel={() => setIsReplying(false)}
                placeholder="Write a reply..."
                submitLabel="Reply"
                autoFocus
              />
            </div>
          )}

          {/* Nested Replies */}
          {replies.length > 0 && (
            <div className="mt-3 space-y-3 border-l-2 border-border/50 pl-3">
              {replies.map((reply) => (
                <CommentItem
                  key={reply.id}
                  comment={reply}
                  currentUserId={currentUserId}
                  isReply
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
