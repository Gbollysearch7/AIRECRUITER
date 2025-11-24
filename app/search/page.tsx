'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  Grid3x3,
  List,
  Sparkles,
  Download,
  BookmarkPlus,
  CheckSquare,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { CandidateCard } from '@/components/candidates/CandidateCard';
import { CandidateCardSkeleton } from '@/components/candidates/CandidateCardSkeleton';
import { BulkActionBar } from '@/components/search/BulkActionBar';
import { AdvancedFilters, SearchFilters } from '@/components/search/AdvancedFilters';
import { AppLayout } from '@/components/layout/AppLayout';
import { useSearchStore } from '@/lib/stores/useSearchStore';
import { exaApi } from '@/lib/api/exa';
import { Candidate } from '@/lib/types/candidate';
import { mockCandidates } from '@/lib/data/mockData';
import { PipelineStage } from '@/lib/types/outreach';
import { useToast } from '@/hooks/use-toast';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';
  const { toast } = useToast();

  const {
    candidates,
    setCandidates,
    isSearching,
    setIsSearching,
    searchProgress,
    setSearchProgress,
    viewMode,
    setViewMode,
    setQuery,
  } = useSearchStore();

  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedCandidates, setSelectedCandidates] = useState<Set<string>>(new Set());
  const [selectionMode, setSelectionMode] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({});

  useEffect(() => {
    if (query) {
      setQuery(query);
      setSearchQuery(query);
      performSearch(query);
    }
  }, [query]);

  const performSearch = async (searchQuery: string) => {
    setIsSearching(true);
    setSearchProgress({ completion: 0, found: 0, message: 'Starting search with Exa AI...' });

    try {
      // Simulate progress updates
      setSearchProgress({ completion: 25, found: 0, message: 'Querying Exa API...' });

      const searchFilters: SearchFilters = {
        query: searchQuery,
        ...filters
      };

      const results = await exaApi.searchCandidates(searchFilters);

      setSearchProgress({ completion: 75, found: results.length, message: 'Processing results...' });

      setCandidates(results);
      setSearchProgress({ completion: 100, found: results.length, message: 'Search complete!' });

      toast({
        title: 'Search complete!',
        description: `Found ${results.length} candidates matching your criteria`,
      });
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: 'Search failed',
        description: error instanceof Error ? error.message : 'Using mock data for demonstration',
        variant: 'destructive',
      });
      // Set mock data for demonstration
      setMockCandidates();
      setSearchProgress(null);
    } finally {
      setIsSearching(false);
      // Clear progress after a delay
      setTimeout(() => setSearchProgress(null), 3000);
    }
  };

  const setMockCandidates = () => {
    // Use enriched mock data with pipeline stages and outreach info
    setCandidates(mockCandidates);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleCandidateClick = (candidate: Candidate) => {
    if (!selectionMode) {
      router.push(`/candidates/${candidate.id}`);
    }
  };

  const toggleSelection = (candidateId: string) => {
    const newSelected = new Set(selectedCandidates);
    if (newSelected.has(candidateId)) {
      newSelected.delete(candidateId);
    } else {
      newSelected.add(candidateId);
    }
    setSelectedCandidates(newSelected);
  };

  const toggleSelectionMode = () => {
    setSelectionMode(!selectionMode);
    if (selectionMode) {
      setSelectedCandidates(new Set());
    }
  };

  const handleBulkAction = (action: string, data?: any) => {
    toast({
      title: 'Action completed',
      description: `${action} applied to ${selectedCandidates.size} candidate(s)`,
    });
    setSelectedCandidates(new Set());
    setSelectionMode(false);
  };

  return (
    <AppLayout>
      {/* Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedCandidates.size}
        onClearSelection={() => setSelectedCandidates(new Set())}
        onAddToList={() => handleBulkAction('Add to list')}
        onAddToSequence={() => handleBulkAction('Add to sequence')}
        onSendEmail={() => handleBulkAction('Send email')}
        onChangeStage={(stage) => handleBulkAction('Change stage', stage)}
        onExport={() => handleBulkAction('Export')}
        onDelete={() => handleBulkAction('Delete')}
      />
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Search Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Search Candidates</h1>

          {/* Search Bar */}
          <div className="max-w-4xl mb-3 sm:mb-4">
            <div className="relative glass-morphism rounded-xl p-1">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-muted-foreground ml-3" />
                <Input
                  type="text"
                  placeholder="Search candidates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm sm:text-base"
                />
                <Button
                  onClick={handleSearch}
                  size="sm"
                  className="bg-primary text-white hover:bg-primary/90"
                >
                  <Sparkles className="w-3 h-3 sm:mr-1" />
                  <span className="hidden sm:inline">Search</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Button
              variant={selectionMode ? "default" : "outline"}
              size="sm"
              onClick={toggleSelectionMode}
              className={`flex-shrink-0 text-xs sm:text-sm ${selectionMode ? "bg-primary text-white" : ""}`}
            >
              <CheckSquare className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">{selectionMode ? 'Cancel Selection' : 'Select'}</span>
            </Button>
            <Button variant="outline" size="sm" className="flex-shrink-0 text-xs sm:text-sm">
              <Download className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button variant="outline" size="sm" className="flex-shrink-0 text-xs sm:text-sm">
              <BookmarkPlus className="w-4 h-4 sm:mr-2" />
              <span className="hidden sm:inline">Save Search</span>
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
          {/* Filters Sidebar - Hidden on mobile */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden lg:block w-80 flex-shrink-0"
          >
            <div className="glass-morphism sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <AdvancedFilters
                filters={filters}
                onFiltersChange={setFilters}
                onApply={() => {
                  toast({
                    title: 'Filters applied',
                    description: 'Search results will be updated',
                  });
                  performSearch(searchQuery);
                }}
                onReset={() => {
                  setFilters({});
                  toast({
                    title: 'Filters reset',
                    description: 'All filters have been cleared',
                  });
                }}
              />
            </div>
          </motion.div>

          {/* Results */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  {candidates.length > 0 ? (
                    <>
                      Found <span className="text-primary">{candidates.length}</span>{' '}
                      candidates
                    </>
                  ) : (
                    'Searching...'
                  )}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  for &quot;{query}&quot;
                </p>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-primary text-white hover:bg-primary/90' : ''}
                >
                  <Grid3x3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? 'bg-primary text-white hover:bg-primary/90' : ''}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Loading State with Progress */}
            {isSearching && (
              <div className="space-y-6">
                {/* Progress Indicator */}
                {searchProgress && (
                  <Card className="p-6 glass-morphism">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-primary animate-pulse" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{searchProgress.message}</h3>
                        <p className="text-sm text-muted-foreground">
                          Found {searchProgress.found} candidates so far...
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-primary">
                          {Math.round(searchProgress.completion)}%
                        </p>
                      </div>
                    </div>
                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all duration-500 ease-out"
                        style={{ width: `${searchProgress.completion}%` }}
                      />
                    </div>
                  </Card>
                )}

                {/* Skeleton Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <CandidateCardSkeleton key={i} />
                  ))}
                </div>
              </div>
            )}

            {/* Results Grid */}
            {!isSearching && candidates.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                    : 'space-y-4'
                }
              >
                {candidates.map((candidate, index) => (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CandidateCard
                      candidate={candidate}
                      onClick={() => handleCandidateClick(candidate)}
                      selectable={selectionMode}
                      selected={selectedCandidates.has(candidate.id)}
                      onSelect={() => toggleSelection(candidate.id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Empty State */}
            {!isSearching && candidates.length === 0 && (
              <Card className="p-12 text-center glass-morphism">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No candidates found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filters
                </p>
                <Button onClick={() => router.push('/')} className="bg-primary text-white hover:bg-primary/90">
                  Back to Home
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
