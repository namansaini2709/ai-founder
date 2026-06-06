import { ConflictResult, AgentMessage, Citation } from './demo-fallback';
import { DecisionListItem } from './retrieval';

/**
 * Interface for the structured response from LLM
 */
export interface GenerateBoardResponse {
  agentMessages: AgentMessage[];
}

/**
 * Main function to generate board replies. If OPENAI_API_KEY is not configured or is a placeholder,
 * it returns high-quality, category-specific mock board responses.
 */
export async function generateBoardResponses(
  startupName: string,
  startupDescription: string,
  founderMessage: string,
  relevantDecisions: DecisionListItem[],
  conflict: ConflictResult
): Promise<AgentMessage[]> {
  const apiKey = process.env.OPENAI_API_KEY;
  const isPlaceholderKey = !apiKey || apiKey.includes('yourOpenAiApiKeyPlaceholderHere') || apiKey.startsWith('sk-proj-placeholder');

  if (isPlaceholderKey) {
    console.log('[AI] OpenAI API Key is not set or is a placeholder. Using template-based mock generator...');
    return getMockBoardResponses(founderMessage, relevantDecisions, conflict);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `You are the AI Board of Directors for a startup named "${startupName}" (${startupDescription}). 
You must generate concise boardroom responses from the following 5 board members:
1. CEO (Focuses on alignment, strategy, beachhead markets)
2. CTO (Focuses on technical implementation, cost, complexity)
3. CFO (Focuses on pricing, economics, unit viability)
4. CMO (Focuses on market positioning, user acquisition, growth)
5. Investor (Focuses on scalability, margins, defense, long-term exit)

Guidelines:
- Each agent message must be 1 to 3 short paragraphs.
- Keep the tone professional, strategic, and direct.
- Check the provided contradiction result: ${JSON.stringify(conflict)}.
- If a contradiction is detected (conflict.detected is true), the relevant agents (specifically CFO for pricing, CEO for audience/strategy) MUST challenge the founder directly and refer to the decision being violated.
- You must include citations where appropriate. A citation must map EXACTLY to one of these retrieved decisions: ${JSON.stringify(relevantDecisions.map(d => ({ id: d.id, meetingNumber: d.meetingNumber, decision: d.decision, category: d.category })))}.
- Return a JSON object with this exact structure:
{
  "agentMessages": [
    {
      "agent": "CEO" | "CTO" | "CFO" | "CMO" | "Investor",
      "content": "Message content here...",
      "citations": [
        {
          "meetingId": "string",
          "meetingNumber": number,
          "decisionId": "string",
          "label": "Meeting #X"
        }
      ]
    }
  ]
}
Ensure you return all 5 board members.`,
          },
          {
            role: 'user',
            content: `Founder says: "${founderMessage}"`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API responded with status ${response.status}`);
    }

    const data = await response.json();
    const resultText = data.choices[0].message.content;
    const parsed = JSON.parse(resultText) as GenerateBoardResponse;
    return parsed.agentMessages;
  } catch (error) {
    console.error('[AI] OpenAI error, falling back to mock generator:', error);
    return getMockBoardResponses(founderMessage, relevantDecisions, conflict);
  }
}

/**
 * Generates rich mock board responses when OpenAI is unavailable or key is placeholder.
 */
function getMockBoardResponses(
  founderMessage: string,
  relevantDecisions: DecisionListItem[],
  conflict: ConflictResult
): AgentMessage[] {
  const normMsg = founderMessage.toLowerCase();
  
  // If we detected a pricing contradiction
  if (conflict.detected && conflict.citations.some(c => c.decisionId === 'startup_fitai_decision_3')) {
    const citation = conflict.citations[0];
    return [
      {
        agent: 'CFO',
        content: `Wait a second. In Meeting #3 we aligned on charging Rs. 499/month because college students are our primary target. Shifting to Rs. 2999/month is a 500% increase that will shut out our core beachhead market completely. What financial metrics justify this change?`,
        citations: [citation],
      },
      {
        agent: 'CEO',
        content: `I agree with the CFO. If college students are our target audience (which we validated in Meeting #2), pricing the app at Rs. 2999/month is going to kill our top-of-funnel student signups. We need massive user volume first.`,
        citations: [
          {
            meetingId: 'startup_fitai_meeting_2',
            meetingNumber: 2,
            decisionId: 'startup_fitai_decision_2b',
            label: 'Meeting #2',
          },
        ],
      },
      {
        agent: 'CMO',
        content: `Marketing an app at Rs. 499/month is highly viable—it is less than the cost of one fancy coffee. At Rs. 2999/month, we are competing with high-end gym memberships, not casual lifestyle apps. This ruins our beachhead launch plan.`,
        citations: [citation],
      },
      {
        agent: 'CTO',
        content: `From a systems perspective, whether we charge Rs. 499 or Rs. 2999 does not affect the codebase complexity. However, if this change implies we need to build premium, high-touch features to justify the high price point, my roadmap is going to double in size.`,
        citations: [],
      },
      {
        agent: 'Investor',
        content: `I understand the desire for higher margins, but standard SaaS metrics support locking in high user volumes in a beachhead before extracting larger ARPU. Let's keep the pricing at Rs. 499/month for now and revisit in six months.`,
        citations: [citation],
      },
    ];
  }

  // If we detected an audience contradiction (B2B gyms)
  if (conflict.detected && conflict.citations.some(c => c.decisionId === 'startup_fitai_decision_2a')) {
    const citation = conflict.citations[0];
    return [
      {
        agent: 'CEO',
        content: `This is a fundamental pivot. In Meeting #2 we explicitly chose college students as our initial beachhead because enterprise gym sales cycles take 12-18 months to close. Moving to B2B gyms throws away our rapid-growth, high-density distribution plan. why are we abandoning college students?`,
        citations: [citation],
      },
      {
        agent: 'Investor',
        content: `I backed FitAI because of the direct-to-consumer viral potential on campus. Shifting to B2B gyms turns us into an enterprise sales company, which requires different hiring, longer sales cycles, and a higher cost of acquisition. I am highly skeptical of a B2B pivot at this stage.`,
        citations: [citation],
      },
      {
        agent: 'CMO',
        content: `Our entire brand, logo, and marketing strategy are tailored around price-sensitive college students. A B2B gym pivot means throwing away all existing marketing assets and messaging. We have no relationships with gym owners.`,
        citations: [
          {
            meetingId: 'startup_fitai_meeting_2',
            meetingNumber: 2,
            decisionId: 'startup_fitai_decision_2b',
            label: 'Meeting #2',
          },
        ],
      },
      {
        agent: 'CTO',
        content: `Selling to gym owners means we need to build complex B2B features: check-in integrations, member management, and admin dashboards. This will require a complete refactoring of our simple mobile app architecture.`,
        citations: [],
      },
      {
        agent: 'CFO',
        content: `A subscription model targeting students (Rs. 499/month) has very low operational overhead. Transitioning to selling B2B enterprise software to gyms changes our cash flow profile and increases initial setup costs significantly.`,
        citations: [
          {
            meetingId: 'startup_fitai_meeting_1',
            meetingNumber: 1,
            decisionId: 'startup_fitai_decision_1',
            label: 'Meeting #1',
          },
        ],
      },
    ];
  }

  // Default replies for general non-contradictory prompts
  return [
    {
      agent: 'CEO',
      content: `That is an interesting suggestion regarding "${founderMessage}". Let's evaluate how this fits into our core target audience of college students and whether it accelerates our launch timelines.`,
      citations: [],
    },
    {
      agent: 'CFO',
      content: `Any new initiatives must keep our cash burn low. We should assess if this proposed change fits within our subscription model budget or requires additional funding.`,
      citations: [],
    },
    {
      agent: 'CTO',
      content: `I need to look at the engineering effort. If we prioritize this, we will have to push back the core fitness tracker feature on the roadmap.`,
      citations: [],
    },
    {
      agent: 'CMO',
      content: `From a marketing perspective, college students will respond best if this feels social and low-barrier. Let's make sure we can launch this with minimal friction.`,
      citations: [],
    },
    {
      agent: 'Investor',
      content: `Let's make sure we stay focused on our core product. We shouldn't get distracted by side features until we hit a clear retention milestone.`,
      citations: [],
    },
  ];
}
