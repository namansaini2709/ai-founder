import { db } from './db';

export interface DecisionListItem {
  id: string;
  startupId: string;
  meetingId: string;
  meetingNumber: number;
  category: string;
  decision: string;
  rationale: string | null;
  status: string;
  keywords: string[];
  createdAt: Date;
}

/**
 * Deterministically retrieves and ranks the top 3 relevant decisions for a startup given a founder message query.
 */
export async function retrieveRelevantDecisions(
  startupId: string,
  queryText: string
): Promise<DecisionListItem[]> {
  const normalizedQuery = queryText.toLowerCase();

  // 1. Fetch all active decisions with their meeting numbers
  const decisions = await db.decision.findMany({
    where: {
      startupId,
      status: 'active',
    },
    include: {
      meeting: {
        select: {
          meetingNumber: true,
        },
      },
    },
  });

  // 2. Identify potential categories of interest from the query
  const queryCategories: string[] = [];
  if (/\b(charge|price|pricing|rs\.?|cost|fee|monthly|billing|tier)\b/i.test(normalizedQuery)) {
    queryCategories.push('pricing');
  }
  if (/\b(target|audience|student|gym|b2b|b2c|consumer|customer|user|market)\b/i.test(normalizedQuery)) {
    queryCategories.push('audience');
  }
  if (/\b(subscription|monetize|monetization|recurring|model|business)\b/i.test(normalizedQuery)) {
    queryCategories.push('business_model');
  }
  if (/\b(hire|hiring|recruiting|team|developer|engineer|employee)\b/i.test(normalizedQuery)) {
    queryCategories.push('hiring');
  }
  if (/\b(feature|product|app|build|coach|ai|fitness|pivot)\b/i.test(normalizedQuery)) {
    queryCategories.push('product');
  }
  if (/\b(marketing|launch|social|ads|campaign|acquisition)\b/i.test(normalizedQuery)) {
    queryCategories.push('marketing');
  }
  if (/\b(raise|funding|investor|vc|round|pitch|fundraising)\b/i.test(normalizedQuery)) {
    queryCategories.push('fundraising');
  }

  // 3. Score each decision based on criteria
  const scored = decisions.map((dec: any) => {
    let score = 0;

    // Check category match
    if (queryCategories.includes(dec.category.toLowerCase())) {
      score += 10;
    }

    // Check keyword overlap
    let keywordsList: string[] = [];
    try {
      if (Array.isArray(dec.keywords)) {
        keywordsList = dec.keywords as string[];
      } else if (typeof dec.keywords === 'string') {
        keywordsList = JSON.parse(dec.keywords);
      }
    } catch {
      keywordsList = [];
    }

    keywordsList.forEach((kw) => {
      if (normalizedQuery.includes(kw.toLowerCase())) {
        score += 3;
      }
    });

    // Check simple word overlap with decision text
    const queryWords = normalizedQuery.split(/\s+/).filter((w: string) => w.length > 3);
    const decisionWords = dec.decision.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
    
    queryWords.forEach((qw) => {
      if (decisionWords.includes(qw)) {
        score += 1;
      }
    });

    // Recency as a tie-breaker (normalize to a small value, newer is higher)
    const recencyWeight = dec.createdAt.getTime() / 1e12; // scales to 1.something
    score += recencyWeight;

    return {
      id: dec.id,
      startupId: dec.startupId,
      meetingId: dec.meetingId,
      meetingNumber: dec.meeting.meetingNumber,
      category: dec.category,
      decision: dec.decision,
      rationale: dec.rationale,
      status: dec.status,
      keywords: keywordsList,
      createdAt: dec.createdAt,
      score,
    };
  });

  // 4. Sort by score descending and return the top 3
  const sorted = scored
    .sort((a: any, b: any) => b.score - a.score)
    .map(({ score, ...item }: any) => item);

  return sorted.slice(0, 3);
}
