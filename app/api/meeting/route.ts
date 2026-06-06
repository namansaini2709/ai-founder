import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

//POST: app/api/meeting/
//endpoint to create a meeting 

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { startupId, title, topic } = body;

    if (!startupId || !title || !topic) {
      return NextResponse.json(
        { error: 'startupId, title, and topic are required.' },
        { status: 400 }
      );
    }

    //verify if startup exists
    const startup = await db.startup.findUnique({
      where: { id: startupId },
    });

    if (!startup) {
      return NextResponse.json({ error: 'Startup not found.' }, { status: 404 });
    }

    //getting next meeting number
    const lastMeeting = await db.meeting.findFirst({
      where: { startupId },
      orderBy: { meetingNumber: 'desc' },
    });

    const nextMeetingNumber = lastMeeting ? lastMeeting.meetingNumber + 1 : 1;

    //create meeting
    const meeting = await db.meeting.create({
      data: {
        startupId,
        meetingNumber: nextMeetingNumber,
        title,
        topic,
      },
    });

    return NextResponse.json(
      { meetingId: meeting.id, meetingNumber: meeting.meetingNumber },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('[API Meeting] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create meeting' },
      { status: 500 }
    );
  }
}
