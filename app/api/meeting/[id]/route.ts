import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const meeting = await prisma.meeting.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' }
        },
        decisions: true
      }
    });

    if (!meeting) return NextResponse.json({ error: 'Meeting not found' }, { status: 404 });

    return NextResponse.json(meeting);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch meeting' }, { status: 500 });
  }
}
