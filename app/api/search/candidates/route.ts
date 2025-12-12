import { NextRequest, NextResponse } from 'next/server';
import { SearchFilters } from '@/lib/types/candidate';
import { WebsetsAPI } from '@/lib/api/websets';

// Server-side only - instantiate the Websets API
const websetsApi = new WebsetsAPI();

export async function POST(request: NextRequest) {
  try {
    const filters: SearchFilters = await request.json();

    // Validate API key
    if (!process.env.EXA_API_KEY) {
      return NextResponse.json(
        { error: 'Exa API key not configured. Please add EXA_API_KEY to your .env.local file.' },
        { status: 500 }
      );
    }

    // Validate query
    if (!filters.query || filters.query.trim() === '') {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      );
    }

    // Use the Websets API to search for candidates
    // This creates a webset, waits for completion, and returns structured candidate data
    const candidates = await websetsApi.searchCandidates(filters);

    return NextResponse.json({ candidates });
  } catch (error) {
    console.error('Error searching candidates:', error);

    const errorMessage = error instanceof Error ? error.message : 'Failed to search candidates';

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
