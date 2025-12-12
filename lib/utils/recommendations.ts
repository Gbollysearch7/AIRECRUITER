import { Candidate } from '@/lib/types/candidate';
import { RecommendationProfile, CandidateRecommendation } from '@/lib/stores/useRecommendationsStore';

/**
 * AI-powered candidate recommendation engine
 * Scores candidates based on job requirements and learned preferences
 */

interface ScoringWeights {
  skillMatch: number;
  experienceMatch: number;
  locationMatch: number;
  companyPreference: number;
  titlePreference: number;
  interactionHistory: number;
}

const DEFAULT_WEIGHTS: ScoringWeights = {
  skillMatch: 0.35,
  experienceMatch: 0.20,
  locationMatch: 0.15,
  companyPreference: 0.10,
  titlePreference: 0.10,
  interactionHistory: 0.10,
};

/**
 * Calculate skill match score
 */
function calculateSkillMatchScore(
  candidateSkills: string[],
  requiredSkills: string[],
  preferredSkills: string[]
): { score: number; matchedSkills: string[] } {
  const normalizedCandidateSkills = candidateSkills.map((s) => s.toLowerCase());
  const matchedRequired: string[] = [];
  const matchedPreferred: string[] = [];

  // Check required skills
  requiredSkills.forEach((skill) => {
    const normalized = skill.toLowerCase();
    if (normalizedCandidateSkills.some((cs) => cs.includes(normalized) || normalized.includes(cs))) {
      matchedRequired.push(skill);
    }
  });

  // Check preferred skills
  preferredSkills.forEach((skill) => {
    const normalized = skill.toLowerCase();
    if (normalizedCandidateSkills.some((cs) => cs.includes(normalized) || normalized.includes(cs))) {
      matchedPreferred.push(skill);
    }
  });

  const requiredScore = requiredSkills.length > 0
    ? (matchedRequired.length / requiredSkills.length) * 0.7
    : 0.7;

  const preferredScore = preferredSkills.length > 0
    ? (matchedPreferred.length / preferredSkills.length) * 0.3
    : 0.3;

  return {
    score: requiredScore + preferredScore,
    matchedSkills: [...matchedRequired, ...matchedPreferred],
  };
}

/**
 * Calculate experience level match
 */
function calculateExperienceScore(
  candidateTitle: string,
  targetLevel: RecommendationProfile['experienceLevel']
): number {
  if (!targetLevel) return 0.5;

  const title = candidateTitle.toLowerCase();

  const levelPatterns: Record<string, RegExp[]> = {
    entry: [/junior/i, /entry/i, /associate/i, /intern/i, /graduate/i],
    mid: [/mid/i, /\bii\b/i, /\b2\b/, /software engineer(?!\s+(i|ii|iii|lead|senior|principal|staff))/i],
    senior: [/senior/i, /sr\./i, /\biii\b/i, /\b3\b/],
    lead: [/lead/i, /principal/i, /staff/i, /architect/i],
    executive: [/director/i, /vp/i, /head/i, /chief/i, /cto/i, /ceo/i, /founder/i],
  };

  const levelHierarchy = ['entry', 'mid', 'senior', 'lead', 'executive'];
  const targetIndex = levelHierarchy.indexOf(targetLevel);

  // Detect candidate level
  let candidateLevel = 'mid'; // default
  for (const [level, patterns] of Object.entries(levelPatterns)) {
    if (patterns.some((p) => p.test(title))) {
      candidateLevel = level;
      break;
    }
  }

  const candidateIndex = levelHierarchy.indexOf(candidateLevel);
  const difference = Math.abs(targetIndex - candidateIndex);

  // Score based on how close the levels are
  const scores = [1.0, 0.75, 0.5, 0.25, 0.1];
  return scores[difference] || 0.1;
}

/**
 * Calculate location match score
 */
function calculateLocationScore(
  candidateLocation: string,
  targetLocation: string | undefined,
  remotePreference: RecommendationProfile['remotePreference']
): number {
  if (!targetLocation || remotePreference === 'any') return 0.8;

  const candidateLoc = candidateLocation.toLowerCase();
  const targetLoc = targetLocation.toLowerCase();

  // Check for remote indicators in candidate location
  const isRemote = /remote|anywhere|global|distributed/i.test(candidateLoc);

  if (remotePreference === 'remote' && isRemote) return 1.0;
  if (remotePreference === 'remote' && !isRemote) return 0.5;

  // Check for location match
  if (candidateLoc.includes(targetLoc) || targetLoc.includes(candidateLoc)) {
    return 1.0;
  }

  // Check for same country/region
  const locations = {
    us: ['united states', 'usa', 'us', 'america', 'new york', 'san francisco', 'seattle', 'austin', 'chicago', 'los angeles', 'boston'],
    uk: ['united kingdom', 'uk', 'london', 'manchester', 'birmingham', 'england', 'scotland'],
    eu: ['europe', 'germany', 'france', 'netherlands', 'spain', 'italy', 'berlin', 'paris', 'amsterdam'],
    asia: ['asia', 'singapore', 'india', 'japan', 'china', 'hong kong', 'tokyo', 'bangalore', 'mumbai'],
  };

  for (const region of Object.values(locations)) {
    const candidateInRegion = region.some((loc) => candidateLoc.includes(loc));
    const targetInRegion = region.some((loc) => targetLoc.includes(loc));
    if (candidateInRegion && targetInRegion) return 0.7;
  }

  return 0.3;
}

