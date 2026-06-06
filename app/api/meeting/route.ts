import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { startupId, title, topic, meetingNumber } = await request.json();
    const meeting = await prisma.meeting.create({
      data: { startupId, title, topic, meetingNumber },
    });
    return NextResponse.json(meeting);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create meeting' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startupId = searchParams.get('startupId');

  if (!startupId) return NextResponse.json({ error: 'startupId is required' }, { status: 400 });

  try {
    const meetings = await prisma.meeting.findMany({
      where: { startupId },
      orderBy: { meetingNumber: 'desc' },
    });
    return NextResponse.json(meetings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch meetings' }, { status: 500 });
  }
}
