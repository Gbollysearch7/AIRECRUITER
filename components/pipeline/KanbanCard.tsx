'use client';

import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { motion } from 'framer-motion';
import {
  GripVertical,
  MapPin,
  Briefcase,
  Mail,
  MoreHorizontal,
  ExternalLink,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Candidate } from '@/lib/types/candidate';
import { cn } from '@/lib/utils';

interface KanbanCardProps {
  candidate: Candidate;
  onClick?: () => void;
  isDragging?: boolean;
}

export function KanbanCard({ candidate, onClick, isDragging = false }: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: candidate.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 dark:bg-green-950';
    if (score >= 75) return 'text-blue-600 bg-blue-50 dark:bg-blue-950';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950';
    return 'text-gray-600 bg-gray-50 dark:bg-gray-950';
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'touch-none',
        isSortableDragging && 'opacity-50'
      )}
    >
      <Card
        className={cn(
          'p-3 cursor-pointer hover:shadow-md transition-all group',
          isDragging && 'shadow-xl rotate-2 scale-105'
        )}
        onClick={onClick}
      >
        {/* Drag Handle & Actions Row */}
        <div className="flex items-center justify-between mb-2">
          <button
            {...attributes}
            {...listeners}
            className="p-1 -ml-1 rounded hover:bg-muted cursor-grab active:cursor-grabbing"
          >
            <GripVertical className="w-4 h-4 text-muted-foreground" />
          </button>

          <div className="flex items-center gap-1">
            <Badge
              className={cn(
                'text-xs py-0',
                getMatchScoreColor(candidate.matchScore)
              )}
            >
              {candidate.matchScore}%
            </Badge>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>View Profile</DropdownMenuItem>
                <DropdownMenuItem>Send Email</DropdownMenuItem>
                <DropdownMenuItem>Add to List</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Move to Sourced</DropdownMenuItem>
                <DropdownMenuItem>Move to Contacted</DropdownMenuItem>
                <DropdownMenuItem>Move to Interview</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-red-600">
                  Mark as Rejected
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Candidate Info */}
        <div className="flex items-start gap-3">
          <Avatar className="w-10 h-10 border">
            <AvatarImage src={candidate.avatar} alt={candidate.name} />
            <AvatarFallback className="text-xs bg-primary/10 text-primary">
              {getInitials(candidate.name)}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm truncate">{candidate.name}</h4>
            <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
              <Briefcase className="w-3 h-3 flex-shrink-0" />
              {candidate.title}
            </p>
            <p className="text-xs text-muted-foreground truncate flex items-center gap-1">
              <MapPin className="w-3 h-3 flex-shrink-0" />
              {candidate.location}
            </p>
          </div>
        </div>

        {/* Skills Preview */}
        <div className="mt-2 flex flex-wrap gap-1">
          {candidate.skills.slice(0, 2).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs py-0">
              {skill.name}
            </Badge>
          ))}
          {candidate.skills.length > 2 && (
            <Badge variant="outline" className="text-xs py-0">
              +{candidate.skills.length - 2}
            </Badge>
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-3 pt-2 border-t border-border/50 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-1">
            {candidate.email && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  window.location.href = `mailto:${candidate.email}`;
                }}
              >
                <Mail className="w-3 h-3" />
              </Button>
            )}
            {candidate.linkedin && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(candidate.linkedin, '_blank');
                }}
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            )}
          </div>
          <span className="text-xs text-muted-foreground">
            {candidate.company}
          </span>
        </div>
      </Card>
    </div>
  );
}
