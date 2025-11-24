import { Badge } from '@/components/ui/badge';
import { PipelineStage, PIPELINE_STAGE_LABELS } from '@/lib/types/outreach';
import { cn } from '@/lib/utils';

interface StageBadgeProps {
  stage: PipelineStage;
  className?: string;
}

const STAGE_COLORS: Record<PipelineStage, string> = {
  [PipelineStage.SOURCED]: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  [PipelineStage.CONTACTED]: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  [PipelineStage.RESPONDED]: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300',
  [PipelineStage.SCREENING]: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300',
  [PipelineStage.INTERVIEWING]: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
  [PipelineStage.OFFER]: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
  [PipelineStage.HIRED]: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 font-semibold',
  [PipelineStage.REJECTED]: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
  [PipelineStage.ON_HOLD]: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
};

export function StageBadge({ stage, className }: StageBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        'text-xs font-medium',
        STAGE_COLORS[stage],
        className
      )}
    >
      {PIPELINE_STAGE_LABELS[stage]}
    </Badge>
  );
}
