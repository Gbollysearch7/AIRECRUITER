'use client';

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { KanbanCard } from './KanbanCard';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage } from '@/lib/types/outreach';
import { cn } from '@/lib/utils';

interface Column {
  id: PipelineStage;
  title: string;
  color: string;
  bgColor: string;
}

interface KanbanColumnProps {
  column: Column;
  candidates: Candidate[];
  onCandidateClick?: (candidate: Candidate) => void;
}

export function KanbanColumn({
  column,
  candidates,
  onCandidateClick,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-shrink-0 w-72"
    >
      {/* Column Header */}
      <div
        className={cn(
          'p-3 rounded-t-xl border-b-2',
          column.bgColor,
          column.color.replace('text-', 'border-')
        )}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className={cn('font-semibold text-sm', column.color)}>
              {column.title}
            </h3>
            <Badge
              variant="secondary"
              className={cn('text-xs', column.bgColor, column.color)}
            >
              {candidates.length}
            </Badge>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Sort by match score</DropdownMenuItem>
              <DropdownMenuItem>Sort by name</DropdownMenuItem>
              <DropdownMenuItem>Sort by date added</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">Clear column</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Column Body */}
      <div
        ref={setNodeRef}
        className={cn(
          'min-h-[500px] p-2 rounded-b-xl border border-t-0 transition-colors',
          isOver ? 'bg-primary/5 border-primary' : 'bg-muted/30 border-border/50'
        )}
      >
        <SortableContext
          items={candidates.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {candidates.map((candidate) => (
              <KanbanCard
                key={candidate.id}
                candidate={candidate}
                onClick={() => onCandidateClick?.(candidate)}
              />
            ))}
          </div>
        </SortableContext>

        {/* Add Card Button */}
        {candidates.length === 0 && (
          <div className="flex items-center justify-center h-32 text-center">
            <p className="text-sm text-muted-foreground">
              Drag candidates here
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
