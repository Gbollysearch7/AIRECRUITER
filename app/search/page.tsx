'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Grid3x3,
  List,
  Sparkles,
  Download,
  BookmarkPlus,
  CheckSquare,
  Users,
  Search,
  Table2,
  Zap,
  CreditCard,
  Info,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CandidateCard } from '@/components/candidates/CandidateCard';
import { CandidateTableView } from '@/components/candidates/CandidateTableView';
import { BooleanSearchInput } from '@/components/search/BooleanSearchInput';
import { CandidateCardSkeleton } from '@/components/candidates/CandidateCardSkeleton';
import { BulkActionBar } from '@/components/search/BulkActionBar';
import { AddToListModal } from '@/components/candidates/AddToListModal';
import { SaveSearchModal } from '@/components/search/SaveSearchModal';
import { AppLayout } from '@/components/layout/AppLayout';
import { useSearchStore } from '@/lib/stores/useSearchStore';
import { useSavedSearchesStore } from '@/lib/stores/useSavedSearchesStore';
import { useUsageStore } from '@/lib/stores/useUsageStore';
import { exaApi } from '@/lib/api/exa';
import { Candidate, SearchFilters } from '@/lib/types/candidate';
import { mockCandidates } from '@/lib/data/mockData';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { PaginationControls } from '@/components/ui/pagination-controls';
import { usePagination } from '@/hooks/usePagination';
import { ExportModal } from '@/components/export/ExportModal';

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
    query: storedQuery,
    setQuery,
    setSelectedCandidate,
  } = useSearchStore();

  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedCandidates, setSelectedCandidates] = useState<Set<string>>(new Set());
  const [selectionMode, setSelectionMode] = useState(false);
  const [resultsLimit, setResultsLimit] = useState<string>('10');
  const [customLimit, setCustomLimit] = useState<string>('');
  const [addToListCandidate, setAddToListCandidate] = useState<Candidate | null>(null);
  const [showSaveSearchModal, setShowSaveSearchModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const { addRecentSearch } = useSavedSearchesStore();
  const { recordSearch, creditsRemaining, monthlyCreditsLimit, getUsagePercentage } = useUsageStore();

  const usagePercentage = getUsagePercentage();

  // Credit cost calculation
  const getSearchCreditCost = () => {
    return parseInt(resultsLimit, 10) || 10;
  };

  // Pagination for search results
  const {
    currentPage,
    pageSize,
    totalPages,
    totalItems,
    paginatedItems: paginatedCandidates,
    setPage,
    setPageSize,
  } = usePagination({
    items: candidates,
    initialPageSize: 12,
  });

  useEffect(() => {
    if (query) {
      setSearchQuery(query);
      // Only perform search if query changed or no candidates cached
      if (query !== storedQuery || candidates.length === 0) {
        setQuery(query);
        performSearch(query);
      }
    }
  }, [query]);

  const getResultsCount = (): number => {
    if (resultsLimit === 'custom' && customLimit) {
      const parsed = parseInt(customLimit, 10);
      return isNaN(parsed) ? 25 : Math.min(Math.max(parsed, 1), 100);
    }
    return parseInt(resultsLimit, 10);
  };

  const performSearch = async (searchTerm: string) => {
    setIsSearching(true);
    setSearchProgress({ completion: 0, found: 0, message: 'Searching for candidates...' });

    try {
      setSearchProgress({ completion: 25, found: 0, message: 'Finding matching profiles...' });

      const searchFilters: SearchFilters = {
        query: searchTerm,
      };

      const results = await exaApi.searchCandidates(searchFilters, getResultsCount());

      setSearchProgress({ completion: 75, found: results.length, message: 'Processing results...' });

      setCandidates(results);
      setSearchProgress({ completion: 100, found: results.length, message: 'Search complete!' });

      toast({
        title: 'Search complete!',
        description: `Found ${results.length} candidates matching your criteria`,
      });

      // Track this as a recent search
      addRecentSearch(searchTerm);

      // Record search usage for dashboard stats
      recordSearch(searchTerm, results.length);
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
      setTimeout(() => setSearchProgress(null), 3000);
    }
  };

  const setMockCandidates = () => {
    setCandidates(mockCandidates);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleCandidateClick = (candidate: Candidate) => {
    if (!selectionMode) {
      // Store the candidate in the search store before navigating
      setSelectedCandidate(candidate);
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

  const handleBulkAction = (action: string) => {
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
        onChangeStage={() => handleBulkAction('Change stage')}
        onExport={() => setShowExportModal(true)}
        onDelete={() => handleBulkAction('Delete')}
      />
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Credits Header */}
        <TooltipProvider>
          <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">Search Candidates</h1>
              <p className="text-muted-foreground text-sm">Find exceptional talent with AI-powered search</p>
            </div>

            {/* Credits Display */}
            <Card className="p-4 bg-gradient-to-br from-card to-card/80 border-border/50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${usagePercentage > 80 ? 'bg-orange-500/10' : 'bg-emerald-500/10'}`}>
                    <CreditCard className={`w-5 h-5 ${usagePercentage > 80 ? 'text-orange-500' : 'text-emerald-500'}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold">{creditsRemaining}</span>
                      <span className="text-sm text-muted-foreground">/ {monthlyCreditsLimit}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Credits remaining</p>
                  </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-border" />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="hidden sm:flex items-center gap-2 cursor-help">
                      <Info className="w-4 h-4 text-muted-foreground" />
                      <div className="text-sm">
                        <p className="font-medium">Search Cost</p>
                        <p className="text-muted-foreground">{getSearchCreditCost()} credits</p>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent side="bottom" className="max-w-xs">
                    <p className="font-medium mb-1">Credit Usage</p>
                    <p className="text-sm text-muted-foreground">Each search costs 1 credit per candidate returned. Searching for {resultsLimit} candidates will use {getSearchCreditCost()} credits.</p>
                  </TooltipContent>
                </Tooltip>
              </div>
              <Progress value={usagePercentage} className="mt-3 h-1.5" />
            </Card>
          </div>
        </TooltipProvider>

        {/* Search Header */}
        <div className="mb-4 sm:mb-6 lg:mb-8">
          {/* Boolean Search Bar */}
          <div className="max-w-4xl mb-3 sm:mb-4">
            <BooleanSearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              onSearch={handleSearch}
              placeholder="Describe your ideal candidate (e.g., Senior React engineers with startup experience)..."
            />
          </div>

          {/* Results Limit & Actions Row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
            {/* Results Limit Filter */}
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-muted-foreground" />
              <Label className="text-sm text-muted-foreground">Results:</Label>
              <Select value={resultsLimit} onValueChange={setResultsLimit}>
                <SelectTrigger className="w-[100px] h-8">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
              {resultsLimit === 'custom' && (
                <Input
                  type="number"
                  placeholder="1-100"
                  value={customLimit}
                  onChange={(e) => setCustomLimit(e.target.value)}
                  className="w-20 h-8"
                  min={1}
                  max={100}
                />
              )}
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
              <Button
                variant="outline"
                size="sm"
                className="flex-shrink-0 text-xs sm:text-sm"
                onClick={() => setShowExportModal(true)}
                disabled={candidates.length === 0}
              >
                <Download className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-shrink-0 text-xs sm:text-sm"
                onClick={() => setShowSaveSearchModal(true)}
                disabled={!searchQuery.trim()}
              >
                <BookmarkPlus className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Save Search</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex flex-col gap-4 sm:gap-6">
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
              <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className={viewMode === 'grid' ? 'bg-primary text-white hover:bg-primary/90' : 'hover:bg-background'}
                  title="Grid View"
                >
                  <Grid3x3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className={viewMode === 'list' ? 'bg-primary text-white hover:bg-primary/90' : 'hover:bg-background'}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'table' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('table')}
                  className={viewMode === 'table' ? 'bg-primary text-white hover:bg-primary/90' : 'hover:bg-background'}
                  title="Table View"
                >
                  <Table2 className="w-4 h-4" />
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

            {/* Results Grid/List/Table */}
            {!isSearching && candidates.length > 0 && (
              <>
                {viewMode === 'table' ? (
                  <CandidateTableView
                    candidates={paginatedCandidates}
                    onCandidateClick={handleCandidateClick}
                    selectable={selectionMode}
                    selectedCandidates={selectedCandidates}
                    onSelect={(id, selected) => {
                      if (selected) {
                        setSelectedCandidates(new Set([...selectedCandidates, id]));
                      } else {
                        const newSet = new Set(selectedCandidates);
                        newSet.delete(id);
                        setSelectedCandidates(newSet);
                      }
                    }}
                    onSelectAll={(selected) => {
                      if (selected) {
                        setSelectedCandidates(new Set(paginatedCandidates.map(c => c.id)));
                      } else {
                        setSelectedCandidates(new Set());
                      }
                    }}
                    onAddToList={setAddToListCandidate}
                  />
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={
                      viewMode === 'grid'
                        ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                        : 'space-y-4'
                    }
                  >
                    {paginatedCandidates.map((candidate, index) => (
                      <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03 }}
                      >
                        <CandidateCard
                          candidate={candidate}
                          onClick={() => handleCandidateClick(candidate)}
                          selectable={selectionMode}
                          selected={selectedCandidates.has(candidate.id)}
                          onSelect={() => toggleSelection(candidate.id)}
                          onAddToList={() => setAddToListCandidate(candidate)}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8">
                    <PaginationControls
                      currentPage={currentPage}
                      totalPages={totalPages}
                      totalItems={totalItems}
                      pageSize={pageSize}
                      onPageChange={setPage}
                      onPageSizeChange={setPageSize}
                      pageSizeOptions={[12, 24, 48]}
                    />
                  </div>
                )}
              </>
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

      {/* Add to List Modal */}
      {addToListCandidate && (
        <AddToListModal
          isOpen={!!addToListCandidate}
          onClose={() => setAddToListCandidate(null)}
          candidate={addToListCandidate}
        />
      )}

      {/* Save Search Modal */}
      <SaveSearchModal
        isOpen={showSaveSearchModal}
        onClose={() => setShowSaveSearchModal(false)}
        query={searchQuery}
        filters={{}}
        resultsCount={candidates.length}
      />

      {/* Export Modal */}
      <ExportModal
        open={showExportModal}
        onOpenChange={setShowExportModal}
        candidates={selectedCandidates.size > 0
          ? candidates.filter(c => selectedCandidates.has(c.id))
          : candidates
        }
        title={`Search Results - ${searchQuery}`}
      />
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