/**
 * Calculate preference match based on learned preferences
 */
function calculatePreferenceScore(
  candidate: Candidate,
  profile: RecommendationProfile
): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0.5;

  // Company preference
  if (profile.preferredCompanies.length > 0) {
    const companyMatch = profile.preferredCompanies.some(
      (c) => candidate.company.toLowerCase().includes(c.toLowerCase())
    );
    if (companyMatch) {
      score += 0.2;
      reasons.push(`Works at a company you've shown interest in`);
    }
  }

  // Title preference
  if (profile.preferredTitles.length > 0) {
    const titleMatch = profile.preferredTitles.some(
      (t) => candidate.title.toLowerCase().includes(t.toLowerCase())
    );
    if (titleMatch) {
      score += 0.2;
      reasons.push(`Has a role type you've preferred`);
    }
  }

  // Interaction history
  if (profile.likedCandidateIds.includes(candidate.id)) {
    score += 0.3;
    reasons.push('Previously liked');
  }
  if (profile.savedCandidateIds.includes(candidate.id)) {
    score += 0.2;
    reasons.push('Already saved');
  }
  if (profile.dislikedCandidateIds.includes(candidate.id)) {
    score -= 0.5;
    reasons.push('Previously passed');
  }

  return { score: Math.max(0, Math.min(1, score)), reasons };
}

/**
 * Generate reasons for the recommendation
 */
function generateReasons(
  candidate: Candidate,
  profile: RecommendationProfile,
  matchedSkills: string[]
): string[] {
  const reasons: string[] = [];

  // Skill-based reasons
  if (matchedSkills.length > 0) {
    const topSkills = matchedSkills.slice(0, 3).join(', ');
    reasons.push(`Matches ${matchedSkills.length} required skills: ${topSkills}`);
  }

  // Experience-based reasons
  if (profile.experienceLevel) {
    const levelMap = {
      entry: 'Entry-level',
      mid: 'Mid-level',
      senior: 'Senior',
      lead: 'Lead/Principal',
      executive: 'Executive',
    };
    reasons.push(`${levelMap[profile.experienceLevel]} experience preferred`);
  }

  // Location-based reasons
  if (profile.location) {
    reasons.push(`Located in or near ${profile.location}`);
  }

  // High match score
  if (candidate.matchScore >= 80) {
    reasons.push('High overall profile match');
  }

  return reasons.slice(0, 4); // Max 4 reasons
}

/**
 * Score and rank candidates based on the recommendation profile
 */
export function generateRecommendations(
  candidates: Candidate[],
  profile: RecommendationProfile,
  weights: ScoringWeights = DEFAULT_WEIGHTS
): CandidateRecommendation[] {
  const recommendations: CandidateRecommendation[] = [];

  for (const candidate of candidates) {
    // Skip disliked candidates (unless they want to see them)
    // We still include them but with lower scores

    const candidateSkills = candidate.skills.map((s) => s.name);

    // Calculate individual scores
    const skillResult = calculateSkillMatchScore(
      candidateSkills,
      profile.requiredSkills,
      profile.preferredSkills
    );

    const experienceScore = calculateExperienceScore(
      candidate.title,
      profile.experienceLevel
    );

    const locationScore = calculateLocationScore(
      candidate.location,
      profile.location,
      profile.remotePreference
    );

    const preferenceResult = calculatePreferenceScore(candidate, profile);

    // Calculate weighted total score
    const totalScore =
      skillResult.score * weights.skillMatch +
      experienceScore * weights.experienceMatch +
      locationScore * weights.locationMatch +
      preferenceResult.score * (weights.companyPreference + weights.titlePreference + weights.interactionHistory);

    // Generate matched criteria
    const matchedCriteria: string[] = [];
    if (skillResult.score >= 0.7) matchedCriteria.push('Strong skill match');
    if (experienceScore >= 0.75) matchedCriteria.push('Experience level match');
    if (locationScore >= 0.7) matchedCriteria.push('Location preference');

    // Generate reasons
    const reasons = [
      ...preferenceResult.reasons,
      ...generateReasons(candidate, profile, skillResult.matchedSkills),
    ].filter((r, i, arr) => arr.indexOf(r) === i).slice(0, 5);

    recommendations.push({
      candidate,
      score: Math.round(totalScore * 100),
      reasons,
      matchedSkills: skillResult.matchedSkills,
      matchedCriteria,
    });
  }

  // Sort by score descending
  return recommendations.sort((a, b) => b.score - a.score);
}

/**
 * Get top N recommendations
 */
export function getTopRecommendations(
  candidates: Candidate[],
  profile: RecommendationProfile,
  limit: number = 10
): CandidateRecommendation[] {
  const all = generateRecommendations(candidates, profile);
  return all.slice(0, limit);
}

/**
 * Filter out candidates that have been interacted with
 */
export function getNewRecommendations(
  candidates: Candidate[],
  profile: RecommendationProfile,
  limit: number = 10
): CandidateRecommendation[] {
  const interactedIds = new Set([
    ...profile.likedCandidateIds,
    ...profile.dislikedCandidateIds,
    ...profile.savedCandidateIds,
  ]);

  const newCandidates = candidates.filter((c) => !interactedIds.has(c.id));
  return getTopRecommendations(newCandidates, profile, limit);
}
