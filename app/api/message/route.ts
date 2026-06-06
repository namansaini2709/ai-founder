import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkDemoFallback } from '@/lib/demo-fallback';
import { retrieveRelevantDecisions } from '@/lib/retrieval';
import { detectContradiction } from '@/lib/contradiction';
import { generateBoardResponses } from '@/lib/ai';
import { extractAndStoreDecisions } from '@/lib/decisions';

//POST: app/api/message/
//endpoint to create a message 
//main action endpoint

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { startupId, meetingId, founderMessage } = body;

    if (!startupId) {
      return NextResponse.json({ error: 'startupId is required.' }, { status: 400 });
    }
    if (!meetingId) {
      return NextResponse.json({ error: 'meetingId is required.' }, { status: 400 });
    }
    if (!founderMessage) {
      return NextResponse.json({ error: 'founderMessage is required.' }, { status: 400 });
    }

    //erifying if startup and meeting exist
    const startup = await db.startup.findUnique({
      where: { id: startupId },
    });
    if (!startup) {
      return NextResponse.json({ error: 'Startup not found.' }, { status: 404 });
    }

    const meeting = await db.meeting.findUnique({
      where: { id: meetingId },
    });
    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found.' }, { status: 404 });
    }

    //store founder message in DB
    const storedFounderMessage = await db.message.create({
      data: {
        meetingId,
        role: 'founder',
        content: founderMessage,
      },
    });

    //(checking for Demo Fallbacks)
    //change later as it is only for demo
    const fallback = checkDemoFallback(founderMessage);
    if (fallback) {
      console.log(`[Message API] Demo fallback matched for query: "${founderMessage}"`);

      //storing the canned agent responses in DB
      const storedAgentMessages = [];
      for (const agentMsg of fallback.agentMessages) {
        const dbMsg = await db.message.create({
          data: {
            meetingId,
            role: 'agent',
            agentName: agentMsg.agent,
            content: agentMsg.content,
            citations: agentMsg.citations?.length
              ? JSON.stringify(agentMsg.citations)
              : undefined,
          },
        });
        storedAgentMessages.push({
          agent: agentMsg.agent,
          content: agentMsg.content,
          citations: agentMsg.citations,
        });
      }

      return NextResponse.json({
        founderMessage: {
          id: storedFounderMessage.id,
          content: storedFounderMessage.content,
        },
        conflict: fallback.conflict,
        agentMessages: storedAgentMessages,
        extractedDecisions: [],
      });
    }

    //retrieve relevant decisions
    const relevantDecisions = await retrieveRelevantDecisions(startupId, founderMessage);

    //run contradiction detection
    const conflict = detectContradiction(founderMessage, relevantDecisions);

    //generate board responses (calls OpenAI API (change later if we want to change AI model) if key is present, otherwise mock templates)
    const agentReplies = await generateBoardResponses(
      startup.name,
      startup.description,
      founderMessage,
      relevantDecisions,
      conflict
    );

    //store agent responses in DB
    const storedAgentMessages = [];
    for (const reply of agentReplies) {
      const dbMsg = await db.message.create({
        data: {
          meetingId,
          role: 'agent',
          agentName: reply.agent,
          content: reply.content,
          citations: reply.citations?.length
            ? JSON.stringify(reply.citations)
            : undefined,
        },
      });
      storedAgentMessages.push({
        agent: reply.agent,
        content: reply.content,
        citations: reply.citations,
      });
    }

    //extract any new decisions from the session (only if it wasn't a conflict and LLM is enabled)
    let extractedDecisions: any[] = [];
    if (!conflict.detected) {
      //gather all messages for this meeting transcript to analyze
      const allMessages = await db.message.findMany({
        where: { meetingId },
        orderBy: { createdAt: 'asc' },
      });

      extractedDecisions = await extractAndStoreDecisions(
        startupId,
        meetingId,
        allMessages.map((m: any) => ({ role: m.role, content: m.content }))
      );
    }

    //assemble response payload
    return NextResponse.json({
      founderMessage: {
        id: storedFounderMessage.id,
        content: storedFounderMessage.content,
      },
      conflict,
      agentMessages: storedAgentMessages,
      extractedDecisions,
    });
  } catch (error: any) {
    console.error('[API Message Orchestrator] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to process message' },
      { status: 500 }
    );
  }
}