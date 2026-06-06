import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { name, description, industry } = await request.json();
    const startup = await prisma.startup.create({
      data: { name, description, industry },
    });
    return NextResponse.json(startup);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create startup' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const startups = await prisma.startup.findMany();
    return NextResponse.json(startups);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch startups' }, { status: 500 });
  }
}
