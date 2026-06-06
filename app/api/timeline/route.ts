import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

//GET: /api/timeline?startupId=...
//endpoint for fetching all decisions for a startup
//query param: startupId (required)
//ordered by: createdAt ascending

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

    const decisions = await db.decision.findMany({
      where: { startupId },
      orderBy: { createdAt: 'asc' },
      include: {
        meeting: {
          select: {
            meetingNumber: true,
            title: true,
          },
        },
      },
    });

    return NextResponse.json(decisions);
  } catch (error: any) {
    console.error('[API Timeline] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch timeline decisions' },
      { status: 500 }
    );
  }
}
