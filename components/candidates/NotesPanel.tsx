'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Pin,
  Edit,
  Trash2,
  MoreVertical,
  MessageSquare,
  Save,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CandidateNote } from '@/lib/types/outreach';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface NotesPanelProps {
  notes: CandidateNote[];
  onAddNote?: (content: string) => void;
  onUpdateNote?: (id: string, content: string) => void;
  onDeleteNote?: (id: string) => void;
  onPinNote?: (id: string, pinned: boolean) => void;
}

export function NotesPanel({
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
  onPinNote,
}: NotesPanelProps) {
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');

  const sortedNotes = [...notes].sort((a, b) => {
    // Pinned notes first
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    // Then by date
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleAddNote = () => {
    if (!newNoteContent.trim()) {
      toast({
        title: 'Note is empty',
        description: 'Please enter some content for the note',
        variant: 'destructive',
      });
      return;
    }

    if (onAddNote) {
      onAddNote(newNoteContent);
    }

    toast({
      title: 'Note added',
      description: 'Your note has been saved',
    });

    setNewNoteContent('');
    setIsAdding(false);
  };

  const handleUpdateNote = (id: string) => {
    if (!editingContent.trim()) {
      toast({
        title: 'Note is empty',
        description: 'Please enter some content for the note',
        variant: 'destructive',
      });
      return;
    }

    if (onUpdateNote) {
      onUpdateNote(id, editingContent);
    }

    toast({
      title: 'Note updated',
      description: 'Your changes have been saved',
    });

    setEditingNoteId(null);
    setEditingContent('');
  };

  const handleDeleteNote = (id: string) => {
    if (onDeleteNote) {
      onDeleteNote(id);
    }

    toast({
      title: 'Note deleted',
      description: 'The note has been removed',
    });
  };

  const handlePinNote = (id: string, pinned: boolean) => {
    if (onPinNote) {
      onPinNote(id, !pinned);
    }

    toast({
      title: pinned ? 'Note unpinned' : 'Note pinned',
      description: pinned
        ? 'The note has been unpinned'
        : 'The note has been pinned to the top',
    });
  };

  const startEditing = (note: CandidateNote) => {
    setEditingNoteId(note.id);
    setEditingContent(note.content);
  };

  const cancelEditing = () => {
    setEditingNoteId(null);
    setEditingContent('');
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Notes</h3>
          <p className="text-sm text-muted-foreground">{notes.length} total notes</p>
        </div>
        {!isAdding && (
          <Button size="sm" onClick={() => setIsAdding(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Note
          </Button>
        )}
      </div>

      {/* Add Note Form */}
      {isAdding && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4">
            <Textarea
              placeholder="Write a note..."
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              rows={4}
              className="mb-3"
              autoFocus
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsAdding(false);
                  setNewNoteContent('');
                }}
              >
                <X className="w-4 h-4 mr-2" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleAddNote}>
                <Save className="w-4 h-4 mr-2" />
                Save Note
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Notes List */}
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {sortedNotes.map((note, idx) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className={`p-4 ${note.isPinned ? 'border-primary' : ''}`}>
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {note.isPinned && (
                    <Badge variant="secondary" className="text-xs">
                      <Pin className="w-3 h-3 mr-1" />
                      Pinned
                    </Badge>
                  )}
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handlePinNote(note.id, note.isPinned)}>
                      <Pin className="w-4 h-4 mr-2" />
                      {note.isPinned ? 'Unpin' : 'Pin'}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => startEditing(note)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => handleDeleteNote(note.id)}
                      className="text-red-600"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Content */}
              {editingNoteId === note.id ? (
                <div>
                  <Textarea
                    value={editingContent}
                    onChange={(e) => setEditingContent(e.target.value)}
                    rows={4}
                    className="mb-3"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <Button variant="outline" size="sm" onClick={cancelEditing}>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </Button>
                    <Button size="sm" onClick={() => handleUpdateNote(note.id)}>
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm whitespace-pre-wrap mb-3">{note.content}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      {note.createdBy && <span>{note.createdBy}</span>}
                      <span>•</span>
                      <span>{format(new Date(note.createdAt), 'MMM d, yyyy h:mm a')}</span>
                    </div>
                    {note.updatedAt && note.updatedAt !== note.createdAt && (
                      <span className="text-xs italic">
                        Edited {format(new Date(note.updatedAt), 'MMM d')}
                      </span>
                    )}
                  </div>
                </>
              )}
            </Card>
          </motion.div>
        ))}

        {/* Empty State */}
        {notes.length === 0 && !isAdding && (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No notes yet</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Add notes to keep track of important information about this candidate
            </p>
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Note
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
