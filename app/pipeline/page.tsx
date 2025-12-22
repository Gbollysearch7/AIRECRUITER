'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  TrendingUp,
  Filter,
  Search,
  ArrowRight,
  LayoutGrid,
  List,
  Kanban,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AppLayout } from '@/components/layout/AppLayout';
import { KanbanBoard } from '@/components/pipeline/KanbanBoard';
import { AddToPipelineModal } from '@/components/pipeline/AddToPipelineModal';
import { PipelineStage, PIPELINE_STAGE_LABELS } from '@/lib/types/outreach';
import { Candidate } from '@/lib/types/candidate';
import { usePipelineStore } from '@/lib/stores/usePipelineStore';
import { toast } from 'sonner';

export default function PipelinePage() {
  const router = useRouter();
  const { candidates, updateStage, getStats } = usePipelineStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStage, setFilterStage] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');
  const [showAddModal, setShowAddModal] = useState(false);

  // Filter candidates based on search and stage filter
  const filteredCandidates = candidates.filter((candidate) => {
    const matchesSearch =
      searchQuery === '' ||
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.company.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage =
      filterStage === 'all' ||
      (candidate.pipelineStage || 'sourced') === filterStage;

    return matchesSearch && matchesStage;
  });

  // Group candidates by pipeline stage for stats
  const candidatesByStage = candidates.reduce((acc, candidate) => {
    const stage = candidate.pipelineStage || 'sourced';
    if (!acc[stage]) {
      acc[stage] = [];
    }
    acc[stage].push(candidate);
    return acc;
  }, {} as Record<string, Candidate[]>);

  const handleStageChange = (candidateId: string, newStage: PipelineStage) => {
    updateStage(candidateId, newStage);
    toast.success(`Candidate moved to ${PIPELINE_STAGE_LABELS[newStage]}`);
  };

  const handleCandidateClick = (candidate: Candidate) => {
    router.push(`/candidates/${candidate.id}`);
  };

  const totalCandidates = candidates.length;
  const activeStages = Object.keys(candidatesByStage).filter(
    (stage) => candidatesByStage[stage]?.length > 0
  ).length;
  const hiredCount = candidatesByStage['hired']?.length || 0;
  const conversionRate =
    totalCandidates > 0 ? ((hiredCount / totalCandidates) * 100).toFixed(1) : '0.0';

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Recruitment Pipeline</h1>
            <p className="text-muted-foreground">
              Track and manage candidates through your hiring stages
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button
              className="bg-primary text-white hover:bg-primary/90"
              onClick={() => setShowAddModal(true)}
            >
              <Users className="w-4 h-4 mr-2" />
              Add Candidates
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{totalCandidates}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-purple-100 dark:bg-purple-950 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{activeStages}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Active Stages</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{conversionRate}%</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Conversion Rate</p>
              </div>
            </div>
          </Card>

          <Card className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center">
                <Users className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold">{hiredCount}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">Hired</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStage} onValueChange={setFilterStage}>
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="All stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="sourced">Sourced</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="responded">Responded</SelectItem>
                <SelectItem value="screening">Screening</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offer">Offer</SelectItem>
                <SelectItem value="hired">Hired</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'kanban' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('kanban')}
              className={viewMode === 'kanban' ? 'bg-primary text-white' : ''}
            >
              <Kanban className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Kanban</span>
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
              className={viewMode === 'list' ? 'bg-primary text-white' : ''}
            >
              <List className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">List</span>
            </Button>
          </div>
        </div>

        {/* Empty State */}
        {candidates.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Kanban className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Candidates in Pipeline</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Add candidates from your search results to start tracking them through your hiring stages.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button onClick={() => router.push('/search')} className="w-full sm:w-auto">
                <Search className="w-4 h-4 mr-2" />
                Search Candidates
              </Button>
              <Button variant="outline" onClick={() => router.push('/candidates')} className="w-full sm:w-auto">
                View All Candidates
              </Button>
            </div>
          </Card>
        ) : (
          <>
            {/* Kanban Board */}
            {viewMode === 'kanban' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <KanbanBoard
                  candidates={filteredCandidates}
                  onCandidateClick={handleCandidateClick}
                  onStageChange={handleStageChange}
                />
              </motion.div>
            )}

            {/* List View */}
            {viewMode === 'list' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left p-4 font-medium text-sm">Candidate</th>
                          <th className="text-left p-4 font-medium text-sm">Title</th>
                          <th className="text-left p-4 font-medium text-sm">Company</th>
                          <th className="text-left p-4 font-medium text-sm">Stage</th>
                          <th className="text-left p-4 font-medium text-sm">Match</th>
                          <th className="text-left p-4 font-medium text-sm">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCandidates.map((candidate) => (
                          <tr
                            key={candidate.id}
                            className="border-b hover:bg-muted/30 cursor-pointer"
                            onClick={() => handleCandidateClick(candidate)}
                          >
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                                  {candidate.name.charAt(0)}
                                </div>
                                <span className="font-medium">{candidate.name}</span>
                              </div>
                            </td>
                            <td className="p-4 text-sm text-muted-foreground">
                              {candidate.title}
                            </td>
                            <td className="p-4 text-sm text-muted-foreground">
                              {candidate.company}
                            </td>
                            <td className="p-4">
                              <Badge variant="outline" className="text-xs">
                                {PIPELINE_STAGE_LABELS[candidate.pipelineStage || 'sourced']}
                              </Badge>
                            </td>
                            <td className="p-4">
                              <span className="text-sm font-medium">{candidate.matchScore}%</span>
                            </td>
                            <td className="p-4">
                              <Button variant="ghost" size="sm">
                                View
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            )}
          </>
        )}
      </div>

      {/* Add to Pipeline Modal */}
      <AddToPipelineModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </AppLayout>
  );
}
