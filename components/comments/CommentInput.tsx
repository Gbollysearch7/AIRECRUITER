'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, AtSign, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { mockTeamMembers, TeamMember, Mention } from '@/lib/types/comment';
import { cn } from '@/lib/utils';

interface CommentInputProps {
  onSubmit: (content: string, mentions: Mention[]) => void;
  placeholder?: string;
  autoFocus?: boolean;
  initialValue?: string;
  onCancel?: () => void;
  submitLabel?: string;
}

export function CommentInput({
  onSubmit,
  placeholder = 'Add a comment... Use @ to mention team members',
  autoFocus = false,
  initialValue = '',
  onCancel,
  submitLabel = 'Comment',
}: CommentInputProps) {
  const [value, setValue] = useState(initialValue);
  const [showMentionDropdown, setShowMentionDropdown] = useState(false);
  const [mentionSearch, setMentionSearch] = useState('');
  const [mentionIndex, setMentionIndex] = useState(-1);
  const [cursorPosition, setCursorPosition] = useState(0);
  const [selectedMemberIndex, setSelectedMemberIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const filteredMembers = mockTeamMembers.filter((member) =>
    member.name.toLowerCase().includes(mentionSearch.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const cursorPos = e.target.selectionStart || 0;
    setValue(newValue);
    setCursorPosition(cursorPos);

    // Check if we're typing after @
    const textBeforeCursor = newValue.slice(0, cursorPos);
    const lastAtIndex = textBeforeCursor.lastIndexOf('@');

    if (lastAtIndex !== -1) {
      const textAfterAt = textBeforeCursor.slice(lastAtIndex + 1);
      // Only show dropdown if there's no space after @ (still typing the mention)
      if (!textAfterAt.includes(' ') && !textAfterAt.includes('\n')) {
        setMentionSearch(textAfterAt);
        setMentionIndex(lastAtIndex);
        setShowMentionDropdown(true);
        setSelectedMemberIndex(0);
        return;
      }
    }

    setShowMentionDropdown(false);
    setMentionIndex(-1);
  };

  const insertMention = useCallback(
    (member: TeamMember) => {
      if (mentionIndex === -1) return;

      const beforeMention = value.slice(0, mentionIndex);
      const afterMention = value.slice(cursorPosition);
      const newValue = `${beforeMention}@${member.name} ${afterMention}`;

      setValue(newValue);
      setShowMentionDropdown(false);
      setMentionIndex(-1);
      setMentionSearch('');

      // Focus and set cursor position after the mention
      setTimeout(() => {
        if (textareaRef.current) {
          const newPosition = mentionIndex + member.name.length + 2; // @ + name + space
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(newPosition, newPosition);
        }
      }, 0);
    },
    [mentionIndex, cursorPosition, value]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (showMentionDropdown && filteredMembers.length > 0) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedMemberIndex((prev) =>
          prev < filteredMembers.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedMemberIndex((prev) =>
          prev > 0 ? prev - 1 : filteredMembers.length - 1
        );
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        insertMention(filteredMembers[selectedMemberIndex]);
      } else if (e.key === 'Escape') {
        setShowMentionDropdown(false);
      }
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const extractMentions = (text: string): Mention[] => {
    const mentions: Mention[] = [];
    const mentionRegex = /@([A-Za-z\s]+?)(?=\s|$|@)/g;
    let match;

    while ((match = mentionRegex.exec(text)) !== null) {
      const mentionedName = match[1].trim();
      const member = mockTeamMembers.find(
        (m) => m.name.toLowerCase() === mentionedName.toLowerCase()
      );

      if (member) {
        mentions.push({
          userId: member.id,
          userName: member.name,
          startIndex: match.index,
          endIndex: match.index + match[0].length,
        });
      }
    }

    return mentions;
  };

  const handleSubmit = () => {
    if (!value.trim()) return;

    const mentions = extractMentions(value);
    onSubmit(value.trim(), mentions);
    setValue('');
  };

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [autoFocus]);

  return (
    <div className="relative">
      <div className="relative">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="min-h-[80px] pr-20 resize-none"
          rows={3}
        />
        <div className="absolute bottom-2 right-2 flex items-center gap-2">
          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel}>
              Cancel
            </Button>
          )}
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!value.trim()}
            className="gap-1"
          >
            <Send className="w-3 h-3" />
            {submitLabel}
          </Button>
        </div>
      </div>

      {/* Mention Dropdown */}
      {showMentionDropdown && filteredMembers.length > 0 && (
        <div className="absolute z-50 mt-1 w-64 bg-popover border rounded-lg shadow-lg py-1 max-h-48 overflow-y-auto">
          <div className="px-3 py-1.5 text-xs text-muted-foreground border-b mb-1">
            <AtSign className="w-3 h-3 inline mr-1" />
            Mention a team member
          </div>
          {filteredMembers.map((member, index) => (
            <button
              key={member.id}
              className={cn(
                'w-full px-3 py-2 text-left flex items-center gap-3 hover:bg-muted transition-colors',
                selectedMemberIndex === index && 'bg-muted'
              )}
              onClick={() => insertMention(member)}
              onMouseEnter={() => setSelectedMemberIndex(index)}
            >
              <Avatar className="w-7 h-7">
                <AvatarFallback className="text-xs bg-primary/10 text-primary">
                  {getInitials(member.name)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{member.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {member.email}
                </p>
              </div>
              <Badge variant="outline" className="text-xs capitalize">
                {member.role}
              </Badge>
            </button>
          ))}
        </div>
      )}

      {/* No matches found */}
      {showMentionDropdown && filteredMembers.length === 0 && mentionSearch && (
        <div className="absolute z-50 mt-1 w-64 bg-popover border rounded-lg shadow-lg p-4 text-center text-sm text-muted-foreground">
          No team members found matching &quot;{mentionSearch}&quot;
        </div>
      )}
    </div>
  );
}
