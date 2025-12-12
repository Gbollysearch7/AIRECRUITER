import { PipelineStage } from './outreach';

export interface Candidate {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  avatar?: string;
  summary: string;
  aiSummary?: string;
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  matchScore: number;
  lastUpdated: Date;
  source: string;
  tags: string[];

  // Outreach fields
  pipelineStage?: PipelineStage;
  lastContacted?: Date;
  nextFollowUp?: Date;
  assignedTo?: string;
  listIds?: string[];
  responseStatus?: 'not_contacted' | 'no_response' | 'responded' | 'interested' | 'not_interested';
}

export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'language' | 'other';
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location?: string;
  startDate: Date;
  endDate?: Date;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location?: string;
  startDate: Date;
  endDate?: Date;
  gpa?: number;
  honors?: string[];
}

export interface SearchFilters {
  query: string;
  location?: string;
  experience?: {
    min?: number;
    max?: number;
  };
  skills?: string[];
  companies?: string[];
  industries?: string[];
  education?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  matchScoreMin?: number;
  limit?: number; // Number of results to return (default: 25)
}

export interface SearchResult {
  candidates: Candidate[];
  totalCount: number;
  page: number;
  pageSize: number;
  filters: SearchFilters;
}
