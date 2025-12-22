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
      console.error('EXA_API_KEY environment variable is not set');
      return NextResponse.json(
        {
          error: 'Exa API key not configured',
          message: 'Please add EXA_API_KEY to your environment variables in Vercel dashboard'
        },
        { status: 500 }
      );
    }

    // Log that we have a key (first 8 chars only for security)
    console.log('EXA_API_KEY configured:', process.env.EXA_API_KEY.substring(0, 8) + '...');

    // Validate query
    if (!filters.query || filters.query.trim() === '') {
      return NextResponse.json(
        { error: 'Search query is required' },
        { status: 400 }
      );
    }

    console.log('Searching for candidates with query:', filters.query);

    // Use the Websets API to search for candidates
    // This creates a webset, waits for completion, and returns structured candidate data
    const candidates = await websetsApi.searchCandidates(filters);

    console.log(`Found ${candidates.length} candidates`);

    return NextResponse.json({ candidates });
  } catch (error) {
    console.error('Error searching candidates:', error);

    // More detailed error logging
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
    }

    const errorMessage = error instanceof Error ? error.message : 'Failed to search candidates';

    return NextResponse.json(
      {
        error: errorMessage,
        message: 'Search failed. Please check server logs for details.'
      },
      { status: 500 }
    );
  }
}
