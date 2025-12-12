'use client';

import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  Check,
  Loader2,
  UserPlus,
  List,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Candidate } from '@/lib/types/candidate';
import { EmailSequence } from '@/lib/types/outreach';
import { useSequencesStore } from '@/lib/stores/useSequencesStore';
import { useListsStore } from '@/lib/stores/useListsStore';
import { mockCandidates } from '@/lib/data/mockData';

interface EnrollCandidatesModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sequence: EmailSequence;
  onEnrollComplete?: (enrolledIds: string[]) => void;
}

export function EnrollCandidatesModal({
  open,
  onOpenChange,
  sequence,
  onEnrollComplete,
}: EnrollCandidatesModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCandidates, setSelectedCandidates] = useState<Set<string>>(new Set());
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollComplete, setEnrollComplete] = useState(false);

  const { enrollCandidates, getEnrollmentsBySequence } = useSequencesStore();
  const { lists, getCandidatesInList } = useListsStore();

  // Get existing enrollments to exclude already enrolled candidates
  const existingEnrollments = getEnrollmentsBySequence(sequence.id);
  const enrolledCandidateIds = new Set(existingEnrollments.map((e) => e.candidateId));

  // Filter candidates based on search
  const availableCandidates = useMemo(() => {
    return mockCandidates.filter((candidate) => {
      // Exclude already enrolled
      if (enrolledCandidateIds.has(candidate.id)) return false;

      // Apply search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          candidate.name.toLowerCase().includes(query) ||
          candidate.title.toLowerCase().includes(query) ||
          candidate.company.toLowerCase().includes(query) ||
          candidate.email?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery, enrolledCandidateIds]);

  const toggleCandidate = (candidateId: string) => {
    const newSelected = new Set(selectedCandidates);
    if (newSelected.has(candidateId)) {
      newSelected.delete(candidateId);
    } else {
      newSelected.add(candidateId);
    }
    setSelectedCandidates(newSelected);
  };

  const selectAll = () => {
    const allIds = new Set(availableCandidates.map((c) => c.id));
    setSelectedCandidates(allIds);
  };

  const clearSelection = () => {
    setSelectedCandidates(new Set());
  };

  const selectFromList = (listId: string) => {
    const candidatesInList = getCandidatesInList(listId);
    const newSelected = new Set(selectedCandidates);
    candidatesInList.forEach((c) => {
      if (!enrolledCandidateIds.has(c.id)) {
        newSelected.add(c.id);
      }
    });
    setSelectedCandidates(newSelected);
  };

  const handleEnroll = async () => {
    if (selectedCandidates.size === 0) return;

    setIsEnrolling(true);
    setEnrollComplete(false);

    try {
      // Simulate slight delay for UX
      await new Promise((resolve) => setTimeout(resolve, 500));

      const candidateIds = Array.from(selectedCandidates);
      const enrolledIds = enrollCandidates(sequence.id, candidateIds);

      setEnrollComplete(true);
      onEnrollComplete?.(enrolledIds);

      // Auto close after success
      setTimeout(() => {
        onOpenChange(false);
        setSelectedCandidates(new Set());
        setEnrollComplete(false);
      }, 1500);
    } finally {
      setIsEnrolling(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-primary" />
            Enroll Candidates
          </DialogTitle>
          <DialogDescription>
            Select candidates to enroll in &quot;{sequence.name}&quot;
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="candidates" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="candidates">
              <Users className="w-4 h-4 mr-2" />
              All Candidates
            </TabsTrigger>
            <TabsTrigger value="lists">
              <List className="w-4 h-4 mr-2" />
              From Lists
            </TabsTrigger>
          </TabsList>

          <TabsContent value="candidates" className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, title, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Selection controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={selectAll}>
                  Select All
                </Button>
                <Button variant="outline" size="sm" onClick={clearSelection}>
                  Clear
                </Button>
              </div>
              <Badge variant="secondary">
                {selectedCandidates.size} selected
              </Badge>
            </div>

            {/* Candidates list */}
            <ScrollArea className="h-[300px] border rounded-lg">
              <div className="p-2 space-y-1">
                {availableCandidates.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No candidates available</p>
                    <p className="text-xs mt-1">All candidates may already be enrolled</p>
                  </div>
                ) : (
                  availableCandidates.map((candidate) => (
                    <CandidateRow
                      key={candidate.id}
                      candidate={candidate}
                      selected={selectedCandidates.has(candidate.id)}
                      onToggle={() => toggleCandidate(candidate.id)}
                      getInitials={getInitials}
                    />
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="lists" className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Select a list to add all its candidates to the selection.
            </p>

            <ScrollArea className="h-[300px] border rounded-lg">
              <div className="p-2 space-y-2">
                {lists.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <List className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No lists created yet</p>
                    <p className="text-xs mt-1">Create lists in the Candidates section</p>
                  </div>
                ) : (
                  lists.map((list) => (
                    <div
                      key={list.id}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                    >
                      <div>
                        <p className="font-medium">{list.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {list.candidateIds.length} candidates
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => selectFromList(list.id)}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Add to Selection
                      </Button>
                    </div>
                  ))
                )}
              </div>
            </ScrollArea>

            {selectedCandidates.size > 0 && (
              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                <span className="text-sm font-medium">
                  {selectedCandidates.size} candidates selected
                </span>
                <Button variant="outline" size="sm" onClick={clearSelection}>
                  Clear Selection
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isEnrolling}
          >
            Cancel
          </Button>
          <Button
            onClick={handleEnroll}
            disabled={isEnrolling || selectedCandidates.size === 0}
            className="min-w-[160px]"
          >
            {isEnrolling ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Enrolling...
              </>
            ) : enrollComplete ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Enrolled!
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 mr-2" />
                Enroll {selectedCandidates.size} Candidate{selectedCandidates.size !== 1 ? 's' : ''}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Candidate row component
interface CandidateRowProps {
  candidate: Candidate;
  selected: boolean;
  onToggle: () => void;
  getInitials: (name: string) => string;
}

function CandidateRow({ candidate, selected, onToggle, getInitials }: CandidateRowProps) {
  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
        selected ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent/50'
      }`}
      onClick={onToggle}
    >
      <Checkbox checked={selected} onChange={() => {}} className="pointer-events-none" />
      <Avatar className="w-8 h-8">
        <AvatarImage src={candidate.avatar} />
        <AvatarFallback className="text-xs">{getInitials(candidate.name)}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{candidate.name}</p>
        <p className="text-xs text-muted-foreground truncate">
          {candidate.title} at {candidate.company}
        </p>
      </div>
      {candidate.matchScore && (
        <Badge variant="secondary" className="text-xs">
          {candidate.matchScore}%
        </Badge>
      )}
    </div>
  );
}
