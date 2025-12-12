'use client';

import { motion } from 'framer-motion';
import {
  MapPin,
  Briefcase,
  Award,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Check,
  Brain,
  FolderPlus,
  PanelRightOpen,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Candidate } from '@/lib/types/candidate';
import { StageBadge } from '@/components/pipeline/StageBadge';
import { PipelineStage } from '@/lib/types/outreach';
import { cn } from '@/lib/utils';
import { useSplitView } from '@/lib/contexts/SplitViewContext';

interface CandidateCardProps {
  candidate: Candidate;
  onClick?: () => void;
  selectable?: boolean;
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
  onAddToList?: () => void;
}

export function CandidateCard({ candidate, onClick, selectable = false, selected = false, onSelect, onAddToList }: CandidateCardProps) {
  const { openSplitView } = useSplitView();

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50 dark:bg-green-950';
    if (score >= 75) return 'text-blue-600 bg-blue-50 dark:bg-blue-950';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-950';
    return 'text-gray-600 bg-gray-50 dark:bg-gray-950';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (selectable && onSelect) {
      e.stopPropagation();
      onSelect(!selected);
    } else if (onClick) {
      onClick();
    }
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSelect) {
      onSelect(!selected);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card
        className={cn(
          "p-6 cursor-pointer hover:shadow-lg transition-all glass-morphism border-border/50 relative",
          selected && "ring-2 ring-primary bg-primary/5"
        )}
        onClick={handleCardClick}
      >
        {/* Selection Checkbox */}
        {selectable && (
          <div
            className="absolute top-4 left-4 z-10"
            onClick={handleCheckboxClick}
          >
            <div
              className={cn(
                "w-5 h-5 rounded border-2 flex items-center justify-center transition-all",
                selected
                  ? "bg-primary border-primary"
                  : "border-muted-foreground hover:border-primary"
              )}
            >
              {selected && <Check className="w-3 h-3 text-white" />}
            </div>
          </div>
        )}
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4">
            <Avatar className="w-16 h-16 border-2 border-primary/20">
              <AvatarImage src={candidate.avatar} alt={candidate.name} />
              <AvatarFallback className="text-lg font-semibold bg-primary text-white">
                {getInitials(candidate.name)}
              </AvatarFallback>
            </Avatar>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-semibold">{candidate.name}</h3>
                {candidate.matchScore >= 80 && (
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                    <Brain className="w-3 h-3 mr-1" />
                    Semantic Match
                  </Badge>
                )}
                {candidate.pipelineStage && (
                  <StageBadge stage={candidate.pipelineStage} />
                )}
              </div>
              <p className="text-sm text-muted-foreground flex items-center gap-1">
                <Briefcase className="w-3 h-3" />
                {candidate.title} at {candidate.company}
              </p>
              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" />
                {candidate.location}
              </p>
            </div>
          </div>

          {/* Match Score */}
          <div
            className={`px-3 py-1.5 rounded-lg font-semibold text-sm ${getMatchScoreColor(
              candidate.matchScore
            )}`}
          >
            {candidate.matchScore}% Match
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {candidate.summary}
        </p>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {candidate.skills.slice(0, 5).map((skill, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill.name}
            </Badge>
          ))}
          {candidate.skills.length > 5 && (
            <Badge variant="outline" className="text-xs">
              +{candidate.skills.length - 5} more
            </Badge>
          )}
        </div>

        {/* Social Links & Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            {candidate.linkedin && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openSplitView(candidate.linkedin!, `${candidate.name} - LinkedIn`, 'linkedin');
                      }}
                      className="text-muted-foreground hover:text-blue-600 transition-colors flex items-center gap-1 group"
                    >
                      <Linkedin className="w-4 h-4" />
                      <PanelRightOpen className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Open in split view</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
            {candidate.github && (
              <a
                href={candidate.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {candidate.website && (
              <a
                href={candidate.website}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {candidate.email && (
              <a
                href={`mailto:${candidate.email}`}
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            {candidate.phone && (
              <a
                href={`tel:${candidate.phone}`}
                onClick={(e) => e.stopPropagation()}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Add to List Button */}
          {onAddToList && (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onAddToList();
              }}
              className="text-xs gap-1.5 hover:bg-primary hover:text-primary-foreground"
            >
              <FolderPlus className="w-3.5 h-3.5" />
              Add to List
            </Button>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
