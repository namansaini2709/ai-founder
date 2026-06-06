import { ConflictResult } from './demo-fallback';
import { DecisionListItem } from './retrieval';

/**
 * Runs a rule-based check to detect contradictions between the founder's message
 * and retrieved prior decisions.
 */
export function detectContradiction(
  founderMessage: string,
  relevantDecisions: DecisionListItem[]
): ConflictResult {
  const normalizedMsg = founderMessage.toLowerCase();

  // Rule 1: Pricing Contradiction Check
  // e.g. "charge Rs. 2999" or custom pricing when we had Rs. 499
  const newPriceMatch = normalizedMsg.match(/(?:rs\.?|rupees|charge)\s*(\d+)/i);
  if (newPriceMatch) {
    const proposedPrice = parseInt(newPriceMatch[1], 10);
    const pricingDecision = relevantDecisions.find(d => d.category === 'pricing');

    if (pricingDecision) {
      const currentPriceMatch = pricingDecision.decision.match(/(?:rs\.?|rupees|charge)\s*(\d+)/i);
      if (currentPriceMatch) {
        const currentPrice = parseInt(currentPriceMatch[1], 10);
        if (proposedPrice !== currentPrice) {
          return {
            detected: true,
            reason: `Proposed monthly price of Rs. ${proposedPrice} conflicts with Meeting #${pricingDecision.meetingNumber} decision: "${pricingDecision.decision}".`,
            citations: [
              {
                meetingId: pricingDecision.meetingId,
                meetingNumber: pricingDecision.meetingNumber,
                decisionId: pricingDecision.id,
                label: `Meeting #${pricingDecision.meetingNumber}`,
              },
            ],
          };
        }
      }
    }
  }

  // Rule 2: Target Audience Pivot Check
  // e.g., shifting to B2B, gyms, corporate when beachhead was college students
  if (/\b(b2b|gyms|gym\s+chains|studios|enterprise|corporate)\b/i.test(normalizedMsg)) {
    const audienceDecision = relevantDecisions.find(d => 
      d.category === 'audience' && 
      (d.decision.toLowerCase().includes('students') || d.decision.toLowerCase().includes('b2c'))
    );

    if (audienceDecision) {
      return {
        detected: true,
        reason: `Proposed shift to B2B / Gyms conflicts with Meeting #${audienceDecision.meetingNumber} target market validation: "${audienceDecision.decision}".`,
        citations: [
          {
            meetingId: audienceDecision.meetingId,
            meetingNumber: audienceDecision.meetingNumber,
            decisionId: audienceDecision.id,
            label: `Meeting #${audienceDecision.meetingNumber}`,
          },
        ],
      };
    }
  }

  // Rule 3: Business Model Pivot Check
  // e.g. shifting to transaction/pay-per-workout when subscription was decided
  if (/\b(transaction|transactional|pay\s*per\s*workout|one\s*time|ad\s*hoc)\b/i.test(normalizedMsg)) {
    const modelDecision = relevantDecisions.find(d => 
      d.category === 'business_model' && d.decision.toLowerCase().includes('subscription')
    );

    if (modelDecision) {
      return {
        detected: true,
        reason: `Proposed transactional billing conflicts with Meeting #${modelDecision.meetingNumber} business model decision: "${modelDecision.decision}".`,
        citations: [
          {
            meetingId: modelDecision.meetingId,
            meetingNumber: modelDecision.meetingNumber,
            decisionId: modelDecision.id,
            label: `Meeting #${modelDecision.meetingNumber}`,
          },
        ],
      };
    }
  }

  // Default: No contradiction detected
  return {
    detected: false,
    reason: '',
    citations: [],
  };
}
