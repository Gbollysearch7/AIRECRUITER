'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Search, UserPlus, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { usePipelineStore } from '@/lib/stores/usePipelineStore';
import { useListsStore } from '@/lib/stores/useListsStore';
import { PipelineStage, PIPELINE_STAGE_LABELS } from '@/lib/types/outreach';
import { Candidate } from '@/lib/types/candidate';
import { toast } from 'sonner';

interface AddToPipelineModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddToPipelineModal({ isOpen, onClose }: AddToPipelineModalProps) {
  const { addCandidates, isInPipeline } = usePipelineStore();
  const { lists, getCandidatesInList } = useListsStore();
  const [selectedListId, setSelectedListId] = useState<string>('');
  const [selectedStage, setSelectedStage] = useState<PipelineStage>(PipelineStage.SOURCED);
  const [selectedCandidateIds, setSelectedCandidateIds] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const candidatesInList = selectedListId ? getCandidatesInList(selectedListId) : [];

  const filteredCandidates = candidatesInList.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleCandidate = (candidateId: string) => {
    setSelectedCandidateIds((prev) => {
      const next = new Set(prev);
      if (next.has(candidateId)) {
        next.delete(candidateId);
      } else {
        next.add(candidateId);
      }
      return next;
    });
  };

  const handleSelectAll = () => {
    const eligibleCandidates = filteredCandidates.filter((c) => !isInPipeline(c.id));
    if (selectedCandidateIds.size === eligibleCandidates.length) {
      setSelectedCandidateIds(new Set());
    } else {
      setSelectedCandidateIds(new Set(eligibleCandidates.map((c) => c.id)));
    }
  };

  const handleSubmit = async () => {
    if (selectedCandidateIds.size === 0) {
      toast.error('Please select at least one candidate');
      return;
    }

    setIsSubmitting(true);

    try {
      const candidatesToAdd = candidatesInList.filter((c) =>
        selectedCandidateIds.has(c.id)
      );

      addCandidates(candidatesToAdd, selectedStage);
      toast.success(`Added ${candidatesToAdd.length} candidate(s) to pipeline`);
      handleClose();
    } catch (error) {
      toast.error('Failed to add candidates to pipeline');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSelectedListId('');
    setSelectedStage(PipelineStage.SOURCED);
    setSelectedCandidateIds(new Set());
    setSearchQuery('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-2xl mx-4 bg-background border-2 border-border rounded-xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Add to Pipeline</h2>
                  <p className="text-sm text-muted-foreground">Select candidates from your lists</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={handleClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Select List</Label>
                  <Select value={selectedListId} onValueChange={setSelectedListId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a list..." />
                    </SelectTrigger>
                    <SelectContent>
                      {lists.length === 0 ? (
                        <SelectItem value="none" disabled>
                          No lists available
                        </SelectItem>
                      ) : (
                        lists.map((list) => (
                          <SelectItem key={list.id} value={list.id}>
                            {list.name} ({list.candidateIds.length})
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Initial Stage</Label>
                  <Select
                    value={selectedStage}
                    onValueChange={(v) => setSelectedStage(v as PipelineStage)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(PIPELINE_STAGE_LABELS).map(([value, label]) => (
                        <SelectItem key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {selectedListId && (
                <>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search candidates in list..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>

                  {filteredCandidates.length > 0 && (
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-muted-foreground">
                        {selectedCandidateIds.size} of {filteredCandidates.filter((c) => !isInPipeline(c.id)).length} selected
                      </p>
                      <Button variant="ghost" size="sm" onClick={handleSelectAll}>
                        {selectedCandidateIds.size === filteredCandidates.filter((c) => !isInPipeline(c.id)).length
                          ? 'Deselect All'
                          : 'Select All'}
                      </Button>
                    </div>
                  )}

                  <div className="border rounded-lg max-h-60 overflow-y-auto">
                    {filteredCandidates.length === 0 ? (
                      <div className="p-4 text-center text-muted-foreground">
                        No candidates found in this list
                      </div>
                    ) : (
                      filteredCandidates.map((candidate) => {
                        const alreadyInPipeline = isInPipeline(candidate.id);
                        const isSelected = selectedCandidateIds.has(candidate.id);

                        return (
                          <div
                            key={candidate.id}
                            className={`flex items-center gap-3 p-3 border-b last:border-b-0 cursor-pointer hover:bg-muted/50 transition-colors ${
                              alreadyInPipeline ? 'opacity-50 cursor-not-allowed' : ''
                            } ${isSelected ? 'bg-primary/10' : ''}`}
                            onClick={() => !alreadyInPipeline && handleToggleCandidate(candidate.id)}
                          >
                            <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                              isSelected ? 'bg-primary border-primary' : 'border-border'
                            }`}>
                              {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                            </div>
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                              {candidate.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{candidate.name}</p>
                              <p className="text-xs text-muted-foreground truncate">
                                {candidate.title} at {candidate.company}
                              </p>
                            </div>
                            {alreadyInPipeline && (
                              <span className="text-xs text-muted-foreground">Already in pipeline</span>
                            )}
                          </div>
                        );
                      })
                    )}
                  </div>
                </>
              )}

              {!selectedListId && lists.length === 0 && (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-muted-foreground mb-2">No candidate lists yet</p>
                  <p className="text-sm text-muted-foreground">
                    Save candidates to lists first, then add them to the pipeline
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex gap-2 p-4 border-t border-border">
              <Button variant="outline" className="flex-1" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                className="flex-1 bg-primary text-white hover:bg-primary/90"
                onClick={handleSubmit}
                disabled={isSubmitting || selectedCandidateIds.size === 0}
              >
                {isSubmitting ? (
                  'Adding...'
                ) : (
                  <>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add {selectedCandidateIds.size > 0 ? `${selectedCandidateIds.size} ` : ''}to Pipeline
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
