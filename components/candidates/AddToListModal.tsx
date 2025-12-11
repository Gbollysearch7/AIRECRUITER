'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Check,
  FolderPlus,
  Users,
  Tag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useListsStore } from '@/lib/stores/useListsStore';
import { Candidate } from '@/lib/types/candidate';
import { toast } from 'sonner';

interface AddToListModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: Candidate;
}

const LIST_COLORS = [
  { name: 'blue', class: 'bg-blue-500' },
  { name: 'purple', class: 'bg-purple-500' },
  { name: 'green', class: 'bg-green-500' },
  { name: 'orange', class: 'bg-orange-500' },
  { name: 'pink', class: 'bg-pink-500' },
  { name: 'cyan', class: 'bg-cyan-500' },
];

export function AddToListModal({ isOpen, onClose, candidate }: AddToListModalProps) {
  const { lists, createList, addCandidateToList, isInList } = useListsStore();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newListName, setNewListName] = useState('');
  const [newListDescription, setNewListDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');

  const handleAddToList = (listId: string) => {
    if (isInList(listId, candidate.id)) {
      toast.info(`${candidate.name} is already in this list`);
      return;
    }
    addCandidateToList(listId, candidate);
    toast.success(`Added ${candidate.name} to list`);
  };

  const handleCreateList = () => {
    if (!newListName.trim()) {
      toast.error('Please enter a list name');
      return;
    }

    const listId = createList({
      name: newListName.trim(),
      description: newListDescription.trim() || undefined,
      candidateIds: [],
      createdBy: 'current-user',
      isShared: false,
      tags: [],
      color: selectedColor,
    });

    // Add the candidate to the newly created list
    addCandidateToList(listId, candidate);
    toast.success(`Created "${newListName}" and added ${candidate.name}`);

    // Reset form
    setNewListName('');
    setNewListDescription('');
    setSelectedColor('blue');
    setShowCreateForm(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative z-10 w-full max-w-md mx-4 bg-background border-2 border-border rounded-xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <FolderPlus className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold">Add to List</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Candidate Preview */}
          <div className="p-4 bg-muted/50 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-primary-foreground font-bold">
                {candidate.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="font-semibold">{candidate.name}</p>
                <p className="text-sm text-muted-foreground">
                  {candidate.title} at {candidate.company}
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 max-h-[400px] overflow-y-auto">
            {!showCreateForm ? (
              <>
                {/* Existing Lists */}
                {lists.length > 0 ? (
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-muted-foreground">
                      Your Lists
                    </Label>
                    {lists.map((list) => {
                      const alreadyInList = isInList(list.id, candidate.id);
                      return (
                        <button
                          key={list.id}
                          onClick={() => handleAddToList(list.id)}
                          disabled={alreadyInList}
                          className={`w-full flex items-center gap-3 p-3 rounded-lg border-2 transition-all ${
                            alreadyInList
                              ? 'border-green-500/50 bg-green-500/10 cursor-default'
                              : 'border-border hover:border-primary hover:bg-muted'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                              list.color === 'purple'
                                ? 'bg-purple-500'
                                : list.color === 'green'
                                ? 'bg-green-500'
                                : list.color === 'orange'
                                ? 'bg-orange-500'
                                : list.color === 'pink'
                                ? 'bg-pink-500'
                                : list.color === 'cyan'
                                ? 'bg-cyan-500'
                                : 'bg-blue-500'
                            }`}
                          >
                            <Users className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex-1 text-left">
                            <p className="font-medium">{list.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {list.candidateIds.length} candidate
                              {list.candidateIds.length !== 1 ? 's' : ''}
                            </p>
                          </div>
                          {alreadyInList && (
                            <Check className="h-5 w-5 text-green-500" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Users className="h-12 w-12 mx-auto text-muted-foreground/50 mb-2" />
                    <p className="text-muted-foreground">No lists yet</p>
                    <p className="text-sm text-muted-foreground">
                      Create your first list to organize candidates
                    </p>
                  </div>
                )}

                {/* Create New List Button */}
                <Button
                  variant="outline"
                  className="w-full mt-4 border-dashed border-2"
                  onClick={() => setShowCreateForm(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create New List
                </Button>
              </>
            ) : (
              /* Create List Form */
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="listName">List Name *</Label>
                  <Input
                    id="listName"
                    placeholder="e.g., Senior React Developers"
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="listDescription">Description (optional)</Label>
                  <Textarea
                    id="listDescription"
                    placeholder="Add notes about this list..."
                    value={newListDescription}
                    onChange={(e) => setNewListDescription(e.target.value)}
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Color</Label>
                  <div className="flex gap-2">
                    {LIST_COLORS.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={`w-8 h-8 rounded-lg ${color.class} transition-all ${
                          selectedColor === color.name
                            ? 'ring-2 ring-offset-2 ring-primary'
                            : 'hover:scale-110'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowCreateForm(false);
                      setNewListName('');
                      setNewListDescription('');
                    }}
                  >
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleCreateList}>
                    <Plus className="h-4 w-4 mr-2" />
                    Create & Add
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
