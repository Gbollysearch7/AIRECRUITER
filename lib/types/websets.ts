// Websets API Types
// Based on Exa Websets API documentation

export type EntityType = 'person' | 'company' | 'article' | 'research_paper';

export type WebsetStatus = 'idle' | 'pending' | 'running' | 'paused';

export type SearchStatus = 'created' | 'pending' | 'running' | 'completed' | 'canceled';

export type EnrichmentStatus = 'pending' | 'completed' | 'canceled';

export type EnrichmentFormat = 'text' | 'date' | 'number' | 'options' | 'email' | 'phone' | 'url';

export type CriterionSatisfied = 'yes' | 'no' | 'maybe';

// Entity Definitions
export interface PersonEntity {
  type: 'person';
  url?: string;
  description?: string;
  person: {
    name: string;
    location?: string;
    position?: string;
    company?: {
      name: string;
      location?: string;
    };
    pictureUrl?: string;
  };
}

export interface CompanyEntity {
  type: 'company';
  url?: string;
  description?: string;
  company: {
    name: string;
    location?: string;
    website?: string;
    description?: string;
    logoUrl?: string;
  };
}

export type EntityProperties = PersonEntity | CompanyEntity;

// Webset Search
export interface WebsetSearchProgress {
  found: number;
  analyzed: number;
  completion: number; // percentage 0-100
  timeLeft: number; // seconds
}

export interface WebsetSearchRecall {
  expected: {
    total: number;
    confidence: 'high' | 'medium' | 'low';
    bounds: {
      min: number;
      max: number;
    };
  };
  reasoning: string;
}

export interface SearchCriterion {
  description: string;
  successRate?: number;
}

export interface WebsetSearch {
  id: string;
  object: 'webset_search';
  status: SearchStatus;
  websetId: string;
  query: string;
  entity: {
    type: EntityType;
  };
  criteria: SearchCriterion[];
  count: number;
  behavior?: 'override' | 'append';
  progress: WebsetSearchProgress;
  recall?: WebsetSearchRecall | null;
  metadata?: Record<string, string>;
  canceledAt?: string | null;
  canceledReason?: 'webset_deleted' | 'webset_canceled';
  createdAt: string;
  updatedAt: string;
}

// Webset Item
export interface ItemEvaluation {
  criterion: string;
  reasoning: string;
  satisfied: CriterionSatisfied;
  references: any[];
}

export interface EnrichmentReference {
  title: string;
  snippet: string;
  url: string;
}

export interface EnrichmentResult {
  object: 'enrichment_result';
  status: EnrichmentStatus;
  format: EnrichmentFormat;
  result: string[];
  reasoning?: string;
  references?: EnrichmentReference[];
  enrichmentId: string;
}

export interface WebsetItem {
  id: string;
  object: 'webset_item';
  source: 'search' | 'import';
  sourceId: string;
  websetId: string;
  properties: EntityProperties;
  evaluations: ItemEvaluation[];
  enrichments?: EnrichmentResult[] | null;
  createdAt: string;
  updatedAt: string;
}

// Webset Enrichment
export interface EnrichmentOption {
  label: string;
}

export interface WebsetEnrichment {
  id: string;
  object: 'webset_enrichment';
  status: EnrichmentStatus;
  websetId: string;
  title?: string | null;
  description: string;
  format: EnrichmentFormat;
  options?: EnrichmentOption[] | null;
  instructions?: string | null;
  metadata?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

// Webset
export interface Webset {
  id: string;
  object: 'webset';
  status: WebsetStatus;
  externalId?: string | null;
  title?: string | null;
  searches: WebsetSearch[];
  enrichments: WebsetEnrichment[];
  metadata?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

// API Request/Response Types

// Create Webset Request
export interface CreateWebsetSearchParams {
  query: string;
  count?: number; // default 10
  entity?: {
    type: EntityType;
  };
  criteria?: SearchCriterion[];
  recall?: boolean;
}

export interface CreateEnrichmentParams {
  description: string;
  format?: EnrichmentFormat;
  options?: EnrichmentOption[];
  metadata?: Record<string, string>;
}

export interface CreateWebsetRequest {
  search?: CreateWebsetSearchParams;
  enrichments?: CreateEnrichmentParams[];
  externalId?: string;
  metadata?: Record<string, string>;
}

export interface CreateWebsetResponse extends Webset {}

// List Webset Items Response
export interface ListWebsetItemsResponse {
  data: WebsetItem[];
  hasMore: boolean;
  nextCursor: string | null;
}

// Get Webset Response
export interface GetWebsetResponse extends Webset {}

// Webhook Event Types
export type WebhookEventType =
  | 'webset.created'
  | 'webset.deleted'
  | 'webset.paused'
  | 'webset.idle'
  | 'webset.search.created'
  | 'webset.search.canceled'
  | 'webset.search.completed'
  | 'webset.search.updated'
  | 'webset.item.created'
  | 'webset.item.enriched';

export interface WebhookEvent {
  id: string;
  type: WebhookEventType;
  data: any;
  createdAt: string;
}
