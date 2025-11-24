'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Users,
  TrendingUp,
  Filter,
  Search,
  ArrowRight,
  Mail,
  Phone,
  Linkedin,
  Calendar,
  MoreVertical,
  Eye,
  MessageSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AppLayout } from '@/components/layout/AppLayout';
import { mockCandidates } from '@/lib/data/mockData';
import { PipelineStage, PIPELINE_STAGE_LABELS } from '@/lib/types/outreach';
import { StageBadge } from '@/components/pipeline/StageBadge';
import { Candidate } from '@/lib/types/candidate';

export default function PipelinePage() {
  const [candidates] = useState(mockCandidates);
  const [searchQuery, setSearchQuery] = useState('');

  // Group candidates by pipeline stage
  const candidatesByStage = candidates.reduce((acc, candidate) => {
    const stage = candidate.pipelineStage || PipelineStage.SOURCED;
    if (!acc[stage]) {
      acc[stage] = [];
    }
    acc[stage].push(candidate);
    return acc;
  }, {} as Record<PipelineStage, Candidate[]>);

  // Define the stages we want to show in order
  const stages = [
    PipelineStage.SOURCED,
    PipelineStage.CONTACTED,
    PipelineStage.RESPONDED,
    PipelineStage.SCREENING,
    PipelineStage.INTERVIEWING,
    PipelineStage.OFFER,
    PipelineStage.HIRED,
  ];

  const getStageColor = (stage: PipelineStage) => {
    const colorMap: Record<PipelineStage, string> = {
      [PipelineStage.SOURCED]: 'border-blue-500',
      [PipelineStage.CONTACTED]: 'border-purple-500',
      [PipelineStage.RESPONDED]: 'border-cyan-500',
      [PipelineStage.SCREENING]: 'border-yellow-500',
      [PipelineStage.INTERVIEWING]: 'border-orange-500',
      [PipelineStage.OFFER]: 'border-green-500',
      [PipelineStage.HIRED]: 'border-emerald-500',
      [PipelineStage.REJECTED]: 'border-red-500',
      [PipelineStage.ON_HOLD]: 'border-gray-500',
    };
    return colorMap[stage];
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const totalCandidates = candidates.length;
  const activeStages = stages.filter((stage) => candidatesByStage[stage]?.length > 0).length;
  const conversionRate = totalCandidates > 0
    ? ((candidatesByStage[PipelineStage.HIRED]?.length || 0) / totalCandidates * 100).toFixed(1)
    : '0.0';

  return (
    <AppLayout>
      <div className="p-8 max-w-full">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Recruitment Pipeline</h1>
            <p className="text-muted-foreground">
              Track candidates through your hiring stages
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90">
              <Users className="w-4 h-4 mr-2" />
              Add Candidates
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{totalCandidates}</p>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeStages}</p>
                <p className="text-sm text-muted-foreground">Active Stages</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">{conversionRate}%</p>
                <p className="text-sm text-muted-foreground">Conversion Rate</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
                <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {candidatesByStage[PipelineStage.HIRED]?.length || 0}
                </p>
                <p className="text-sm text-muted-foreground">Hired</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search candidates..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageCandidates = candidatesByStage[stage] || [];
            const stageColor = getStageColor(stage);

            return (
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-shrink-0 w-80"
              >
                <Card className={`border-t-4 ${stageColor}`}>
                  {/* Column Header */}
                  <div className="p-4 border-b border-border">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{PIPELINE_STAGE_LABELS[stage]}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {stageCandidates.length}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stageCandidates.length === 0 && 'No candidates'}
                      {stageCandidates.length === 1 && '1 candidate'}
                      {stageCandidates.length > 1 && `${stageCandidates.length} candidates`}
                    </div>
                  </div>

                  {/* Candidate Cards */}
                  <div className="p-3 space-y-3 max-h-[600px] overflow-y-auto">
                    {stageCandidates.map((candidate, idx) => (
                      <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer glass-morphism group">
                          {/* Candidate Header */}
                          <div className="flex items-start gap-3 mb-3">
                            <Avatar className="w-10 h-10 border border-primary/20">
                              <AvatarImage src={candidate.avatar} alt={candidate.name} />
                              <AvatarFallback className="text-xs font-semibold bg-primary text-white">
                                {getInitials(candidate.name)}
                              </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 min-w-0">
                              <h4 className="font-semibold text-sm truncate">{candidate.name}</h4>
                              <p className="text-xs text-muted-foreground truncate">
                                {candidate.title}
                              </p>
                              <p className="text-xs text-muted-foreground truncate">
                                {candidate.company}
                              </p>
                            </div>

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  <MoreVertical className="w-3 h-3" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-3 h-3 mr-2" />
                                  View Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Mail className="w-3 h-3 mr-2" />
                                  Send Email
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <MessageSquare className="w-3 h-3 mr-2" />
                                  Add Note
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>

                          {/* Match Score */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-1">
                              <div className="w-full bg-muted rounded-full h-1.5 w-20">
                                <div
                                  className="bg-primary h-1.5 rounded-full"
                                  style={{ width: `${candidate.matchScore}%` }}
                                />
                              </div>
                              <span className="text-xs font-semibold text-muted-foreground">
                                {candidate.matchScore}%
                              </span>
                            </div>
                          </div>

                          {/* Skills */}
                          <div className="flex flex-wrap gap-1 mb-3">
                            {candidate.skills.slice(0, 2).map((skill, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs py-0">
                                {skill.name}
                              </Badge>
                            ))}
                            {candidate.skills.length > 2 && (
                              <Badge variant="outline" className="text-xs py-0">
                                +{candidate.skills.length - 2}
                              </Badge>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex items-center gap-2 text-muted-foreground">
                            {candidate.email && (
                              <a
                                href={`mailto:${candidate.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="hover:text-primary transition-colors"
                              >
                                <Mail className="w-3 h-3" />
                              </a>
                            )}
                            {candidate.phone && (
                              <a
                                href={`tel:${candidate.phone}`}
                                onClick={(e) => e.stopPropagation()}
                                className="hover:text-primary transition-colors"
                              >
                                <Phone className="w-3 h-3" />
                              </a>
                            )}
                            {candidate.linkedin && (
                              <a
                                href={candidate.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="hover:text-primary transition-colors"
                              >
                                <Linkedin className="w-3 h-3" />
                              </a>
                            )}
                            {candidate.lastContacted && (
                              <div className="ml-auto flex items-center gap-1 text-xs">
                                <Calendar className="w-3 h-3" />
                                <span>
                                  {new Date(candidate.lastContacted).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                  })}
                                </span>
                              </div>
                            )}
                          </div>
                        </Card>
                      </motion.div>
                    ))}

                    {/* Empty State */}
                    {stageCandidates.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        No candidates in this stage
                      </div>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
