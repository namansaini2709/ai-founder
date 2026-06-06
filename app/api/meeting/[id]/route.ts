import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

//GET: /api/meeting/:id
//endpoint to fetch a sinlge meeting by ID
//query param: id (required)
//includes: messages and decisions

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: meetingId } = await params;

    if (!meetingId) {
      return NextResponse.json(
        { error: 'Meeting ID is required.' },
        { status: 400 }
      );
    }

    const meeting = await db.meeting.findUnique({
      where: { id: meetingId },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
        decisions: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!meeting) {
      return NextResponse.json({ error: 'Meeting not found.' }, { status: 404 });
    }

    return NextResponse.json(meeting);
  } catch (error: any) {
    console.error('[API Meeting Detail] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch meeting details' },
      { status: 500 }
    );
  }
}
