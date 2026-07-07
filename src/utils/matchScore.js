import { consultants } from '../data/consultants';

/**
 * Calculate AI Match Score between student preferences and a consultant.
 * Returns a score from 0-99.
 */
export function calculateMatchScore(preferences, consultant) {
  let score = 0;
  let maxScore = 0;

  // 1. Class Level Match (weight: 25)
  maxScore += 25;
  if (consultant.classLevels.includes(preferences.classLevel)) {
    score += 25;
  } else if (consultant.classLevels.includes("Any") || !preferences.classLevel) {
    score += 15;
  }

  // 2. Stream Match (weight: 25)
  maxScore += 25;
  if (preferences.stream) {
    const streamLower = preferences.stream.toLowerCase();
    const consultantStreams = consultant.streams.map(s => s.toLowerCase());
    if (consultantStreams.includes(streamLower) || consultantStreams.includes("any")) {
      score += 25;
    } else if (consultantStreams.some(s => streamLower.includes(s) || s.includes(streamLower))) {
      score += 15;
    }
  }

  // 3. Interest Overlap (weight: 25)
  maxScore += 25;
  if (preferences.interests && preferences.interests.length > 0) {
    const consultantInterests = consultant.interests.map(i => i.toLowerCase());
    const matchedInterests = preferences.interests.filter(interest =>
      consultantInterests.some(ci =>
        ci.includes(interest.toLowerCase()) || interest.toLowerCase().includes(ci)
      )
    );
    const overlapRatio = matchedInterests.length / preferences.interests.length;
    score += Math.round(overlapRatio * 25);
  }

  // 4. Goal Alignment (weight: 15)
  maxScore += 15;
  if (preferences.goals) {
    const goalsLower = preferences.goals.toLowerCase();
    const goalMatches = consultant.goals.filter(g =>
      goalsLower.includes(g.toLowerCase()) || g.toLowerCase().split(' ').some(word => goalsLower.includes(word))
    );
    if (goalMatches.length > 0) {
      score += Math.min(15, goalMatches.length * 5);
    }
  }

  // 5. Rating Bonus (weight: 10)
  maxScore += 10;
  score += Math.round((consultant.rating / 5) * 10);

  // Normalize to 0-99
  const normalized = Math.round((score / maxScore) * 99);

  // Add slight randomness (±3) for variety, clamp between 40-99
  const jitter = Math.floor(Math.random() * 7) - 3;
  return Math.max(40, Math.min(99, normalized + jitter));
}

/**
 * Get matched consultants sorted by AI Match Score.
 */
export function getMatchedConsultants(preferences) {
  return consultants
    .map(consultant => ({
      ...consultant,
      matchScore: calculateMatchScore(preferences, consultant)
    }))
    .sort((a, b) => b.matchScore - a.matchScore);
}
