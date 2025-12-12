# Exa Websets API Integration Guide

## Overview
TALIST uses the **Exa Websets API** for intelligent candidate search. Unlike basic web search, Websets is purpose-built for finding **people entities** with:
- Structured person data (name, title, company, location)
- Automatic enrichments (email, LinkedIn, GitHub)
- Criteria-based verification with match reasoning
- Professional-grade recruiting capabilities

## Setup Instructions

### 1. Get Your Exa API Key
1. Visit [Exa Dashboard](https://dashboard.exa.ai/api-keys)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Copy your API key

### 2. Configure Environment Variables
Create a `.env.local` file in the project root (copy from `.env.example`):

```env
EXA_API_KEY=your_actual_api_key_here
```

**Important**: Never commit your `.env.local` file to git. It's already in `.gitignore`.

### 3. Restart Development Server
After adding your API key, restart the development server:

```bash
npm run dev
```

## How It Works

### Architecture

```
User Search Query → Search Page (Client)
                         ↓
                    exaApi.searchCandidates()
                         ↓
                /api/search/candidates (Server)
                         ↓
                    WebsetsAPI.searchCandidates()
                         ↓
              Exa Websets API (External)
                         ↓
        1. Creates Webset with person entity search
        2. Adds enrichments (email, LinkedIn, GitHub)
        3. Polls until search completes
        4. Retrieves items and transforms to Candidates
                         ↓
                Return Structured Results
```

### Security
- API keys are stored server-side only (`process.env.EXA_API_KEY`)
- Never exposed to the client browser
- All Exa API calls go through secure Next.js API routes

### Files Involved

#### Client-Side
- **`/lib/api/exa.ts`**: Client-side wrapper that calls our API
- **`/app/search/page.tsx`**: Search interface

#### Server-Side
- **`/app/api/search/candidates/route.ts`**: API endpoint that uses WebsetsAPI
- **`/lib/api/websets.ts`**: Websets API implementation
- **`/lib/types/websets.ts`**: TypeScript types for Websets API

## Websets API Details

### Base URL
```
https://api.exa.ai/websets/v0
```

### Authentication
```
Header: x-api-key: YOUR_API_KEY
```

### Key Endpoints Used
| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/websets` | POST | Create a new webset with search |
| `/websets/{id}` | GET | Get webset status and progress |
| `/websets/{id}/items` | GET | List found candidates |

### Entity Types
- `person` - For finding people/candidates (used by TALIST)
- `company` - For finding companies
- `article` - For finding articles
- `research_paper` - For finding research papers

### Enrichment Formats
- `email` - Professional email addresses
- `url` - URLs (LinkedIn, GitHub profiles)
- `text` - Free-form text data
- `phone` - Phone numbers
- `date` - Dates
- `number` - Numeric values

## Using the Search

### Basic Search
Simply type a query like:
- "Senior software engineers in San Francisco"
- "Full stack developers with React experience"
- "Data scientists at tech companies"

### Advanced Filters
The search supports additional filters:
- **Location**: Filter by city or region
- **Skills**: Specific technical skills
- **Companies**: Target specific companies

### How Criteria Work
When you add skills or location filters, the system creates **criteria** that Websets uses to verify each candidate:

```typescript
criteria: [
  { description: "Has experience with React or TypeScript" },
  { description: "Located in or willing to work in San Francisco" }
]
```

Each candidate receives an evaluation (`yes`, `no`, `maybe`) with reasoning.

## API Response Format

Websets returns structured person entities that are transformed into:

```typescript
{
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  email?: string;        // From enrichment
  linkedin?: string;     // From enrichment
  github?: string;       // From enrichment
  avatar?: string;
  summary: string;
  skills: Array<{name: string; category: string}>;
  matchScore: number;    // Calculated from criteria evaluations
  tags: string[];        // From satisfied criteria
  source: 'websets';
}
```

## Customization

### Adjusting Search Parameters

Edit `/lib/api/websets.ts` in the `searchCandidates` method:

```typescript
const webset = await this.createWebset({
  search: {
    query: searchQuery,
    count: 50,  // Number of candidates to find
    entity: {
      type: 'person',  // Entity type
    },
    criteria: criteria,  // Verification criteria
  },
  enrichments: [
    { description: 'Find the professional email address', format: 'email' },
    { description: 'Find the LinkedIn profile URL', format: 'url' },
    { description: 'Find the GitHub profile URL if available', format: 'url' },
  ],
});
```

### Adding More Enrichments

You can add additional enrichments:

```typescript
enrichments: [
  { description: 'Find years of experience', format: 'number' },
  { description: 'Find current salary if available', format: 'text' },
  { description: 'Find education background', format: 'text' },
]
```

## Troubleshooting

### "Exa API key not configured"
- Check that `.env.local` exists
- Verify `EXA_API_KEY` is set correctly (not `NEXT_PUBLIC_EXA_API_KEY`)
- Restart the development server

### "Search timed out"
- Websets searches can take 30 seconds to several minutes
- The default timeout is 5 minutes
- Complex queries with many criteria take longer

### "Failed to search candidates"
- Verify your API key is valid
- Check your Exa account quota
- Review server console for detailed errors

### Getting Mock Data Instead of Real Results
- This happens automatically if the Websets API fails
- Check the toast notification for error details
- Verify your API key and network connection

## Testing

### Test with Mock Data
The app falls back to mock data if the API fails, so you can develop without an API key initially.

### Test with Real API
1. Set up your API key in `.env.local`
2. Go to `/search`
3. Enter a query like "software engineers in San Francisco"
4. Watch the progress indicator (searches can take 30s-2min)
5. Review structured results with enriched data

## Rate Limits & Quotas

Exa Websets API has usage limits based on your plan:
- Check your [dashboard](https://dashboard.exa.ai/) for current usage
- Each search creates a webset that consumes credits
- Enrichments consume additional credits

## Support

For Exa API issues:
- [Exa Documentation](https://docs.exa.ai/websets/api/overview)
- [Exa Dashboard](https://dashboard.exa.ai/)

For TALIST issues:
- Check this guide
- Review code comments
- Contact the development team
