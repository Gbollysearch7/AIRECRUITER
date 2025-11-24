import { CandidateGridSkeleton } from '@/components/loading/CandidateCardSkeleton';

export default function SearchLoading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-8">
        <CandidateGridSkeleton count={9} />
      </div>
    </div>
  );
}
