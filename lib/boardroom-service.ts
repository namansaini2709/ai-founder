import { prisma } from './prisma';
import { detectContradiction } from './contradiction';
import { generateBoardroomResponse } from './ai';

export async function processFounderMessage(
  startupId: string,
  meetingId: string,
  content: string
) {
  // 1. Store founder message
  const founderMessage = await prisma.message.create({
    data: {
      meetingId,
      role: 'founder',
      content,
    },
  });

  // 2. Load startup context and decisions
  const startup = await prisma.startup.findUnique({
    where: { id: startupId },
    include: {
      decisions: {
        where: { status: 'active' },
        include: { meeting: true }
      }
    }
  });

  if (!startup) throw new Error('Startup not found');

  // 3. Detect contradiction
  const contradiction = await detectContradiction(content, startup.decisions as any);

  // 4. Generate AI responses
  const aiResult = await generateBoardroomResponse(
    { name: startup.name, description: startup.description },
    content,
    startup.decisions.map(d => ({ ...d, meetingNumber: d.meeting.meetingNumber })),
    contradiction
  );

  // 5. Store agent messages
  const storedAgentMessages = await Promise.all(
    aiResult.agentMessages.map((msg: any) =>
      prisma.message.create({
        data: {
          meetingId,
          role: 'agent',
          agentName: msg.agent,
          content: msg.content,
          citations: msg.citations || null,
        },
      })
    )
  );

  // 6. Store extracted decisions with supersede logic
  if (aiResult.extractedDecisions && aiResult.extractedDecisions.length > 0) {
    for (const decision of aiResult.extractedDecisions) {
      // Deactivate previous active decisions in the same category
      await prisma.decision.updateMany({
        where: {
          startupId,
          category: decision.category,
          status: 'active'
        },
        data: {
          status: 'superseded'
        }
      });

      // Create new active decision
      await prisma.decision.create({
        data: {
          startupId,
          meetingId,
          category: decision.category,
          decision: decision.decision,
          rationale: decision.rationale,
          status: 'active',
        },
      });
    }
  }

  return {
    founderMessage,
    conflict: contradiction,
    agentMessages: storedAgentMessages,
  };
}
