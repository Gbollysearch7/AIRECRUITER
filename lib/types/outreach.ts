// Outreach and Communication Types for Talist

// ============= PIPELINE & STAGES =============

export enum PipelineStage {
  SOURCED = 'sourced',
  CONTACTED = 'contacted',
  RESPONDED = 'responded',
  SCREENING = 'screening',
  INTERVIEWING = 'interviewing',
  OFFER = 'offer',
  HIRED = 'hired',
  REJECTED = 'rejected',
  ON_HOLD = 'on_hold',
}

export const PIPELINE_STAGE_LABELS: Record<PipelineStage, string> = {
  [PipelineStage.SOURCED]: 'Sourced',
  [PipelineStage.CONTACTED]: 'Contacted',
  [PipelineStage.RESPONDED]: 'Responded',
  [PipelineStage.SCREENING]: 'Screening',
  [PipelineStage.INTERVIEWING]: 'Interviewing',
  [PipelineStage.OFFER]: 'Offer',
  [PipelineStage.HIRED]: 'Hired',
  [PipelineStage.REJECTED]: 'Rejected',
  [PipelineStage.ON_HOLD]: 'On Hold',
};

export const PIPELINE_STAGE_COLORS: Record<PipelineStage, string> = {
  [PipelineStage.SOURCED]: 'blue',
  [PipelineStage.CONTACTED]: 'purple',
  [PipelineStage.RESPONDED]: 'cyan',
  [PipelineStage.SCREENING]: 'yellow',
  [PipelineStage.INTERVIEWING]: 'orange',
  [PipelineStage.OFFER]: 'green',
  [PipelineStage.HIRED]: 'emerald',
  [PipelineStage.REJECTED]: 'red',
  [PipelineStage.ON_HOLD]: 'gray',
};

export interface CandidatePipeline {
  candidateId: string;
  stage: PipelineStage;
  movedAt: Date;
  movedBy: string;
  previousStage?: PipelineStage;
  notes?: string;
}

// ============= LISTS & PROJECTS =============

export interface CandidateList {
  id: string;
  name: string;
  description?: string;
  candidateIds: string[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isShared: boolean;
  sharedWith?: string[];
  tags: string[];
  color?: string;
  icon?: string;
}

// ============= EMAIL TEMPLATES =============

export enum TemplateCategory {
  INITIAL_OUTREACH = 'initial_outreach',
  FOLLOW_UP = 'follow_up',
  INTERVIEW_REQUEST = 'interview_request',
  OFFER = 'offer',
  REJECTION = 'rejection',
  RE_ENGAGEMENT = 're_engagement',
  CUSTOM = 'custom',
}

export const TEMPLATE_CATEGORY_LABELS: Record<TemplateCategory, string> = {
  [TemplateCategory.INITIAL_OUTREACH]: 'Initial Outreach',
  [TemplateCategory.FOLLOW_UP]: 'Follow-up',
  [TemplateCategory.INTERVIEW_REQUEST]: 'Interview Request',
  [TemplateCategory.OFFER]: 'Offer Letter',
  [TemplateCategory.REJECTION]: 'Rejection',
  [TemplateCategory.RE_ENGAGEMENT]: 'Re-engagement',
  [TemplateCategory.CUSTOM]: 'Custom',
};

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: TemplateCategory;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isShared: boolean;
  usageCount: number;
  openRate: number;
  responseRate: number;
  variables: TemplateVariable[];
}

export interface TemplateVariable {
  key: string;
  label: string;
  defaultValue?: string;
  required: boolean;
}

// Common template variables
export const COMMON_VARIABLES: TemplateVariable[] = [
  { key: 'firstName', label: 'First Name', required: true },
  { key: 'lastName', label: 'Last Name', required: true },
  { key: 'company', label: 'Current Company', required: false },
  { key: 'title', label: 'Current Title', required: false },
  { key: 'skill', label: 'Key Skill', required: false },
  { key: 'recruiterName', label: 'Recruiter Name', required: true },
  { key: 'companyName', label: 'Hiring Company', required: true },
  { key: 'jobTitle', label: 'Job Title', required: true },
  { key: 'location', label: 'Job Location', required: false },
];

// ============= EMAIL SEQUENCES =============

export interface EmailSequence {
  id: string;
  name: string;
  description: string;
  steps: SequenceStep[];
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  enrolledCount: number;
  completedCount: number;
  openRate: number;
  responseRate: number;
  unsubscribeRate: number;
}

