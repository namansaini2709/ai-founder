export interface Citation {
  meetingId: string;
  meetingNumber: number;
  decisionId: string;
  label: string;
}

export interface ConflictResult {
  detected: boolean;
  reason: string;
  citations: Citation[];
}

export interface AgentMessage {
  agent: string;
  content: string;
  citations: Citation[];
}

export interface DemoFallbackPayload {
  conflict: ConflictResult;
  agentMessages: AgentMessage[];
}

/**
 * Checks if the content matches one of the two demo prompts and returns the canned responses.
 * Returns null if no match is found.
 */
export function checkDemoFallback(content: string): DemoFallbackPayload | null {
  const clean = content.trim().toLowerCase().replace(/['"’]/g, '');

  // Demo Prompt 1: Let's charge Rs. 2999/month.
  if (clean.includes('lets charge rs') && (clean.includes('2999') || clean.includes('2999/month'))) {
    return {
      conflict: {
        detected: true,
        reason: 'Conflicts with Meeting #3 pricing decision of Rs. 499/month for a price-sensitive student audience.',
        citations: [
          {
            meetingId: 'startup_fitai_meeting_3',
            meetingNumber: 3,
            decisionId: 'startup_fitai_decision_3',
            label: 'Meeting #3'
          }
        ]
      },
      agentMessages: [
        {
          agent: 'CFO',
          content: 'In Meeting #3 we aligned on Rs. 499/month because college students were our primary audience. Charging Rs. 2999/month represents a 500% pricing increase that will decimate our student beachhead. What is the financial justification for this?',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_3',
              meetingNumber: 3,
              decisionId: 'startup_fitai_decision_3',
              label: 'Meeting #3'
            }
          ]
        },
        {
          agent: 'CEO',
          content: 'I agree with the CFO. College students are our primary target market, and they are extremely price-sensitive. A pricing structure of Rs. 2999/month directly contradicts our target market strategy.',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_2',
              meetingNumber: 2,
              decisionId: 'startup_fitai_decision_2b',
              label: 'Meeting #2'
            }
          ]
        },
        {
          agent: 'CMO',
          content: 'Yes, our entire brand positioning is built around affordability. Rs. 499/month was easy to pitch as "less than a fast-food meal". At Rs. 2999, we lose that core hook.',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_3',
              meetingNumber: 3,
              decisionId: 'startup_fitai_decision_3',
              label: 'Meeting #3'
            }
          ]
        }
      ]
    };
  }

  // Demo Prompt 2: Let's pivot to B2B gyms.
  if (clean.includes('lets pivot to b2b gyms') || clean.includes('lets pivot to b2b') || clean.includes('pivot to b2b gym')) {
    return {
      conflict: {
        detected: true,
        reason: 'Conflicts with Meeting #2 decision to focus on direct-to-consumer college students as the primary beachhead market.',
        citations: [
          {
            meetingId: 'startup_fitai_meeting_2',
            meetingNumber: 2,
            decisionId: 'startup_fitai_decision_2a',
            label: 'Meeting #2'
          }
        ]
      },
      agentMessages: [
        {
          agent: 'CEO',
          content: 'In Meeting #2, we agreed our beachhead must be direct-to-consumer targeting college students because enterprise gym sales cycles take 12-18 months. Pivoting to B2B gyms throws away our viral growth model.',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_2',
              meetingNumber: 2,
              decisionId: 'startup_fitai_decision_2a',
              label: 'Meeting #2'
            }
          ]
        },
        {
          agent: 'Investor',
          content: 'I\'m highly skeptical of a B2B gym pivot at this stage. We chose college students to establish a dense, active user base quickly. Selling to B2B gyms requires a totally different enterprise sales force and longer sales cycles. Why change now?',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_2',
              meetingNumber: 2,
              decisionId: 'startup_fitai_decision_2a',
              label: 'Meeting #2'
            }
          ]
        },
        {
          agent: 'CMO',
          content: 'A B2B pivot changes our target audience completely from price-sensitive students to gym owners. We would have to scrap all student-focused marketing campaigns.',
          citations: [
            {
              meetingId: 'startup_fitai_meeting_2',
              meetingNumber: 2,
              decisionId: 'startup_fitai_decision_2b',
              label: 'Meeting #2'
            }
          ]
        }
      ]
    };
  }

  return null;
}
