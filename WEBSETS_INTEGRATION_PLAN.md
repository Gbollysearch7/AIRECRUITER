# Websets API Integration Plan

## Overview
Replace the current Exa API implementation with Websets API for better candidate recruitment with structured data, verification, and async processing.

## Key Differences: Exa API vs Websets API

### Current Exa API
- **Synchronous**: Immediate results
- **Unstructured**: Returns web pages as text
- **Manual parsing**: We extract candidate data ourselves
- **No verification**: No quality guarantees

### Websets API
- **Asynchronous**: Operations run in background with webhooks
- **Structured**: Returns typed entities (Person, Company)
- **Auto-verified**: Each result has verification with reasoning
- **Enrichments**: Additional data extraction (email, phone, etc.)
- **Monitoring**: Scheduled searches for ongoing discovery

## Architecture Design

### 1. API Endpoints We'll Use

#### Create Webset + Initial Search
```
POST /websets/v0/websets
```
- Creates a container for candidates
- Can include initial search query
- Returns webset ID for tracking

#### List Webset Items (Candidates)
```
GET /websets/v0/websets/{webset}/items
```
- Retrieves found candidates
- Supports pagination with cursor
- Returns structured Person entities

#### Webhook Events
```
POST /websets/v0/webhooks
```
- `webset.search.completed` - Search finished
- `webset.item.created` - New candidate found
- `webset.item.enriched` - Enrichment completed

### 2. Data Flow

```
User enters search query
    ↓
Create Webset with search
    ↓
Webset runs async (status: running)
    ↓
Poll or use webhooks for completion
    ↓
Retrieve WebsetItems (candidates)
    ↓
Transform to our Candidate type
    ↓
Display in UI
```

### 3. TypeScript Types

#### WebsetItem Response Structure
```typescript
{
  id: string;
  object: "webset_item";
  source: "search" | "import";
  sourceId: string;
  websetId: string;
  properties: {
    type: "person";
    url: string;
    description: string;
    person: {
      name: string;
      location: string;
      position: string;
      company: {
        name: string;
        location: string;
      };
      pictureUrl: string;
    };
  };
  evaluations: [{
    criterion: string;
    reasoning: string;
    satisfied: "yes" | "no" | "maybe";
    references: [];
  }];
  enrichments: [{
    object: "enrichment_result";
    status: "pending" | "completed";
    format: "text" | "email" | "phone" | "url";
    result: string[];
    reasoning: string;
    enrichmentId: string;
  }];
  createdAt: string;
  updatedAt: string;
}
```

### 4. Implementation Strategy

#### Option A: Replace Completely
- Remove existing Exa API
- Use only Websets API
- **Pros**: Cleaner, better data quality
- **Cons**: Async complexity, learning curve

#### Option B: Hybrid Approach
- Keep Exa API for quick demos
- Use Websets for production searches
- **Pros**: Flexibility, fallback option
- **Cons**: More code to maintain

**Decision: Option A (Replace Completely)**
- Better long-term solution
- Forces us to handle async properly
- Higher quality candidate data

### 5. Handling Async Operations

#### Polling Strategy (Simple)
```typescript
async function waitForWebsetCompletion(websetId: string) {
  let status = 'running';
  while (status === 'running') {
    await sleep(2000); // Poll every 2 seconds
    const webset = await getWebset(websetId);
    status = webset.status;
  }
  return status;
}
```

#### Webhook Strategy (Production)
- Create Next.js API route: `/api/webhooks/exa`
- Register webhook URL with Exa
- Update UI when webhook received
- **Better for production, requires deployment**

**Decision: Start with Polling, add Webhooks later**

### 6. State Management Updates

Current Zustand store needs:
- `websetId` - Track active webset
- `websetStatus` - Track search progress
- `searchProgress` - Show % completion

### 7. UI/UX Considerations

#### Loading States
- "Creating search..." (Creating webset)
- "Finding candidates... 45% complete" (Show progress)
- "Analyzing results..." (Verification)

#### Progress Indicators
- WebsetSearch has `progress` object:
  ```typescript
  {
    found: 123,
    analyzed: 123,
    completion: 50, // percentage
    timeLeft: 123 // seconds
  }
  ```

### 8. Enrichments for Candidates

Can add enrichments to get:
- Email addresses
- Phone numbers
- LinkedIn profiles
- GitHub profiles
- Years of experience
- Education details

Example enrichment:
```typescript
{
  description: "Find the professional email address for this person",
  format: "email"
}
```

## Implementation Steps

1. ✅ Research Websets API
2. ⏳ Create TypeScript types
3. ⏳ Build Websets API client
4. ⏳ Update search store
5. ⏳ Modify search page UI
6. ⏳ Add polling mechanism
7. ⏳ Test with real searches
8. 🔮 (Future) Add webhook support
9. 🔮 (Future) Add enrichments
10. 🔮 (Future) Add monitoring for ongoing searches

## API Key Configuration

Same API key as Exa API:
```
NEXT_PUBLIC_EXA_API_KEY=your_key_here
```

Base URL:
```
https://api.exa.ai/websets/v0
```

## Expected Benefits

1. **Better Data Quality**: Structured Person entities vs raw text
2. **Verification**: Each candidate verified against criteria
3. **Enrichments**: Auto-extract contact info
4. **Scalability**: Async processing handles large searches
5. **Monitoring**: Set up recurring searches for new candidates
