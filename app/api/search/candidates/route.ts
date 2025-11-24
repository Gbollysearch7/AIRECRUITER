import { NextRequest, NextResponse } from 'next/server';
import { SearchFilters } from '@/lib/types/candidate';

// Server-side only - API key never exposed to client
const EXA_API_KEY = process.env.EXA_API_KEY || '';
const EXA_BASE_URL = 'https://api.exa.ai';

interface ExaSearchOptions {
  query: string;
  numResults?: number;
  type?: 'neural' | 'keyword';
  useAutoprompt?: boolean;
  includeDomains?: string[];
}

export async function POST(request: NextRequest) {
  try {
    const filters: SearchFilters = await request.json();

    // Validate API key
    if (!EXA_API_KEY) {
      return NextResponse.json(
        { error: 'Exa API key not configured' },
        { status: 500 }
      );
    }

    // Build search query from filters
    let searchQuery = filters.query || '';

    if (filters.location) {
      searchQuery += ` in ${filters.location}`;
    }

    if (filters.skills && filters.skills.length > 0) {
      searchQuery += ` with skills: ${filters.skills.join(', ')}`;
    }

    if (filters.companies && filters.companies.length > 0) {
      searchQuery += ` from companies: ${filters.companies.join(', ')}`;
    }

    // Call Exa API server-side
    const response = await fetch(`${EXA_BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': EXA_API_KEY,
      },
      body: JSON.stringify({
        query: searchQuery,
        num_results: 50,
        type: 'neural',
        use_autoprompt: true,
        include_domains: ['linkedin.com', 'github.com'],
        contents: {
          text: true,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Exa API error: ${response.statusText}`);
    }

    const data = await response.json();

    // Transform results to candidate format
    const candidates = data.results.map((result: any, index: number) => ({
      id: result.id,
      name: result.author || result.title.split('|')[0]?.trim() || 'Unknown',
      title: extractTitle(result.text || ''),
      company: extractCompany(result.text || ''),
      location: extractLocation(result.text || ''),
      linkedin: result.url.includes('linkedin') ? result.url : undefined,
      github: result.url.includes('github') ? result.url : undefined,
      summary: result.text?.substring(0, 300) || '',
      skills: extractSkills(result.text || ''),
      experience: [],
      education: [],
      matchScore: Math.round((result.score || 0.8) * 100),
      lastUpdated: new Date(),
      source: 'exa',
      tags: [],
    }));

    return NextResponse.json({ candidates });
  } catch (error) {
    console.error('Error searching candidates:', error);
    return NextResponse.json(
      { error: 'Failed to search candidates' },
      { status: 500 }
    );
  }
}

// Helper functions for data extraction
function extractTitle(text: string): string {
  const titleMatch = text.match(
    /(?:Software Engineer|Developer|Designer|Manager|Director|Lead|Senior|Junior)\s+[\w\s]+/i
  );
  return titleMatch ? titleMatch[0] : 'Software Engineer';
}

function extractCompany(text: string): string {
  const companyMatch = text.match(/(?:at|@)\s+([\w\s&,.]+?)(?:\s+in|\s+\||$)/i);
  return companyMatch ? companyMatch[1].trim() : 'Unknown Company';
}

function extractLocation(text: string): string {
  const locationMatch = text.match(/(?:in|from|based in)\s+([\w\s,]+?)(?:\s+\||$)/i);
  return locationMatch ? locationMatch[1].trim() : 'Unknown';
}

function extractSkills(text: string): Array<{
  name: string;
  category: 'technical' | 'soft' | 'language' | 'other';
}> {
  const commonSkills = [
    'JavaScript',
    'TypeScript',
    'Python',
    'Java',
    'React',
    'Node.js',
    'AWS',
    'Docker',
    'Kubernetes',
    'SQL',
    'MongoDB',
    'GraphQL',
  ];

  const skills = commonSkills
    .filter((skill) => text.toLowerCase().includes(skill.toLowerCase()))
    .map((skill) => ({
      name: skill,
      category: 'technical' as const,
    }));

  return skills;
}
