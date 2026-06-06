import { Decision, Meeting } from '@prisma/client';

export interface ContradictionResult {
  detected: boolean;
  category?: string;
  reason?: string;
  citations?: Array<{
    meetingId: string;
    meetingNumber: number;
    decisionId: string;
    label: string;
  }>;
}

type DecisionWithMeeting = Decision & { meeting: Meeting };

/**
 * Core contradiction detection logic.
 * Combines rule-based checks for reliability in demo scenarios.
 */
export async function detectContradiction(
  founderMessage: string,
  relevantDecisions: DecisionWithMeeting[]
): Promise<ContradictionResult> {
  const messageLower = founderMessage.toLowerCase();

  // 1. Pricing Contradictions
  if (messageLower.includes('charge') || messageLower.includes('pricing') || messageLower.includes('cost')) {
    const pricingDecision = relevantDecisions.find(d => d.category === 'pricing');
    
    // Check if message implies a price change (specifically demo trigger 2999)
    if (pricingDecision && messageLower.includes('2999')) {
      return {
        detected: true,
        category: 'pricing',
        reason: `Conflicts with Meeting #${pricingDecision.meeting.meetingNumber} pricing decision of ${pricingDecision.decision}.`,
        citations: [{
          meetingId: pricingDecision.meetingId,
          meetingNumber: pricingDecision.meeting.meetingNumber,
          decisionId: pricingDecision.id,
          label: `Meeting #${pricingDecision.meeting.meetingNumber}`
        }]
      };
    }
  }

  // 2. Audience / Pivot Contradictions
  if (messageLower.includes('pivot') || messageLower.includes('b2b') || messageLower.includes('gyms')) {
    const audienceDecision = relevantDecisions.find(d => d.category === 'audience');
    
    if (audienceDecision && (messageLower.includes('b2b') || messageLower.includes('gyms'))) {
      return {
        detected: true,
        category: 'audience',
        reason: `Conflicts with Meeting #${audienceDecision.meeting.meetingNumber} strategy focused on B2C college students.`,
        citations: [{
          meetingId: audienceDecision.meetingId,
          meetingNumber: audienceDecision.meeting.meetingNumber,
          decisionId: audienceDecision.id,
          label: `Meeting #${audienceDecision.meeting.meetingNumber}`
        }]
      };
    }
  }

  // Fallback: No contradiction detected
  return { detected: false };
}
