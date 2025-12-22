import {
  CreateWebsetRequest,
  CreateWebsetResponse,
  GetWebsetResponse,
  ListWebsetItemsResponse,
  WebsetItem,
  Webset,
} from '@/lib/types/websets';
import { Candidate, SearchFilters } from '@/lib/types/candidate';

// Server-side only - API key never exposed to client
const WEBSETS_BASE_URL = 'https://api.exa.ai/websets/v0';

export class WebsetsAPI {
  private baseUrl: string;

  constructor() {
    this.baseUrl = WEBSETS_BASE_URL;
  }

  // Lazily get API key to ensure it's read at runtime, not module load time
  private getApiKey(): string {
    const apiKey = process.env.EXA_API_KEY;
    if (!apiKey) {
      console.error('EXA_API_KEY is not set in environment variables');
      throw new Error('EXA_API_KEY environment variable is not configured');
    }
    return apiKey;
  }

  /**
   * Create a new Webset with an initial search
   */
  async createWebset(params: CreateWebsetRequest): Promise<CreateWebsetResponse> {
    try {
      const apiKey = this.getApiKey();
      console.log('Creating webset with API key:', apiKey.substring(0, 8) + '...');

      const response = await fetch(`${this.baseUrl}/websets`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Websets API createWebset error:', response.status, errorText);
        throw new Error(`Websets API error: ${response.status} - ${errorText}`);
      }

      const result = await response.json();
      console.log('Webset created successfully:', result.id);
      return result;
    } catch (error) {
      console.error('Error creating webset:', error);
      throw error;
    }
  }

