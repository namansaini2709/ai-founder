import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { seedStartupData } from '@/lib/seed-helper';

//POST: app/api/startup/
//endpoint to create a startup 
//and seed data for it (dummy for now)

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, description, seedDemo } = body;

    if (!name || !description) {
      return NextResponse.json(
        { error: 'Name and description are required.' },
        { status: 400 }
      );
    }

    //create startup
    const startup = await db.startup.create({
      data: {
        name,
        description,
        industry: 'Fitness / Technology', //dummy for fitAI example, to be changed later
      },
    });

    if (seedDemo) {
      await seedStartupData(startup.id);
    }

    return NextResponse.json({ startupId: startup.id }, { status: 201 });
  } catch (error: any) {
    console.error('[API Startup] Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create startup' },
      { status: 500 }
    );
  }
}
