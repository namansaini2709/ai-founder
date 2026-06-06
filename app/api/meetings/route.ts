import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

//GET: /api/meetings?startupId=...
//endpoint to fetch all meetings for a startup
//query param startupId reqd
//ordered by: meetingNumber asc

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const startupId = searchParams.get('startupId');

    if (!startupId) {
      return NextResponse.json(
        { error: 'startupId query parameter is required.' },
        { status: 400 }
      );
    }

    const meetings = await db.meeting.findMany({
      where: { startupId },
      orderBy: { meetingNumber: 'asc' },
    });

    return NextResponse.json(meetings);
  } catch (error: any) {
    console.error('[API Meetings List] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch meetings' },
      { status: 500 }
    );
  }
}
