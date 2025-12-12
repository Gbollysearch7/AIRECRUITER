'use client';

import React, { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { motion } from 'framer-motion';
import { Plus, MoreHorizontal, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage } from '@/lib/types/outreach';
import { cn } from '@/lib/utils';

interface KanbanBoardProps {
  candidates: Candidate[];
  onCandidateClick?: (candidate: Candidate) => void;
  onStageChange?: (candidateId: string, newStage: PipelineStage) => void;
}

interface Column {
  id: PipelineStage;
  title: string;
  color: string;
  bgColor: string;
}

const COLUMNS: Column[] = [
  { id: PipelineStage.SOURCED, title: 'Sourced', color: 'text-blue-600', bgColor: 'bg-blue-50 dark:bg-blue-950' },
  { id: PipelineStage.CONTACTED, title: 'Contacted', color: 'text-purple-600', bgColor: 'bg-purple-50 dark:bg-purple-950' },
  { id: PipelineStage.RESPONDED, title: 'Responded', color: 'text-cyan-600', bgColor: 'bg-cyan-50 dark:bg-cyan-950' },
  { id: PipelineStage.SCREENING, title: 'Screening', color: 'text-amber-600', bgColor: 'bg-amber-50 dark:bg-amber-950' },
  { id: PipelineStage.INTERVIEWING, title: 'Interview', color: 'text-orange-600', bgColor: 'bg-orange-50 dark:bg-orange-950' },
  { id: PipelineStage.OFFER, title: 'Offer', color: 'text-green-600', bgColor: 'bg-green-50 dark:bg-green-950' },
  { id: PipelineStage.HIRED, title: 'Hired', color: 'text-emerald-600', bgColor: 'bg-emerald-50 dark:bg-emerald-950' },
  { id: PipelineStage.REJECTED, title: 'Rejected', color: 'text-red-600', bgColor: 'bg-red-50 dark:bg-red-950' },
];

export function KanbanBoard({
  candidates,
  onCandidateClick,
  onStageChange,
}: KanbanBoardProps) {
  const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);
  const [localCandidates, setLocalCandidates] = useState(candidates);

  // Group candidates by stage
  const candidatesByStage = useMemo(() => {
    const grouped: Record<PipelineStage, Candidate[]> = {
      [PipelineStage.SOURCED]: [],
      [PipelineStage.CONTACTED]: [],
      [PipelineStage.RESPONDED]: [],
      [PipelineStage.SCREENING]: [],
      [PipelineStage.INTERVIEWING]: [],
      [PipelineStage.OFFER]: [],
      [PipelineStage.HIRED]: [],
      [PipelineStage.REJECTED]: [],
      [PipelineStage.ON_HOLD]: [],
    };

    localCandidates.forEach((candidate) => {
      const stage = candidate.pipelineStage || PipelineStage.SOURCED;
      if (grouped[stage]) {
        grouped[stage].push(candidate);
      }
    });

    return grouped;
  }, [localCandidates]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findContainer = (id: string): PipelineStage | null => {
    if (COLUMNS.find((col) => col.id === id)) {
      return id as PipelineStage;
    }

    for (const [stage, candidates] of Object.entries(candidatesByStage)) {
      if (candidates.find((c) => c.id === id)) {
        return stage as PipelineStage;
      }
    }

    return null;
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const candidate = localCandidates.find((c) => c.id === active.id);
    if (candidate) {
      setActiveCandidate(candidate);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return;
    }

    setLocalCandidates((prev) => {
      return prev.map((candidate) => {
        if (candidate.id === activeId) {
          return { ...candidate, pipelineStage: overContainer };
        }
        return candidate;
      });
    });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveCandidate(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeContainer = findContainer(activeId);
    const overContainer = findContainer(overId);

    if (!activeContainer || !overContainer) {
      setActiveCandidate(null);
      return;
    }

    if (activeContainer !== overContainer) {
      // Already handled in dragOver
      onStageChange?.(activeId, overContainer);
    } else {
      // Reorder within same column
      const activeIndex = candidatesByStage[activeContainer].findIndex(
        (c) => c.id === activeId
      );
      const overIndex = candidatesByStage[overContainer].findIndex(
        (c) => c.id === overId
      );

      if (activeIndex !== overIndex) {
        setLocalCandidates((prev) => {
          const columnItems = prev.filter(
            (c) => (c.pipelineStage || PipelineStage.SOURCED) === activeContainer
          );
          const otherItems = prev.filter(
            (c) => (c.pipelineStage || PipelineStage.SOURCED) !== activeContainer
          );

          const reordered = arrayMove(columnItems, activeIndex, overIndex);
          return [...otherItems, ...reordered];
        });
      }
    }

    setActiveCandidate(null);
  };

  const handleDragCancel = () => {
    setActiveCandidate(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex gap-4 overflow-x-auto pb-4 px-1">
        {COLUMNS.map((column) => (
          <KanbanColumn
            key={column.id}
            column={column}
            candidates={candidatesByStage[column.id]}
            onCandidateClick={onCandidateClick}
          />
        ))}
      </div>

      <DragOverlay>
        {activeCandidate && (
          <KanbanCard
            candidate={activeCandidate}
            isDragging
          />
        )}
      </DragOverlay>
    </DndContext>
  );
}
