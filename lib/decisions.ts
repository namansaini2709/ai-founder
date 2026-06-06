import { db } from './db';

export interface ExtractedDecision {
  category: string;
  decision: string;
  rationale?: string;
  keywords: string[];
}

/**
 * Extracts strategic decisions from a series of meeting messages.
 * Uses OpenAI when key is set, otherwise returns an empty array.
 */
export async function extractAndStoreDecisions(
  startupId: string,
  meetingId: string,
  messages: { role: string; content: string }[]
): Promise<ExtractedDecision[]> {
  const apiKey = process.env.OPENAI_API_KEY;
  const isPlaceholderKey = !apiKey || apiKey.includes('yourOpenAiApiKeyPlaceholderHere') || apiKey.startsWith('sk-proj-placeholder');

  if (isPlaceholderKey) {
    console.log('[Decisions] OpenAI API Key is not set or is a placeholder. Skipping decision extraction...');
    return [];
  }

  try {
    const transcriptText = messages
      .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
      .join('\n');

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
            content: `You are a strategic business analyst tool. Your job is to extract concrete, finalized board decisions from the following meeting transcript.
Do NOT extract speculation, hypothetical items, or unanswered questions. Only extract clear agreements or final statements.

Categories of decisions:
- pricing
- product
- hiring
- marketing
- fundraising
- audience
- business_model

For each decision, return:
1. category: one of the allowed categories above.
2. decision: a single sentence summarizing the decision.
3. rationale: a short sentence describing the strategic reasoning mentioned.
4. keywords: 3-5 lowercase words/tags for retrieval purposes.

Return a JSON object in this format:
{
  "decisions": [
    {
      "category": "pricing",
      "decision": "Charge Rs. 499/month",
      "rationale": "Matches college student budgets.",
      "keywords": ["pricing", "rs. 499", "monthly", "student"]
    }
  ]
}`,
          },
          {
            role: 'user',
            content: `Transcript:\n${transcriptText}`,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API responded with status ${response.status}`);
    }

    const data = await response.json();
    const parsed = JSON.parse(data.choices[0].message.content) as { decisions: ExtractedDecision[] };
    const extracted = parsed.decisions || [];

    // Save extracted decisions to database
    for (const dec of extracted) {
      // De-duplicate: check if a decision in this category with exact text already exists as active
      const existing = await db.decision.findFirst({
        where: {
          startupId,
          category: dec.category,
          decision: dec.decision,
          status: 'active',
        },
      });

      if (!existing) {
        // If there's an existing active decision in this category, we might want to mark it superseded
        // if this new decision represents an update. For simplicity, we supersede older active decisions in the same category.
        await db.decision.updateMany({
          where: {
            startupId,
            category: dec.category,
            status: 'active',
          },
          data: {
            status: 'superseded',
          },
        });

        // Store the new decision
        await db.decision.create({
          data: {
            startupId,
            meetingId,
            category: dec.category,
            decision: dec.decision,
            rationale: dec.rationale || null,
            status: 'active',
            keywords: dec.keywords || [],
          },
        });
      }
    }

    return extracted;
  } catch (error) {
    console.error('[Decisions] Error during decision extraction:', error);
    return [];
  }
}
