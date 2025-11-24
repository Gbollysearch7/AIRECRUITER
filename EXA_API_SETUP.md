# Exa API Integration Guide

## Overview
TALIST now uses the Exa API for intelligent candidate search. Exa provides neural search capabilities that can find candidates across the web based on natural language queries.

## Setup Instructions

### 1. Get Your Exa API Key
1. Visit [Exa Dashboard](https://dashboard.exa.ai/)
2. Sign up or log in to your account
3. Navigate to API Keys section
4. Copy your API key

### 2. Configure Environment Variables
Open `.env.local` in the project root and add your API key:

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
                    Exa API (External)
                         ↓
                Transform & Return Results
```

### Security
- API keys are stored server-side only
- Never exposed to the client browser
- All Exa API calls go through secure Next.js API routes

### Files Involved

#### Client-Side
- **`/lib/api/exa.ts`**: Client-side wrapper that calls our API
- **`/app/search/page.tsx`**: Search interface that uses the Exa API

#### Server-Side
- **`/app/api/search/candidates/route.ts`**: Secure API endpoint
  - Validates API key
  - Builds search query from filters
  - Calls Exa API
  - Transforms results to candidate format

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
- **Experience Level**: Junior, mid-level, senior
- **Salary Range**: Expected compensation

### Example Query Building

When you search for: `"React developers in NYC"`

With filters:
- Skills: ["TypeScript", "Node.js"]
- Min Experience: 3 years

The system builds: `"React developers in NYC with skills: TypeScript, Node.js"`

## API Response Format

Exa returns results that are transformed into:

```typescript
{
  id: string;
  name: string;
  currentTitle: string;
  currentCompany: string;
  location: string;
  linkedin?: string;
  github?: string;
  summary: string;
  skills: Array<{name: string; category: string}>;
  matchScore: number; // 0-100
  // ... more fields
}
```

## Customization

### Adjusting Search Parameters

Edit `/app/api/search/candidates/route.ts`:

```typescript
const response = await fetch(`${EXA_BASE_URL}/search`, {
  // ... headers
  body: JSON.stringify({
    query: searchQuery,
    num_results: 50,           // Adjust number of results
    type: 'neural',            // 'neural' or 'keyword'
    use_autoprompt: true,      // Let Exa optimize query
    include_domains: [         // Limit to specific domains
      'linkedin.com',
      'github.com'
    ],
  }),
});
```

### Improving Data Extraction

The helper functions in `route.ts` extract candidate information:
- `extractTitle()`: Parses job titles
- `extractCompany()`: Finds company names
- `extractLocation()`: Identifies locations
- `extractSkills()`: Matches technical skills

You can enhance these to improve data quality.

## Troubleshooting

### "Exa API key not configured"
- Check that `.env.local` exists
- Verify `EXA_API_KEY` is set correctly
- Restart the development server

### "Failed to search candidates"
- Verify your API key is valid
- Check your Exa account quota
- Review browser console for detailed errors

### Getting Mock Data Instead of Real Results
- This happens automatically if the Exa API fails
- Check the toast notification for error details
- Verify your API key and network connection

## Testing

### Test with Mock Data
The app falls back to mock data if Exa API fails, so you can develop without an API key initially.

### Test with Real API
1. Set up your API key
2. Go to `/search`
3. Enter a query like "software engineers"
4. Watch the progress indicator
5. Review results

## Rate Limits & Quotas

Exa API has usage limits based on your plan:
- Check your dashboard for current usage
- Implement caching if needed
- Consider adding request throttling for production

## Next Steps

- [ ] Add caching layer (Redis/Vercel KV)
- [ ] Implement request rate limiting
- [ ] Add more sophisticated query building
- [ ] Enhance data extraction algorithms
- [ ] Create saved searches feature
- [ ] Add real-time search suggestions

## Support

For Exa API issues:
- [Exa Documentation](https://docs.exa.ai/)
- [Exa Support](https://exa.ai/support)

For TALIST issues:
- Check this guide
- Review code comments
- Contact the development team