export interface SequenceStep {
  id: string;
  name?: string;
  order: number;
  templateId: string;
  delayDays: number;
  condition?: SequenceCondition;
  actionOnReply?: SequenceAction;
}

export enum SequenceCondition {
  ALWAYS = 'always',
  NO_REPLY = 'no_reply',
  NO_OPEN = 'no_open',
  NO_CLICK = 'no_click',
}

export enum SequenceAction {
  CONTINUE = 'continue',
  PAUSE = 'pause',
  COMPLETE = 'complete',
  CHANGE_STAGE = 'change_stage',
}

export interface SequenceEnrollment {
  id: string;
  sequenceId: string;
  candidateId: string;
  currentStep: number;
  status: 'active' | 'paused' | 'completed' | 'unsubscribed';
  enrolledAt: Date;
  nextScheduledAt?: Date;
  completedAt?: Date;
  repliedAt?: Date;
}

// ============= COMMUNICATIONS =============

export enum CommunicationType {
  EMAIL_SENT = 'email_sent',
  EMAIL_RECEIVED = 'email_received',
  NOTE = 'note',
  STAGE_CHANGE = 'stage_change',
  CALL = 'call',
  MEETING = 'meeting',
  LINKEDIN_MESSAGE = 'linkedin_message',
  SMS = 'sms',
}

export interface Communication {
  id: string;
  candidateId: string;
  type: CommunicationType;
  direction?: 'sent' | 'received';
  subject?: string;
  body?: string;
  timestamp: Date;
  from: string;
  to: string;
  metadata?: CommunicationMetadata;
  attachments?: string[];
}

export interface CommunicationMetadata {
  opened?: boolean;
  openedAt?: Date;
  clicked?: boolean;
  clickedAt?: Date;
  campaignId?: string;
  sequenceId?: string;
  sequenceStepId?: string;
  templateId?: string;
  bounced?: boolean;
  unsubscribed?: boolean;
}

// ============= NOTES =============

export interface CandidateNote {
  id: string;
  candidateId: string;
  content: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
  isPinned: boolean;
  mentions?: string[];
  attachments?: string[];
}

// ============= CAMPAIGNS =============

export type CampaignType = 'one-time' | 'sequence';

export enum CampaignStatus {
  DRAFT = 'draft',
  SCHEDULED = 'scheduled',
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export interface OutreachCampaign {
  id: string;
  name: string;
  description?: string;
  type: CampaignType;
  status: CampaignStatus;
  templateId?: string;
  sequenceId?: string;
  candidateListIds: string[];
  createdBy: string;
  createdAt: Date;
  scheduledAt?: Date;
  completedAt?: Date;
  stats: CampaignStats;
}

export interface CampaignStats {
  totalSent: number;
  totalOpened: number;
  totalClicked: number;
  totalReplied: number;
  totalBounced: number;
  totalUnsubscribed: number;
  openRate: number;
  clickRate: number;
  responseRate: number;
}

// ============= ANALYTICS =============

export interface OutreachAnalytics {
  period: 'day' | 'week' | 'month' | 'quarter' | 'year';
  startDate: Date;
  endDate: Date;
  metrics: {
    emailsSent: number;
    emailsOpened: number;
    emailsClicked: number;
    emailsReplied: number;
    openRate: number;
    clickRate: number;
    responseRate: number;
    avgResponseTime: number; // in hours
    bestSendingTime?: { hour: number; day: string };
    topPerformingTemplates: Array<{
      templateId: string;
      name: string;
      openRate: number;
      responseRate: number;
    }>;
  };
}

export interface PipelineAnalytics {
  stages: Array<{
    stage: PipelineStage;
    count: number;
    avgTimeInStage: number; // in days
    conversionRate: number; // to next stage
  }>;
  totalCandidates: number;
  overallConversionRate: number;
  avgTimeToHire: number; // in days
  bottleneckStage?: PipelineStage;
}

// ============= BULK ACTIONS =============

export interface BulkAction {
  type: 'add_to_list' | 'change_stage' | 'send_email' | 'add_to_sequence' | 'add_tag' | 'export';
  candidateIds: string[];
  payload: any;
}

// ============= ACTIVITY TIMELINE =============

export interface TimelineEvent {
  id: string;
  candidateId: string;
  type: 'email' | 'note' | 'stage_change' | 'call' | 'meeting' | 'list_add' | 'tag_add';
  title: string;
  description?: string;
  timestamp: Date;
  actorId: string;
  actorName: string;
  metadata?: Record<string, any>;
  icon?: string;
  color?: string;
}
