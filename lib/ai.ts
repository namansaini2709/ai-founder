import Groq from "groq-sdk";
import { ContradictionResult } from "./contradiction";
import * as dotenv from 'dotenv';

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export interface AgentResponse {
  agent: string;
  role: string;
  content: string;
}

export interface BoardroomResponse {
  agentMessages: AgentResponse[];
  extractedDecisions: any[];
}

export async function generateBoardroomResponse(
  startupContext: { name: string; description: string },
  founderMessage: string,
  relevantDecisions: any[],
  contradiction: ContradictionResult
): Promise<BoardroomResponse> {
  const prompt = `
    You are an AI Board of Directors for a startup called "${startupContext.name}".
    Startup Description: ${startupContext.description}

    Current Strategic Memory (Past Decisions):
    ${relevantDecisions.map(d => `- [Meeting #${d.meetingNumber || '?'}] ${d.category.toUpperCase()}: ${d.decision}`).join('\n')}

    Founder's Message: "${founderMessage}"

    Contradiction Status: ${contradiction.detected ? `YES - ${contradiction.reason}` : "NONE"}

    TASK:
    Generate concise responses (1-3 short paragraphs) from 5 board members:
    1. CEO (Strategy & Alignment)
    2. CTO (Technical Feasibility)
    3. CFO (Economics & Pricing)
    4. CMO (Market & Growth)
    5. Investor (Scalability & Exit)

    GUIDELINES:
    - If a contradiction is detected, the relevant agent (CFO for pricing, CEO for strategy) MUST call it out directly.
    - Mention the specific meeting number if citing memory.
    - Be professional, sharp, and strategic.
    - Do NOT repeat each other.

    RESPONSE FORMAT:
    Return ONLY a valid JSON object with this structure:
    {
      "agentMessages": [
        { "agent": "CEO", "role": "Strategy", "content": "..." },
        ...
      ],
      "extractedDecisions": [
        { "category": "...", "decision": "...", "rationale": "..." }
      ]
    }
  `;

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: "You are a boardroom simulation engine. Always output valid JSON.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    model: "llama-3.3-70b-versatile",
    response_format: { type: "json_object" },
    temperature: 0.2,
  });

  const result = JSON.parse(chatCompletion.choices[0]?.message?.content || "{}");
  
  // Ensure we add citations to the agent messages if a contradiction was detected
  if (contradiction.detected && contradiction.citations) {
    result.agentMessages = result.agentMessages.map((msg: any) => {
      // Logic: If the agent role matches the contradiction category, attach citations
      // Or just attach to the one that mentions it. For simplicity in demo, we can attach to all relevant ones.
      if (
        (contradiction.category === 'pricing' && msg.agent === 'CFO') ||
        (contradiction.category === 'audience' && msg.agent === 'CEO')
      ) {
        return { ...msg, citations: contradiction.citations };
      }
      return msg;
    });
  }

  return result as BoardroomResponse;
}
