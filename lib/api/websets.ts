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

// Minimum match score threshold - candidates below this are filtered out
const MIN_MATCH_SCORE = 90;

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
   * Parse the user's search query to extract specific requirements
   * This helps create strict criteria for matching
   */
  private parseSearchQuery(query: string): {
    role: string;
    seniority: string | null;
    skills: string[];
    location: string | null;
    companies: string[];
    experience: string | null;
    industry: string | null;
  } {
    const lowerQuery = query.toLowerCase();

    // Extract seniority level
    const seniorityPatterns = [
      { pattern: /\b(senior|sr\.?)\b/i, level: 'Senior' },
      { pattern: /\b(junior|jr\.?)\b/i, level: 'Junior' },
      { pattern: /\b(mid[- ]?level|mid)\b/i, level: 'Mid-level' },
      { pattern: /\b(lead|principal|staff)\b/i, level: 'Lead/Principal' },
      { pattern: /\b(director|head of)\b/i, level: 'Director' },
      { pattern: /\b(vp|vice president)\b/i, level: 'VP' },
      { pattern: /\b(c-level|cto|ceo|cfo|coo)\b/i, level: 'Executive' },
    ];

    let seniority: string | null = null;
    for (const { pattern, level } of seniorityPatterns) {
      if (pattern.test(query)) {
        seniority = level;
        break;
      }
    }

    // Extract location - look for common patterns
    const locationPatterns = [
      /\bin\s+([A-Z][a-zA-Z\s]+(?:,\s*[A-Z]{2})?)/,
      /\bfrom\s+([A-Z][a-zA-Z\s]+(?:,\s*[A-Z]{2})?)/,
      /\b(San Francisco|New York|NYC|LA|Los Angeles|Seattle|Austin|Boston|Chicago|Denver|Miami|Atlanta|remote)/i,
      /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*),?\s*(?:CA|NY|TX|WA|MA|CO|FL|GA|IL)/,
    ];

    let location: string | null = null;
    for (const pattern of locationPatterns) {
      const match = query.match(pattern);
      if (match) {
        location = match[1] || match[0];
        break;
      }
    }

    // Extract skills/technologies - comprehensive list
    const techSkills = [
      // Programming Languages
      'JavaScript', 'TypeScript', 'Python', 'Java', 'Go', 'Golang', 'Rust', 'C++', 'C#', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'Scala', 'R',
      // Frontend
      'React', 'React.js', 'Vue', 'Vue.js', 'Angular', 'Next.js', 'Svelte', 'HTML', 'CSS', 'Tailwind', 'SASS', 'Redux',
      // Backend
      'Node.js', 'Node', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring', 'Rails', 'Laravel', '.NET', 'GraphQL', 'REST',
      // Data/ML/AI
      'Machine Learning', 'ML', 'AI', 'Artificial Intelligence', 'Deep Learning', 'NLP', 'Computer Vision', 'TensorFlow', 'PyTorch', 'Data Science', 'Data Engineering', 'ETL', 'Spark', 'Hadoop',
      // Cloud/DevOps
      'AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'K8s', 'Terraform', 'CI/CD', 'Jenkins', 'DevOps', 'SRE',
      // Databases
      'SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB', 'Cassandra', 'Neo4j',
      // Mobile
      'iOS', 'Android', 'React Native', 'Flutter', 'Mobile',
      // Other
      'Blockchain', 'Web3', 'Solidity', 'Crypto', 'Security', 'Cybersecurity', 'Product', 'Design', 'UX', 'UI', 'Figma',
    ];

    const foundSkills: string[] = [];
    for (const skill of techSkills) {
      const skillRegex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (skillRegex.test(query)) {
        foundSkills.push(skill);
      }
    }

    // Extract company mentions
    const companyPatterns = [
      /\b(?:at|from|worked at|experience at)\s+([A-Z][a-zA-Z0-9\s&]+?)(?:\s+(?:and|or|,|with|who)|\s*$)/gi,
      /\b(FAANG|MAANG|Google|Meta|Facebook|Amazon|Apple|Netflix|Microsoft|Uber|Airbnb|Stripe|OpenAI|Anthropic|Tesla|SpaceX|LinkedIn|Twitter|X|Salesforce|Oracle|IBM|Intel|NVIDIA|Adobe|Spotify|Snap|Pinterest|Dropbox|Slack|Zoom|Shopify|Square|PayPal|Coinbase|Robinhood)\b/gi,
    ];

    const companies: string[] = [];
    for (const pattern of companyPatterns) {
      let match;
      while ((match = pattern.exec(query)) !== null) {
        const company = match[1].trim();
        if (company.length > 1 && !companies.includes(company)) {
          companies.push(company);
        }
      }
    }

    // Extract years of experience
    const expPatterns = [
      /(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s*)?(?:experience)?/i,
      /(?:experience|exp)[\s:]+(\d+)\+?\s*(?:years?|yrs?)?/i,
    ];

    let experience: string | null = null;
    for (const pattern of expPatterns) {
      const match = query.match(pattern);
      if (match) {
        experience = `${match[1]}+ years`;
        break;
      }
    }

    // Extract industry
    const industryPatterns = [
      /\b(fintech|finance|banking|healthtech|healthcare|edtech|education|e-?commerce|retail|SaaS|B2B|B2C|enterprise|startup|gaming|media|entertainment|real estate|proptech|insurtech|logistics|transportation|travel|food|agtech|cleantech|climate|biotech|pharma)\b/gi,
    ];

    let industry: string | null = null;
    for (const pattern of industryPatterns) {
      const match = query.match(pattern);
      if (match) {
        industry = match[1];
        break;
      }
    }

    // Extract the core role (remove qualifiers to get base role)
    let role = query
      .replace(/\b(senior|junior|lead|principal|staff|mid-?level|sr\.?|jr\.?)\b/gi, '')
      .replace(/\bin\s+[A-Za-z\s,]+$/i, '')
      .replace(/\bwith\s+.+$/i, '')
      .replace(/\bwho\s+.+$/i, '')
      .replace(/\bat\s+.+$/i, '')
      .replace(/\bfrom\s+.+$/i, '')
      .trim();

    return {
      role,
      seniority,
      skills: foundSkills,
      location,
      companies,
      experience,
      industry,
    };
  }

  /**
   * Build strict criteria from parsed query
   * Each criterion is a MUST-HAVE requirement
   */
  private buildStrictCriteria(parsed: ReturnType<typeof this.parseSearchQuery>): Array<{ description: string }> {
    const criteria: Array<{ description: string }> = [];

    // Role criterion - MANDATORY
    if (parsed.role) {
      criteria.push({
        description: `MUST be a ${parsed.role}. Their current or recent job title must clearly indicate they work as a ${parsed.role}.`,
      });
    }

    // Seniority criterion - if specified
    if (parsed.seniority) {
      criteria.push({
        description: `MUST be at ${parsed.seniority} level. Their job title or experience must clearly indicate ${parsed.seniority} level experience.`,
      });
    }

    // Skills criteria - each skill is MANDATORY if specified
    if (parsed.skills.length > 0) {
      // Group skills together for clearer matching
      criteria.push({
        description: `MUST have demonstrated professional experience with ${parsed.skills.join(', ')}. Look for these technologies/skills mentioned in their profile, job descriptions, or projects.`,
      });
    }

    // Location criterion - if specified
    if (parsed.location) {
      criteria.push({
        description: `MUST be located in or willing to work in ${parsed.location}. Their profile should indicate they are based in or have worked in ${parsed.location}.`,
      });
    }

    // Company experience criterion - if specified
    if (parsed.companies.length > 0) {
      const companyList = parsed.companies.join(' or ');
      criteria.push({
        description: `SHOULD have worked at ${companyList} or similar tier companies. Look for experience at these companies or comparable organizations.`,
      });
    }

    // Experience level criterion - if specified
    if (parsed.experience) {
      criteria.push({
        description: `MUST have at least ${parsed.experience} of professional experience in their field.`,
      });
    }

    // Industry criterion - if specified
    if (parsed.industry) {
      criteria.push({
        description: `SHOULD have experience in the ${parsed.industry} industry or similar sectors.`,
      });
    }

    // Always add a professional relevance criterion
    criteria.push({
      description: `MUST be a professional with a verifiable work history. They should have a LinkedIn profile or professional online presence.`,
    });

    return criteria;
  }

  /**
   * Helper method to search for candidates using Websets API
   * This creates a webset, waits for completion, and returns candidates
   * Only returns candidates with 90%+ match score
   */
  async searchCandidates(
    filters: SearchFilters,
    onProgress?: (progress: number, found: number) => void
  ): Promise<Candidate[]> {
    const { query, location, skills, companies, limit = 25 } = filters;

    // Parse the query to extract specific requirements
    const parsed = this.parseSearchQuery(query);

    // Merge in any additional filters from the SearchFilters
    if (location && !parsed.location) {
      parsed.location = location;
    }
    if (skills && skills.length > 0) {
      parsed.skills = [...new Set([...parsed.skills, ...skills])];
    }
    if (companies && companies.length > 0) {
      parsed.companies = [...new Set([...parsed.companies, ...companies])];
    }

    console.log('Parsed search query:', JSON.stringify(parsed, null, 2));

    // Build the optimized search query
    let searchQuery = parsed.role;
    if (parsed.seniority) {
      searchQuery = `${parsed.seniority} ${searchQuery}`;
    }
    if (parsed.skills.length > 0) {
      searchQuery += ` specializing in ${parsed.skills.join(', ')}`;
    }
    if (parsed.location) {
      searchQuery += ` based in ${parsed.location}`;
    }
    if (parsed.companies.length > 0) {
      searchQuery += ` with experience at ${parsed.companies.join(', ')}`;
    }
    if (parsed.experience) {
      searchQuery += ` with ${parsed.experience} experience`;
    }

    console.log('Optimized search query:', searchQuery);

    // Build strict criteria
    const criteria = this.buildStrictCriteria(parsed);
    console.log('Search criteria:', JSON.stringify(criteria, null, 2));

    // Create enrichments to get contact info
    const enrichments = [
      {
        description: 'Find the professional email address for contacting this person',
        format: 'email' as const,
      },
      {
        description: 'Find the LinkedIn profile URL',
        format: 'url' as const,
      },
      {
        description: 'Find the GitHub profile URL if they are a developer',
        format: 'url' as const,
      },
    ];

    // Request more results than needed since we'll filter by match score
    // Request 2x the limit to ensure we have enough after filtering
    const requestCount = Math.min(Math.max(limit * 2, 20), 100);

    // Create webset with search
    const webset = await this.createWebset({
      search: {
        query: searchQuery,
        count: requestCount,
        entity: {
          type: 'person',
        },
        criteria: criteria,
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
      limit: requestCount,
    });

    // Transform WebsetItems to Candidates with strict scoring
    const allCandidates = this.transformItemsToCandidates(itemsResponse.data, parsed);

    // Filter to only include candidates with 90%+ match score
    const qualifiedCandidates = allCandidates
      .filter(c => c.matchScore >= MIN_MATCH_SCORE)
      .sort((a, b) => b.matchScore - a.matchScore);

    console.log(`Total candidates found: ${allCandidates.length}`);
    console.log(`Candidates with ${MIN_MATCH_SCORE}%+ match: ${qualifiedCandidates.length}`);

    // Return up to the requested limit
    return qualifiedCandidates.slice(0, limit);
  }

  /**
   * Transform WebsetItems to our Candidate type
   * Uses parsed query for additional validation and scoring
   */
  private transformItemsToCandidates(
    items: WebsetItem[],
    parsed?: ReturnType<typeof this.parseSearchQuery>
  ): Candidate[] {
    const candidates: Candidate[] = [];

    for (const item of items) {
      // Only handle Person entities
      if (item.properties.type !== 'person') {
        continue;
      }

      const person = item.properties.person;

      // Skip if essential data is missing
      if (!person.name || person.name.trim() === '') {
        console.log('Skipping candidate with missing name');
        continue;
      }

      // Extract enrichment data with null safety
      const enrichments = item.enrichments || [];
      const emailEnrichment = enrichments.find((e) => e.format === 'email' && e.result?.length > 0);
      const linkedinEnrichment = enrichments.find(
        (e) => e.format === 'url' && e.result?.length > 0 && e.result[0]?.includes('linkedin')
      );
      const githubEnrichment = enrichments.find(
        (e) => e.format === 'url' && e.result?.length > 0 && e.result[0]?.includes('github')
      );

      // Calculate match score with strict validation
      const matchScore = this.calculateStrictMatchScore(item, parsed);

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
   * Calculate match score with strict validation
   * Considers both API evaluations and our own validation
   */
  private calculateStrictMatchScore(
    item: WebsetItem,
    parsed?: ReturnType<typeof this.parseSearchQuery>
  ): number {
    const evaluations = item.evaluations || [];

    // If no evaluations, we can't properly score - mark as low match
    if (evaluations.length === 0) {
      return 50; // Low score without evaluations
    }

    // Count evaluation results
    const yesCount = evaluations.filter((e) => e.satisfied === 'yes').length;
    const maybeCount = evaluations.filter((e) => e.satisfied === 'maybe').length;
    const noCount = evaluations.filter((e) => e.satisfied === 'no').length;
    const totalCount = evaluations.length;

    // If any "no" on critical criteria, significantly reduce score
    // Each "no" reduces the maximum possible score
    const noPenalty = noCount * 15;

    // Base score from evaluations
    // yes = full points, maybe = half points, no = 0 points
    const baseScore = ((yesCount + maybeCount * 0.5) / totalCount) * 100;

    // Apply penalty for "no" evaluations
    let adjustedScore = Math.max(baseScore - noPenalty, 0);

    // Additional validation against parsed query if available
    if (parsed) {
      const person = item.properties.person;
      const title = (person?.position || '').toLowerCase();
      const description = (item.properties.description || '').toLowerCase();
      const profileText = `${title} ${description}`;

      // Check if role matches (critical)
      if (parsed.role) {
        const roleWords = parsed.role.toLowerCase().split(/\s+/);
        const roleMatches = roleWords.some(word =>
          word.length > 2 && profileText.includes(word)
        );
        if (!roleMatches) {
          adjustedScore = Math.min(adjustedScore, 70); // Cap if role doesn't match
        }
      }

      // Check if skills match
      if (parsed.skills.length > 0) {
        const matchedSkills = parsed.skills.filter(skill =>
          profileText.includes(skill.toLowerCase())
        );
        const skillMatchRatio = matchedSkills.length / parsed.skills.length;
        if (skillMatchRatio < 0.5) {
          adjustedScore = Math.min(adjustedScore, 75); // Cap if less than 50% skills match
        }
      }

      // Check seniority match
      if (parsed.seniority) {
        const seniorityLower = parsed.seniority.toLowerCase();
        const titleHasSeniority =
          title.includes('senior') || title.includes('sr') ||
          title.includes('lead') || title.includes('principal') ||
          title.includes('staff') || title.includes('director') ||
          title.includes('head') || title.includes('vp') ||
          title.includes('chief') || title.includes('junior') ||
          title.includes('jr');

        if (seniorityLower.includes('senior') && !title.includes('senior') && !title.includes('sr')) {
          // Looking for senior but title doesn't indicate senior
          adjustedScore = Math.min(adjustedScore, 80);
        }
      }
    }

    return Math.round(adjustedScore);
  }

  /**
   * Calculate match score from evaluations (legacy method)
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
