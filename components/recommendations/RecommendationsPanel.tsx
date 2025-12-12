'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ThumbsUp,
  ThumbsDown,
  Bookmark,
  ChevronRight,
  RefreshCw,
  Settings2,
  Zap,
  Target,
  Brain,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  useRecommendationsStore,
  CandidateRecommendation,
} from '@/lib/stores/useRecommendationsStore';
import { generateRecommendations, getNewRecommendations } from '@/lib/utils/recommendations';
import { Candidate } from '@/lib/types/candidate';
import { cn } from '@/lib/utils';

interface RecommendationsPanelProps {
  candidates: Candidate[];
  onSelectCandidate: (candidate: Candidate) => void;
  onAddToList?: (candidate: Candidate) => void;
  className?: string;
}

export function RecommendationsPanel({
  candidates,
  onSelectCandidate,
  onAddToList,
  className,
}: RecommendationsPanelProps) {
  const {
    profiles,
    activeProfileId,
    recommendations,
    isGenerating,
    setRecommendations,
    setIsGenerating,
    setLastGeneratedAt,
    likeCandidate,
    dislikeCandidate,
    saveCandidate,
  } = useRecommendationsStore();

  const [showOnlyNew, setShowOnlyNew] = useState(true);

  const activeProfile = profiles.find((p) => p.id === activeProfileId);

  // Generate recommendations when candidates or profile changes
  useEffect(() => {
    if (!activeProfile || candidates.length === 0) {
      setRecommendations([]);
      return;
    }

    setIsGenerating(true);

    // Simulate AI processing delay
    const timer = setTimeout(() => {
      const recs = showOnlyNew
        ? getNewRecommendations(candidates, activeProfile, 10)
        : generateRecommendations(candidates, activeProfile).slice(0, 10);

      setRecommendations(recs);
      setLastGeneratedAt(new Date());
      setIsGenerating(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [candidates, activeProfile, showOnlyNew]);

  const handleRefresh = () => {
    if (!activeProfile || candidates.length === 0) return;

    setIsGenerating(true);
    setTimeout(() => {
      const recs = showOnlyNew
        ? getNewRecommendations(candidates, activeProfile, 10)
        : generateRecommendations(candidates, activeProfile).slice(0, 10);

      setRecommendations(recs);
      setLastGeneratedAt(new Date());
      setIsGenerating(false);
    }, 800);
  };

  const handleLike = (candidate: Candidate, e: React.MouseEvent) => {
    e.stopPropagation();
    likeCandidate(candidate.id, candidate);
  };

  const handleDislike = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    dislikeCandidate(candidateId);
  };

  const handleSave = (candidate: Candidate, e: React.MouseEvent) => {
    e.stopPropagation();
    saveCandidate(candidate.id, candidate);
    onAddToList?.(candidate);
  };

  if (!activeProfile) {
    return (
      <Card className={cn('p-6 glass-morphism', className)}>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Brain className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-semibold mb-2">AI Recommendations</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Create a recommendation profile to get AI-powered candidate suggestions.
          </p>
          <Button size="sm">
            <Settings2 className="w-4 h-4 mr-2" />
            Create Profile
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className={cn('glass-morphism overflow-hidden', className)}>
      {/* Header */}
      <div className="p-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm">AI Recommendations</h3>
              <p className="text-xs text-muted-foreground">{activeProfile.name}</p>
            </div>
          </div>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleRefresh}
                  disabled={isGenerating}
                >
                  <RefreshCw className={cn('w-4 h-4', isGenerating && 'animate-spin')} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Refresh recommendations</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Target className="w-3 h-3" />
            {activeProfile.requiredSkills.length} skills
          </span>
          <span className="flex items-center gap-1">
            <Zap className="w-3 h-3" />
            {recommendations.length} matches
          </span>
        </div>
      </div>

      {/* Recommendations List */}
      <div className="max-h-[500px] overflow-y-auto">
        {isGenerating ? (
          <div className="p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Brain className="w-6 h-6 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Analyzing candidates...</p>
          </div>
        ) : recommendations.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground">
              No recommendations available. Try adjusting your profile or searching for more candidates.
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {recommendations.map((rec, index) => (
              <RecommendationCard
                key={rec.candidate.id}
                recommendation={rec}
                index={index}
                onSelect={() => onSelectCandidate(rec.candidate)}
                onLike={(e) => handleLike(rec.candidate, e)}
                onDislike={(e) => handleDislike(rec.candidate.id, e)}
                onSave={(e) => handleSave(rec.candidate, e)}
              />
            ))}
          </AnimatePresence>
        )}
      </div>
    </Card>
  );
}

interface RecommendationCardProps {
  recommendation: CandidateRecommendation;
  index: number;
  onSelect: () => void;
  onLike: (e: React.MouseEvent) => void;
  onDislike: (e: React.MouseEvent) => void;
  onSave: (e: React.MouseEvent) => void;
}

function RecommendationCard({
  recommendation,
  index,
  onSelect,
  onLike,
  onDislike,
  onSave,
}: RecommendationCardProps) {
  const { candidate, score, reasons, matchedSkills } = recommendation;

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-blue-600 bg-blue-50';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ delay: index * 0.05 }}
      className="p-4 border-b border-border/50 hover:bg-muted/30 transition-colors cursor-pointer group"
      onClick={onSelect}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <Avatar className="w-10 h-10 border border-border/50">
          <AvatarImage src={candidate.avatar} alt={candidate.name} />
          <AvatarFallback className="text-xs bg-primary/10 text-primary">
            {getInitials(candidate.name)}
          </AvatarFallback>
        </Avatar>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-medium text-sm truncate">{candidate.name}</h4>
            <Badge className={cn('text-xs', getScoreColor(score))}>
              {score}% match
            </Badge>
          </div>

          <p className="text-xs text-muted-foreground truncate mb-2">
            {candidate.title} at {candidate.company}
          </p>

          {/* Match Progress */}
          <div className="mb-2">
            <Progress value={score} className="h-1" />
          </div>

          {/* Matched Skills */}
          {matchedSkills.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {matchedSkills.slice(0, 3).map((skill, i) => (
                <Badge key={i} variant="outline" className="text-xs py-0">
                  {skill}
                </Badge>
              ))}
              {matchedSkills.length > 3 && (
                <Badge variant="outline" className="text-xs py-0">
                  +{matchedSkills.length - 3}
                </Badge>
              )}
            </div>
          )}

          {/* Top Reason */}
          {reasons.length > 0 && (
            <p className="text-xs text-muted-foreground italic truncate">
              {reasons[0]}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={onLike}
                >
                  <ThumbsUp className="w-3.5 h-3.5 text-green-600" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">Good match</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={onDislike}
                >
                  <ThumbsDown className="w-3.5 h-3.5 text-red-600" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">Not a match</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={onSave}
                >
                  <Bookmark className="w-3.5 h-3.5 text-primary" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="left">Save candidate</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>

        <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}
