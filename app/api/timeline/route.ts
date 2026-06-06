import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const startupId = searchParams.get('startupId');

  if (!startupId) return NextResponse.json({ error: 'startupId is required' }, { status: 400 });

  try {
    const decisions = await prisma.decision.findMany({
      where: { startupId },
      include: {
        meeting: {
          select: { meetingNumber: true, title: true }
        }
      },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(decisions);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch timeline' }, { status: 500 });
  }
}
