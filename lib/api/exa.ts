import { Candidate, SearchFilters } from '@/lib/types/candidate';

/**
 * Client-side Exa API wrapper
 * All API calls go through our secure Next.js API routes
 * NO API KEYS are exposed to the client
 */

export class ExaAPI {
  /**
   * Search for candidates using the secure server-side API
   */
  async searchCandidates(filters: SearchFilters): Promise<Candidate[]> {
    try {
      const response = await fetch('/api/search/candidates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(filters),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to search candidates');
      }

      const data = await response.json();
      return data.candidates;
    } catch (error) {
      console.error('Error searching candidates:', error);
      throw error;
    }
  }
}

export const exaApi = new ExaAPI();
