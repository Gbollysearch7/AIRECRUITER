'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bookmark, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useSavedSearchesStore } from '@/lib/stores/useSavedSearchesStore';
import { toast } from 'sonner';

interface SaveSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  query: string;
  filters?: {
    location?: string;
    skills?: string[];
    companies?: string[];
    experienceMin?: number;
    experienceMax?: number;
  };
  resultsCount?: number;
}

export function SaveSearchModal({
  isOpen,
  onClose,
  query,
  filters = {},
  resultsCount,
}: SaveSearchModalProps) {
  const [searchName, setSearchName] = useState(query || 'My Search');
  const { addSavedSearch } = useSavedSearchesStore();

  const handleSave = () => {
    if (!searchName.trim()) {
      toast.error('Please enter a name for this search');
      return;
    }

    addSavedSearch({
      name: searchName.trim(),
      query,
      filters,
      resultsCount,
    });

    toast.success('Search saved successfully!');
    onClose();
  };

  const activeFilters = Object.entries(filters).filter(
    ([_, value]) => value !== undefined && (Array.isArray(value) ? value.length > 0 : true)
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-md mx-4 bg-background border-2 border-border rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Bookmark className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-bold">Save Search</h2>
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-4">
              {/* Search Name */}
              <div className="space-y-2">
                <Label htmlFor="searchName">Search Name</Label>
                <Input
                  id="searchName"
                  placeholder="e.g., Senior React Developers NYC"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  autoFocus
                />
              </div>

              {/* Query Preview */}
              <div className="space-y-2">
                <Label>Search Query</Label>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm font-medium">{query || 'No query'}</p>
                </div>
              </div>

              {/* Active Filters */}
              {activeFilters.length > 0 && (
                <div className="space-y-2">
                  <Label>Filters Applied</Label>
                  <div className="flex flex-wrap gap-2">
                    {activeFilters.map(([key, value]) => (
                      <Badge key={key} variant="secondary">
                        {key}: {Array.isArray(value) ? value.join(', ') : String(value)}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Results Count */}
              {resultsCount !== undefined && (
                <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                  <p className="text-sm text-green-700 dark:text-green-300">
                    This search found <strong>{resultsCount}</strong> candidates
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-2 p-4 border-t border-border bg-muted/30">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="w-4 h-4 mr-2" />
                Save Search
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