  /**
   * Get a Webset by ID
   */
  async getWebset(websetId: string): Promise<GetWebsetResponse> {
    try {
      const apiKey = this.getApiKey();

      const response = await fetch(`${this.baseUrl}/websets/${websetId}`, {
        method: 'GET',
        headers: {
          'x-api-key': apiKey,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Websets API getWebset error:', response.status, errorText);
        throw new Error(`Websets API error: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error getting webset:', error);
      throw error;
    }
  }

  /**
   * List all items (candidates) in a Webset
   */
  async listWebsetItems(
    websetId: string,
    options?: {
      cursor?: string;
      limit?: number;
      sourceId?: string;
    }
  ): Promise<ListWebsetItemsResponse> {
    try {
      const apiKey = this.getApiKey();
      const queryParams = new URLSearchParams();
      if (options?.cursor) queryParams.append('cursor', options.cursor);
      if (options?.limit) queryParams.append('limit', options.limit.toString());
      if (options?.sourceId) queryParams.append('sourceId', options.sourceId);

      const url = `${this.baseUrl}/websets/${websetId}/items${
        queryParams.toString() ? `?${queryParams.toString()}` : ''
      }`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'x-api-key': apiKey,
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Websets API listWebsetItems error:', response.status, errorText);
        throw new Error(`Websets API error: ${response.status} - ${errorText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error listing webset items:', error);
      throw error;
    }
  }

  /**
   * Poll a Webset until its search is completed
   * Returns the completed Webset
   */
  async waitForSearchCompletion(
    websetId: string,
    onProgress?: (progress: number, found: number) => void,
    maxWaitTime: number = 300000 // 5 minutes default
  ): Promise<Webset> {
    const startTime = Date.now();
    const pollInterval = 2000; // 2 seconds

    while (Date.now() - startTime < maxWaitTime) {
      const webset = await this.getWebset(websetId);

      // Check if any search is still running
      const runningSearch = webset.searches.find(
        (s) => s.status === 'running' || s.status === 'pending'
      );

      if (!runningSearch) {
        // All searches completed
        const completedSearch = webset.searches.find((s) => s.status === 'completed');
        if (completedSearch) {
          return webset;
        }

        // Check for canceled or failed
        const canceledSearch = webset.searches.find((s) => s.status === 'canceled');
        if (canceledSearch) {
          throw new Error(`Search was canceled: ${canceledSearch.canceledReason}`);
        }

        // No running, completed, or canceled - might be created
        if (webset.searches.length === 0) {
          throw new Error('No searches found in webset');
        }
      }

      // Report progress if callback provided
      if (runningSearch && onProgress) {
        onProgress(runningSearch.progress.completion, runningSearch.progress.found);
      }

      // Wait before next poll
      await new Promise((resolve) => setTimeout(resolve, pollInterval));
    }

    throw new Error('Search timed out - exceeded maximum wait time');
  }

  /**
   * Helper method to search for candidates using Websets API
   * This creates a webset, waits for completion, and returns candidates
   */
  async searchCandidates(
    filters: SearchFilters,
    onProgress?: (progress: number, found: number) => void
  ): Promise<Candidate[]> {
    const { query, location, skills, companies, limit = 25 } = filters;

    // Build a sophisticated search query
    let searchQuery = query;

    if (location) {
      searchQuery += ` in ${location}`;
    }

    if (skills && skills.length > 0) {
      searchQuery += ` with skills: ${skills.join(', ')}`;
    }

    if (companies && companies.length > 0) {
      searchQuery += ` from companies: ${companies.join(', ')}`;
    }

    // Create criteria for better matching
    const criteria = [];
    if (skills && skills.length > 0) {
      criteria.push({
        description: `Has experience with ${skills.join(' or ')}`,
      });
    }
    if (location) {
      criteria.push({
        description: `Located in or willing to work in ${location}`,
      });
    }

    // Create enrichments to get contact info
    const enrichments = [
      {
        description: 'Find the professional email address',
        format: 'email' as const,
      },
      {
        description: 'Find the LinkedIn profile URL',
        format: 'url' as const,
      },
      {
        description: 'Find the GitHub profile URL if available',
        format: 'url' as const,
      },
    ];

    // Use the limit from filters (default 25, max 100)
    const resultsCount = Math.min(Math.max(limit, 1), 100);

    // Create webset with search
    const webset = await this.createWebset({
      search: {
        query: searchQuery,
        count: resultsCount,
        entity: {
          type: 'person',
        },
        criteria: criteria.length > 0 ? criteria : undefined,
      },
      enrichments,
      externalId: `search-${Date.now()}`,
    });

    // Wait for search to complete
    const completedWebset = await this.waitForSearchCompletion(
      webset.id,
      onProgress
    );

    // Get all items (candidates)
    const itemsResponse = await this.listWebsetItems(completedWebset.id, {
      limit: resultsCount,
    });

    // Transform WebsetItems to Candidates
    const candidates = this.transformItemsToCandidates(itemsResponse.data);

    // Enforce strict results limit - return exactly the requested count
    return candidates.slice(0, resultsCount);
  }

  /**
   * Transform WebsetItems to our Candidate type
   */
  private transformItemsToCandidates(items: WebsetItem[]): Candidate[] {
    const candidates: Candidate[] = [];

    for (const item of items) {
      // Only handle Person entities
      if (item.properties.type !== 'person') {
        continue;
      }

      const person = item.properties.person;

      // Extract enrichment data with null safety
      const enrichments = item.enrichments || [];
      const emailEnrichment = enrichments.find((e) => e.format === 'email' && e.result?.length > 0);
      const linkedinEnrichment = enrichments.find(
        (e) => e.format === 'url' && e.result?.length > 0 && e.result[0]?.includes('linkedin')
      );
      const githubEnrichment = enrichments.find(
        (e) => e.format === 'url' && e.result?.length > 0 && e.result[0]?.includes('github')
      );

      // Calculate match score from evaluations
      const matchScore = this.calculateMatchScore(item.evaluations);

      // Extract skills from evaluations and description
      const skills = this.extractSkills(item);

      candidates.push({
        id: item.id,
        name: person.name,
        title: person.position || 'Professional',
        company: person.company?.name || 'Unknown Company',
        location: person.location || person.company?.location || 'Unknown',
        email: emailEnrichment?.result[0],
        linkedin: linkedinEnrichment?.result[0] || item.properties.url,
        github: githubEnrichment?.result[0],
        avatar: person.pictureUrl,
        summary: item.properties.description || `${person.position} at ${person.company?.name}`,
        skills: skills,
        experience: [],
        education: [],
        matchScore: matchScore,
        lastUpdated: new Date(item.updatedAt),
        source: 'websets',
        tags: item.evaluations
          .filter((e) => e.satisfied === 'yes')
          .map((e) => e.criterion.substring(0, 30)),
      });
    }

    return candidates;
  }

  /**
   * Calculate match score from evaluations
   */
  private calculateMatchScore(evaluations: any[]): number {
    if (evaluations.length === 0) return 70;

    const yesCount = evaluations.filter((e) => e.satisfied === 'yes').length;
    const maybeCount = evaluations.filter((e) => e.satisfied === 'maybe').length;
    const totalCount = evaluations.length;

    const score = ((yesCount + maybeCount * 0.5) / totalCount) * 100;
    return Math.round(score);
  }

  /**
   * Extract skills from evaluations and description
   */
  private extractSkills(item: WebsetItem): Array<{
    name: string;
    category: 'technical' | 'soft' | 'language' | 'other';
  }> {
    const skillsSet = new Set<string>();

    // Extract from evaluations
    item.evaluations.forEach((evaluation) => {
      if (evaluation.satisfied === 'yes' || evaluation.satisfied === 'maybe') {
        // Try to extract skill names from criterion
        const skillMatch = evaluation.criterion.match(/(?:with|knows|experience in)\s+([A-Za-z0-9+#.\s]+)/i);
        if (skillMatch) {
          skillMatch[1].split(/,|and|or/).forEach((skill) => {
            skillsSet.add(skill.trim());
          });
        }
      }
    });

    // Common technical skills to look for in description
    const commonSkills = [
      'JavaScript', 'TypeScript', 'Python', 'Java', 'React', 'Node.js',
      'AWS', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'GraphQL',
      'Next.js', 'Vue', 'Angular', 'Go', 'Rust', 'C++', 'C#',
    ];

    const description = item.properties.description || '';
    commonSkills.forEach((skill) => {
      if (description.toLowerCase().includes(skill.toLowerCase())) {
        skillsSet.add(skill);
      }
    });

    return Array.from(skillsSet).map((skill) => ({
      name: skill,
      category: 'technical',
    }));
  }
}

export const websetsApi = new WebsetsAPI();
