'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import {
  Users,
  Filter,
  Download,
  Mail,
  UserPlus,
  Search,
  MoreVertical,
  MapPin,
  Briefcase,
  TrendingUp,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AppLayout } from '@/components/layout/AppLayout';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage, PIPELINE_STAGE_LABELS, PIPELINE_STAGE_COLORS } from '@/lib/types/outreach';
import { PaginationControls } from '@/components/ui/pagination-controls';
import { usePagination } from '@/hooks/usePagination';
import { ExportModal } from '@/components/export/ExportModal';

export default function CandidatesPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('all');
  // Candidates will be populated from search results or imported data
  const [candidates] = useState<Candidate[]>([]);
  const [showExportModal, setShowExportModal] = useState(false);

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch =
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.company.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = stageFilter === 'all' || candidate.pipelineStage === stageFilter;

    return matchesSearch && matchesStage;
  });

  // Pagination
  const {
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    paginatedItems,
    setPage,
    setPageSize,
  } = usePagination({
    items: filteredCandidates,
    initialPageSize: 10,
  });

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const getStageColor = (stage: PipelineStage) => {
    const color = PIPELINE_STAGE_COLORS[stage];
    return `bg-${color}-100 text-${color}-700 dark:bg-${color}-900 dark:text-${color}-300`;
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold mb-2">Candidates</h1>
            <p className="text-muted-foreground">
              Manage all your talent prospects in one place
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <Button variant="outline" size="sm" onClick={() => setShowExportModal(true)}>
              <Download className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button variant="outline" size="sm">
              <Mail className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Bulk Email</span>
            </Button>
            <Button size="sm">
              <UserPlus className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Add Candidate</span>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Candidates', value: candidates.length, icon: Users, color: 'blue' },
            { label: 'Active Interviews', value: candidates.filter(c => c.pipelineStage === PipelineStage.INTERVIEWING).length, icon: TrendingUp, color: 'green' },
            { label: 'Pending Response', value: candidates.filter(c => c.pipelineStage === PipelineStage.CONTACTED).length, icon: Clock, color: 'yellow' },
            { label: 'Offers Extended', value: candidates.filter(c => c.pipelineStage === PipelineStage.OFFER).length, icon: Briefcase, color: 'purple' },
          ].map((stat, index) => (
            <Card key={index} className="p-4 sm:p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-6 h-6 sm:w-8 sm:h-8 text-${stat.color}-500`} />
                <Badge variant="secondary" className="text-xs">
                  {candidates.length > 0 ? Math.round((stat.value / candidates.length) * 100) : 0}%
                </Badge>
              </div>
              <p className="text-xl sm:text-2xl font-bold">{stat.value}</p>
              <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search candidates by name, title, or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                {Object.values(PipelineStage).map(stage => (
                  <SelectItem key={stage} value={stage}>
                    {PIPELINE_STAGE_LABELS[stage]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </Card>

        {/* Candidates Table */}
        <Card className="mb-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b">
                <tr>
                  <th className="text-left p-4 font-medium">Candidate</th>
                  <th className="text-left p-4 font-medium hidden md:table-cell">Current Role</th>
                  <th className="text-left p-4 font-medium hidden lg:table-cell">Location</th>
                  <th className="text-left p-4 font-medium hidden xl:table-cell">Skills</th>
                  <th className="text-left p-4 font-medium">Stage</th>
                  <th className="text-left p-4 font-medium hidden sm:table-cell">Match</th>
                  <th className="text-right p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedItems.map((candidate, index) => (
                  <motion.tr
                    key={candidate.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="border-b last:border-0 hover:bg-accent/50 cursor-pointer"
                    onClick={() => router.push(`/candidates/${candidate.id}`)}
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 sm:w-10 sm:h-10">
                          <AvatarImage src={candidate.avatar} />
                          <AvatarFallback className="text-xs sm:text-sm">{getInitials(candidate.name)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-medium truncate">{candidate.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate md:hidden">
                            {candidate.title}
                          </p>
                          <p className="text-xs text-muted-foreground truncate hidden md:block">
                            {candidate.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <p className="font-medium truncate max-w-[200px]">{candidate.title}</p>
                      <p className="text-sm text-muted-foreground truncate max-w-[200px]">{candidate.company}</p>
                    </td>
                    <td className="p-4 hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate max-w-[150px]">{candidate.location}</span>
                      </div>
                    </td>
                    <td className="p-4 hidden xl:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {candidate.skills.slice(0, 3).map((skill, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {skill.name}
                          </Badge>
                        ))}
                        {candidate.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{candidate.skills.length - 3}
                          </Badge>
                        )}
                      </div>
                    </td>
                    <td className="p-4">
                      <Badge variant="secondary" className={`text-xs ${candidate.pipelineStage ? getStageColor(candidate.pipelineStage) : ''}`}>
                        {candidate.pipelineStage ? PIPELINE_STAGE_LABELS[candidate.pipelineStage] : 'New'}
                      </Badge>
                    </td>
                    <td className="p-4 hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-12 sm:w-16 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${candidate.matchScore}%` }}
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{candidate.matchScore}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => e.stopPropagation()}>
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            router.push(`/candidates/${candidate.id}`);
                          }}>
                            View Profile
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            Add to List
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                            Change Stage
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Pagination */}
        {filteredCandidates.length > 0 && (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            className="mb-6"
          />
        )}

        {candidates.length === 0 ? (
          <Card className="p-8 sm:p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Candidates Yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Start searching for candidates to add them to your talent pool.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button onClick={() => router.push('/search')} className="w-full sm:w-auto">
                <Search className="w-4 h-4 mr-2" />
                Search Candidates
              </Button>
              <Button variant="outline" onClick={() => router.push('/pipeline')} className="w-full sm:w-auto">
                View Pipeline
              </Button>
            </div>
          </Card>
        ) : filteredCandidates.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-lg font-medium mb-2">No candidates found</p>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        ) : null}
      </div>

      {/* Export Modal */}
      <ExportModal
        open={showExportModal}
        onOpenChange={setShowExportModal}
        candidates={filteredCandidates}
        title="Candidates Export"
      />
    </AppLayout>
  );
}
