'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Linkedin,
  Github,
  ExternalLink,
  Mail,
  Check,
  ChevronUp,
  ChevronDown,
  FolderPlus,
  ArrowUpDown,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Candidate } from '@/lib/types/candidate';
import { StageBadge } from '@/components/pipeline/StageBadge';
import { cn } from '@/lib/utils';
import { useSplitView } from '@/lib/contexts/SplitViewContext';

interface CandidateTableViewProps {
  candidates: Candidate[];
  onCandidateClick?: (candidate: Candidate) => void;
  selectable?: boolean;
  selectedCandidates?: Set<string>;
  onSelect?: (candidateId: string, selected: boolean) => void;
  onSelectAll?: (selected: boolean) => void;
  onAddToList?: (candidate: Candidate) => void;
}

type SortField = 'name' | 'title' | 'company' | 'location' | 'matchScore';
type SortDirection = 'asc' | 'desc';

export function CandidateTableView({
  candidates,
  onCandidateClick,
  selectable = false,
  selectedCandidates = new Set(),
  onSelect,
  onSelectAll,
  onAddToList,
}: CandidateTableViewProps) {
  const { openSplitView } = useSplitView();
  const [sortField, setSortField] = useState<SortField>('matchScore');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 dark:bg-green-950/50';
    if (score >= 75) return 'text-blue-600 bg-blue-50 dark:bg-blue-950/50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950/50';
    return 'text-gray-600 bg-gray-50 dark:bg-gray-950/50';
  };

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedCandidates = [...candidates].sort((a, b) => {
    let comparison = 0;
    switch (sortField) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'company':
        comparison = a.company.localeCompare(b.company);
        break;
      case 'location':
        comparison = a.location.localeCompare(b.location);
        break;
      case 'matchScore':
        comparison = a.matchScore - b.matchScore;
        break;
    }
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const allSelected = candidates.length > 0 && candidates.every(c => selectedCandidates.has(c.id));
  const someSelected = candidates.some(c => selectedCandidates.has(c.id)) && !allSelected;

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3 h-3 ml-1 opacity-50" />;
    }
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-3 h-3 ml-1" />
    ) : (
      <ChevronDown className="w-3 h-3 ml-1" />
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-lg border border-border overflow-hidden bg-card"
    >
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              {selectable && (
                <TableHead className="w-[40px]">
                  <Checkbox
                    checked={allSelected}
                    ref={(el) => {
                      if (el) {
                        (el as HTMLButtonElement & { indeterminate?: boolean }).indeterminate = someSelected;
                      }
                    }}
                    onCheckedChange={(checked) => onSelectAll?.(!!checked)}
                  />
                </TableHead>
              )}
              <TableHead className="w-[250px]">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center font-semibold hover:text-primary transition-colors"
                >
                  Name
                  <SortIcon field="name" />
                </button>
              </TableHead>
              <TableHead className="w-[200px]">
                <button
                  onClick={() => handleSort('title')}
                  className="flex items-center font-semibold hover:text-primary transition-colors"
                >
                  Position
                  <SortIcon field="title" />
                </button>
              </TableHead>
              <TableHead className="w-[150px]">
                <button
                  onClick={() => handleSort('company')}
                  className="flex items-center font-semibold hover:text-primary transition-colors"
                >
                  Company
                  <SortIcon field="company" />
                </button>
              </TableHead>
              <TableHead className="w-[150px]">
                <button
                  onClick={() => handleSort('location')}
                  className="flex items-center font-semibold hover:text-primary transition-colors"
                >
                  Location
                  <SortIcon field="location" />
                </button>
              </TableHead>
              <TableHead className="w-[100px]">Links</TableHead>
              <TableHead className="w-[100px]">
                <button
                  onClick={() => handleSort('matchScore')}
                  className="flex items-center font-semibold hover:text-primary transition-colors"
                >
                  Match
                  <SortIcon field="matchScore" />
                </button>
              </TableHead>
              <TableHead className="w-[100px]">Stage</TableHead>
              {onAddToList && <TableHead className="w-[80px]"></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCandidates.map((candidate, index) => (
              <TableRow
                key={candidate.id}
                className={cn(
                  "cursor-pointer hover:bg-muted/50 transition-colors",
                  selectedCandidates.has(candidate.id) && "bg-primary/5"
                )}
                onClick={() => onCandidateClick?.(candidate)}
              >
                {selectable && (
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedCandidates.has(candidate.id)}
                      onCheckedChange={(checked) => onSelect?.(candidate.id, !!checked)}
                    />
                  </TableCell>
                )}
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-8 h-8 border border-border">
                      <AvatarImage src={candidate.avatar} alt={candidate.name} />
                      <AvatarFallback className="text-xs bg-primary/10 text-primary">
                        {getInitials(candidate.name)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium truncate max-w-[180px]">
                      {candidate.name}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground truncate max-w-[180px] block">
                    {candidate.title}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm truncate max-w-[130px] block">
                    {candidate.company}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground truncate max-w-[130px] block">
                    {candidate.location}
                  </span>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-2">
                    {candidate.linkedin && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button
                              onClick={() => openSplitView(candidate.linkedin!, `${candidate.name} - LinkedIn`, 'linkedin')}
                              className="text-muted-foreground hover:text-blue-600 transition-colors"
                            >
                              <Linkedin className="w-4 h-4" />
                            </button>
                          </TooltipTrigger>
                          <TooltipContent>Open LinkedIn</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    {candidate.github && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={candidate.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>Open GitHub</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    {candidate.email && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={`mailto:${candidate.email}`}
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>{candidate.email}</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                    {candidate.website && (
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <a
                              href={candidate.website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-primary transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </TooltipTrigger>
                          <TooltipContent>Visit Website</TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className={cn(
                      "text-xs font-semibold",
                      getMatchScoreColor(candidate.matchScore)
                    )}
                  >
                    {candidate.matchScore}%
                  </Badge>
                </TableCell>
                <TableCell>
                  {candidate.pipelineStage ? (
                    <StageBadge stage={candidate.pipelineStage} />
                  ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                  )}
                </TableCell>
                {onAddToList && (
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onAddToList(candidate)}
                            className="h-8 w-8 p-0"
                          >
                            <FolderPlus className="w-4 h-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Add to List</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {candidates.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          No candidates to display
        </div>
      )}
    </motion.div>
  );
}
