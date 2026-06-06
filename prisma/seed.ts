import { prisma } from '../lib/prisma.js'

async function main() {
  console.log('Seeding demo data (idempotent)...')

  // 1. Create or Update Startup
  const startup = await prisma.startup.upsert({
    where: { id: 'fitai-demo-id' }, // Using a fixed ID for the demo startup
    update: {},
    create: {
      id: 'fitai-demo-id',
      name: 'FitAI',
      description: 'AI fitness coach for college students',
      industry: 'HealthTech',
    },
  })

  // 2. Seed Meeting #1 - Business Model
  const m1 = await prisma.meeting.upsert({
    where: { id: 'meeting-1-id' },
    update: {},
    create: {
      id: 'meeting-1-id',
      startupId: startup.id,
      meetingNumber: 1,
      title: 'Initial Strategy Session',
      topic: 'Business Model',
      summary: 'Discussed the core business model for FitAI.',
    }
  })

  await prisma.decision.upsert({
    where: { id: 'decision-1-id' },
    update: {},
    create: {
      id: 'decision-1-id',
      startupId: startup.id,
      meetingId: m1.id,
      category: 'business_model',
      decision: 'Use a subscription model',
      rationale: 'Sustainable recurring revenue for growth.',
      keywords: ['subscription', 'revenue', 'recurring'],
    }
  })

  // 3. Seed Meeting #2 - Target Audience
  const m2 = await prisma.meeting.upsert({
    where: { id: 'meeting-2-id' },
    update: {},
    create: {
      id: 'meeting-2-id',
      startupId: startup.id,
      meetingNumber: 2,
      title: 'Market Positioning',
      topic: 'Target Audience',
      summary: 'Defined the primary target market.',
    }
  })

  await prisma.decision.upsert({
    where: { id: 'decision-2-id' },
    update: {},
    create: {
      id: 'decision-2-id',
      startupId: startup.id,
      meetingId: m2.id,
      category: 'audience',
      decision: 'Primary audience is college students',
      rationale: 'High concentration of gym users and tech-savvy individuals.',
      keywords: ['college', 'students', 'B2C'],
    }
  })

  await prisma.decision.upsert({
    where: { id: 'decision-3-id' },
    update: {},
    create: {
      id: 'decision-3-id',
      startupId: startup.id,
      meetingId: m2.id,
      category: 'audience',
      decision: 'Audience is price-sensitive',
      rationale: 'Students have limited disposable income.',
      keywords: ['price-sensitive', 'budget', 'students'],
    }
  })

  // 4. Seed Meeting #3 - Pricing
  const m3 = await prisma.meeting.upsert({
    where: { id: 'meeting-4-id' },
    update: {},
    create: {
      id: 'meeting-4-id',
      startupId: startup.id,
      meetingNumber: 3,
      title: 'Pricing Strategy',
      topic: 'Pricing',
      summary: 'Set the initial price point for the service.',
    }
  })

  await prisma.decision.upsert({
    where: { id: 'decision-4-id' },
    update: {},
    create: {
      id: 'decision-4-id',
      startupId: startup.id,
      meetingId: m3.id,
      category: 'pricing',
      decision: 'Charge Rs. 499/month',
      rationale: 'Balanced affordability for students with sustainable margins.',
      keywords: ['pricing', '499', 'monthly'],
    }
  })

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
