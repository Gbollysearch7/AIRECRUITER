'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Users,
  Filter,
  Download,
  Mail,
  MoreVertical,
  UserMinus,
  MapPin,
  Briefcase,
  Star,
  Edit,
  Plus,
  Search,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AppLayout } from '@/components/layout/AppLayout';
import { useListsStore } from '@/lib/stores/useListsStore';
import { useSearchStore } from '@/lib/stores/useSearchStore';
import { Candidate } from '@/lib/types/candidate';
import { PipelineStage, PIPELINE_STAGE_LABELS, PIPELINE_STAGE_COLORS } from '@/lib/types/outreach';
import { toast } from 'sonner';

export default function ListDetailPage() {
  const router = useRouter();
  const params = useParams();
  const listId = params.id as string;

  const { getListById, getCandidatesInList, removeCandidateFromList, getCandidateById } = useListsStore();
  const { setSelectedCandidate } = useSearchStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [list, setList] = useState(getListById(listId));
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [removeConfirm, setRemoveConfirm] = useState<{ candidateId: string; name: string } | null>(null);

  // Load list and candidates
  useEffect(() => {
    const currentList = getListById(listId);
    setList(currentList);
    if (currentList) {
      setCandidates(getCandidatesInList(listId));
    }
  }, [listId, getListById, getCandidatesInList]);

  const filteredCandidates = candidates.filter(candidate =>
    candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    candidate.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getStageColor = (stage: PipelineStage) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
      purple: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
      cyan: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300',
      yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300',
      orange: 'bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300',
      green: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
      emerald: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300',
      red: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
      gray: 'bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-300',
    };
    const color = PIPELINE_STAGE_COLORS[stage];
    return colorMap[color] || colorMap.blue;
  };

  const handleViewProfile = (candidate: Candidate) => {
    setSelectedCandidate(candidate);
    router.push(`/candidates/${candidate.id}`);
  };

  const handleRemoveCandidate = () => {
    if (removeConfirm) {
      removeCandidateFromList(listId, removeConfirm.candidateId);
      setCandidates(getCandidatesInList(listId));
      toast.success(`Removed ${removeConfirm.name} from list`);
      setRemoveConfirm(null);
    }
  };

  if (!list) {
    return (
      <AppLayout>
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push('/lists')}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Lists
          </Button>
          <Card className="p-8 sm:p-12 text-center">
            <Users className="w-12 h-12 sm:w-16 sm:h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg sm:text-xl font-semibold mb-2">List not found</h3>
            <p className="text-muted-foreground mb-6">
              This list may have been deleted or doesn&apos;t exist.
            </p>
            <Button onClick={() => router.push('/lists')}>
              Go to Lists
            </Button>
          </Card>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/lists')}
          className="mb-4 sm:mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Lists
        </Button>

        {/* Header */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold">{list.name}</h1>
              <Button variant="ghost" size="icon" className="hidden sm:flex">
                <Edit className="w-4 h-4" />
              </Button>
            </div>
            {list.description && (
              <p className="text-muted-foreground mb-4 text-sm sm:text-base">{list.description}</p>
            )}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{candidates.length}</span>
                <span className="text-muted-foreground">candidates</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Created {new Date(list.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 w-full lg:w-auto">
            <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
              <Download className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
              <Mail className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Send Email</span>
            </Button>
            <Button size="sm" onClick={() => router.push('/search')} className="flex-1 lg:flex-none">
              <Plus className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Add Candidates</span>
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {[
            { label: 'Total', value: candidates.length, color: 'blue' },
            { label: 'Contacted', value: candidates.filter(c => c.pipelineStage === PipelineStage.CONTACTED || c.pipelineStage === PipelineStage.RESPONDED).length, color: 'purple' },
            { label: 'Interviewing', value: candidates.filter(c => c.pipelineStage === PipelineStage.INTERVIEWING).length, color: 'green' },
            { label: 'Avg Match', value: candidates.length > 0 ? `${Math.round(candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length)}%` : '0%', color: 'orange' },
          ].map((stat, index) => (
            <Card key={index} className="p-4 sm:p-6">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">{stat.label}</p>
              <p className="text-xl sm:text-3xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Search */}
        <Card className="p-3 sm:p-4 mb-4 sm:mb-6">
          <div className="flex gap-2 sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline" className="hidden sm:flex">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </Card>

        {/* Candidates Grid */}
        {filteredCandidates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {filteredCandidates.map((candidate, index) => (
              <motion.div
                key={candidate.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4 sm:p-6 hover:shadow-lg transition-all cursor-pointer group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <Avatar className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0">
                        <AvatarImage src={candidate.avatar} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                          {getInitials(candidate.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate text-sm sm:text-base">{candidate.name}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate">
                          {candidate.title}
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity flex-shrink-0">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewProfile(candidate)}>
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>Send Email</DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => setRemoveConfirm({ candidateId: candidate.id, name: candidate.name })}
                        >
                          <UserMinus className="w-4 h-4 mr-2" />
                          Remove from List
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                      <Briefcase className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="truncate">{candidate.company}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="truncate">{candidate.location}</span>
                    </div>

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

                    <div className="flex items-center justify-between pt-3 border-t">
                      <Badge variant="secondary" className={getStageColor(candidate.pipelineStage || PipelineStage.SOURCED)}>
                        {PIPELINE_STAGE_LABELS[candidate.pipelineStage || PipelineStage.SOURCED]}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <div className="w-12 sm:w-16 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{ width: `${candidate.matchScore}%` }}
                          />
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{candidate.matchScore}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-xs sm:text-sm"
                      onClick={() => handleViewProfile(candidate)}
                    >
                      View Profile
                    </Button>
                    <Button size="sm" className="flex-1 text-xs sm:text-sm">
                      <Mail className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-2" />
                      <span className="hidden sm:inline">Contact</span>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-8 sm:p-12 text-center">
            <Users className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground mx-auto mb-4" />
            {searchQuery ? (
              <>
                <p className="text-base sm:text-lg font-medium mb-2">No candidates found</p>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Try adjusting your search
                </p>
              </>
            ) : (
              <>
                <p className="text-base sm:text-lg font-medium mb-2">No candidates in this list</p>
                <p className="text-xs sm:text-sm text-muted-foreground mb-6">
                  Search for candidates and add them to this list
                </p>
                <Button onClick={() => router.push('/search')}>
                  <Search className="w-4 h-4 mr-2" />
                  Search Candidates
                </Button>
              </>
            )}
          </Card>
        )}
      </div>

      {/* Remove Confirmation Dialog */}
      <AlertDialog open={!!removeConfirm} onOpenChange={() => setRemoveConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove from List?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to remove {removeConfirm?.name} from this list?
              The candidate&apos;s data will still be saved.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-red-600 hover:bg-red-700"
              onClick={handleRemoveCandidate}
            >
              Remove
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </AppLayout>
  );
}
