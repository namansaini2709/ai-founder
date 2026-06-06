import { NextResponse } from 'next/server';
import { processFounderMessage } from '@/lib/boardroom-service';

export async function POST(request: Request) {
  try {
    const { startupId, meetingId, content } = await request.json();

    if (!startupId || !meetingId || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await processFounderMessage(startupId, meetingId, content);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API Message Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to process message' }, { status: 500 });
  }
}
