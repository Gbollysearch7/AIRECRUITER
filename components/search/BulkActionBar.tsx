'use client';

import { X, Mail, List, Users, Repeat, Download, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { PipelineStage, PIPELINE_STAGE_LABELS } from '@/lib/types/outreach';

interface BulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onAddToList: () => void;
  onAddToSequence: () => void;
  onSendEmail: () => void;
  onChangeStage: (stage: PipelineStage) => void;
  onExport: () => void;
  onDelete: () => void;
}

export function BulkActionBar({
  selectedCount,
  onClearSelection,
  onAddToList,
  onAddToSequence,
  onSendEmail,
  onChangeStage,
  onExport,
  onDelete,
}: BulkActionBarProps) {
  if (selectedCount === 0) return null;

  const stages = [
    PipelineStage.SOURCED,
    PipelineStage.CONTACTED,
    PipelineStage.RESPONDED,
    PipelineStage.SCREENING,
    PipelineStage.INTERVIEWING,
    PipelineStage.OFFER,
    PipelineStage.HIRED,
    PipelineStage.REJECTED,
    PipelineStage.ON_HOLD,
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-5">
      <div className="bg-primary text-white rounded-xl shadow-2xl border border-primary/20 p-4 min-w-[600px]">
        <div className="flex items-center gap-4">
          {/* Selection Info */}
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
              {selectedCount} selected
            </Badge>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-white hover:bg-white/20"
              onClick={onClearSelection}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <div className="h-6 w-px bg-white/20" />

          {/* Actions */}
          <div className="flex items-center gap-2 flex-1">
            {/* Add to List */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <List className="w-4 h-4 mr-2" />
                  Add to List
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={onAddToList}>
                  <List className="w-4 h-4 mr-2" />
                  React Developers
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onAddToList}>
                  <List className="w-4 h-4 mr-2" />
                  Frontend Specialists
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onAddToList}>
                  <List className="w-4 h-4 mr-2" />
                  Senior Leadership
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onAddToList}>
                  <Users className="w-4 h-4 mr-2" />
                  Create New List...
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Add to Sequence */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <Repeat className="w-4 h-4 mr-2" />
                  Add to Sequence
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={onAddToSequence}>
                  <Repeat className="w-4 h-4 mr-2" />
                  5-Day Follow-up
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onAddToSequence}>
                  <Repeat className="w-4 h-4 mr-2" />
                  New Sequence...
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Change Stage */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/20"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Change Stage
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="max-h-80 overflow-y-auto">
                {stages.map((stage) => (
                  <DropdownMenuItem key={stage} onClick={() => onChangeStage(stage)}>
                    {PIPELINE_STAGE_LABELS[stage]}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Send Email */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={onSendEmail}
            >
              <Mail className="w-4 h-4 mr-2" />
              Send Email
            </Button>

            <div className="h-6 w-px bg-white/20" />

            {/* Export */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={onExport}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>

            {/* Delete */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 hover:bg-red-500/20"
              onClick={onDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
