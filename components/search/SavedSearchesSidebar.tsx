'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Bookmark,
  Clock,
  Pin,
  Trash2,
  Play,
  MoreVertical,
  Search,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useSavedSearchesStore, SavedSearch } from '@/lib/stores/useSavedSearchesStore';
import { formatDistanceToNow } from 'date-fns';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

interface SavedSearchesSidebarProps {
  onRunSearch?: (search: SavedSearch) => void;
}

export function SavedSearchesSidebar({ onRunSearch }: SavedSearchesSidebarProps) {
  const router = useRouter();
  const {
    savedSearches,
    recentSearches,
    deleteSavedSearch,
    togglePinSearch,
    runSavedSearch,
    clearRecentSearches,
  } = useSavedSearchesStore();

  const pinnedSearches = savedSearches.filter((s) => s.isPinned);
  const unpinnedSearches = savedSearches.filter((s) => !s.isPinned);

  const handleRunSearch = (search: SavedSearch) => {
    runSavedSearch(search.id);
    if (onRunSearch) {
      onRunSearch(search);
    } else {
      // Build URL with query and filters
      const params = new URLSearchParams();
      params.set('q', search.query);
      if (search.filters.location) params.set('location', search.filters.location);
      if (search.filters.skills?.length) params.set('skills', search.filters.skills.join(','));
      router.push(`/search?${params.toString()}`);
    }
  };

  const handleDeleteSearch = (id: string, name: string) => {
    deleteSavedSearch(id);
    toast.success(`Deleted "${name}"`);
  };

  const handleRecentSearch = (query: string) => {
    router.push(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-6">
      {/* Saved Searches Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Bookmark className="w-4 h-4" />
            Saved Searches
          </h3>
          <Badge variant="secondary" className="text-xs">
            {savedSearches.length}
          </Badge>
        </div>

        {savedSearches.length === 0 ? (
          <Card className="p-4 text-center">
            <p className="text-sm text-muted-foreground">No saved searches yet</p>
            <p className="text-xs text-muted-foreground mt-1">
              Save a search to quickly run it again
            </p>
          </Card>
        ) : (
          <div className="space-y-2">
            {/* Pinned Searches */}
            {pinnedSearches.length > 0 && (
              <div className="space-y-2">
                {pinnedSearches.map((search) => (
                  <SavedSearchCard
                    key={search.id}
                    search={search}
                    onRun={() => handleRunSearch(search)}
                    onDelete={() => handleDeleteSearch(search.id, search.name)}
                    onTogglePin={() => togglePinSearch(search.id)}
                  />
                ))}
              </div>
            )}

            {/* Unpinned Searches */}
            {unpinnedSearches.length > 0 && (
              <div className="space-y-2">
                {pinnedSearches.length > 0 && (
                  <div className="border-t border-border pt-2 mt-2" />
                )}
                {unpinnedSearches.map((search) => (
                  <SavedSearchCard
                    key={search.id}
                    search={search}
                    onRun={() => handleRunSearch(search)}
                    onDelete={() => handleDeleteSearch(search.id, search.name)}
                    onTogglePin={() => togglePinSearch(search.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Recent Searches Section */}
      {recentSearches.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Recent Searches
            </h3>
            <Button
              variant="ghost"
              size="sm"
              className="text-xs h-6 px-2"
              onClick={() => {
                clearRecentSearches();
                toast.success('Cleared recent searches');
              }}
            >
              Clear
            </Button>
          </div>

          <div className="space-y-1">
            {recentSearches.map((query, index) => (
              <motion.button
                key={`${query}-${index}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleRecentSearch(query)}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted/50 transition-colors group flex items-center gap-2"
              >
                <Search className="w-3 h-3 text-muted-foreground" />
                <span className="text-sm truncate flex-1">{query}</span>
                <Play className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface SavedSearchCardProps {
  search: SavedSearch;
  onRun: () => void;
  onDelete: () => void;
  onTogglePin: () => void;
}

function SavedSearchCard({ search, onRun, onDelete, onTogglePin }: SavedSearchCardProps) {
  const filterCount = Object.values(search.filters).filter(
    (v) => v !== undefined && (Array.isArray(v) ? v.length > 0 : true)
  ).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group"
    >
      <Card className="p-3 hover:shadow-md transition-all cursor-pointer" onClick={onRun}>
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {search.isPinned && <Pin className="w-3 h-3 text-primary" />}
              <h4 className="font-medium text-sm truncate">{search.name}</h4>
            </div>
            <p className="text-xs text-muted-foreground truncate">{search.query}</p>
            <div className="flex items-center gap-2 mt-2">
              {filterCount > 0 && (
                <Badge variant="outline" className="text-xs">
                  {filterCount} filter{filterCount > 1 ? 's' : ''}
                </Badge>
              )}
              {search.resultsCount !== undefined && (
                <span className="text-xs text-muted-foreground">
                  {search.resultsCount} results
                </span>
              )}
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onRun(); }}>
                <Play className="w-4 h-4 mr-2" />
                Run Search
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onTogglePin(); }}>
                <Pin className="w-4 h-4 mr-2" />
                {search.isPinned ? 'Unpin' : 'Pin'}
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-red-600"
                onClick={(e) => { e.stopPropagation(); onDelete(); }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {search.lastRunAt && (
          <p className="text-xs text-muted-foreground mt-2">
            Last run {formatDistanceToNow(new Date(search.lastRunAt), { addSuffix: true })}
          </p>
        )}
      </Card>
    </motion.div>
  );
}
