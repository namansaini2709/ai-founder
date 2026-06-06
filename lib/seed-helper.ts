import { db } from './db';

/**
 * Deterministically seeds the demo data (Meeting 1, 2, 3 and Decisions) for FitAI.
 */
export async function seedStartupData(startupId: string) {
  // Clear any existing meetings/decisions for this startup
  await db.decision.deleteMany({ where: { startupId } });
  await db.message.deleteMany({
    where: {
      meeting: {
        startupId,
      },
    },
  });
  await db.meeting.deleteMany({ where: { startupId } });

  console.log(`[Seed Helper] Seeding data for startup: ${startupId}...`);

  // Meeting 1
  const meeting1 = await db.meeting.create({
    data: {
      id: `${startupId}_meeting_1`,
      startupId,
      meetingNumber: 1,
      title: 'Boardroom Session 1: Business Model Definition',
      topic: 'Business Model',
      summary: 'Agreed on utilizing a subscription model over transactional payments to ensure predictable recurring revenue and fit student budgeting habits.',
    },
  });

  await db.message.createMany({
    data: [
      {
        meetingId: meeting1.id,
        role: 'founder',
        content: 'How should we structure our monetization? Should we do subscription or pay-per-workout transaction pricing?',
      },
      {
        meetingId: meeting1.id,
        role: 'agent',
        agentName: 'CEO',
        content: 'We should use a subscription model. It aligns with standard fitness habits and ensures predictable, recurring revenue for our cash-flow planning.',
      },
      {
        meetingId: meeting1.id,
        role: 'agent',
        agentName: 'CFO',
        content: 'I agree with the CEO. A transaction-based model would introduce too much volatility. A monthly subscription model matches college student budgets and yields a predictable Lifetime Value (LTV).',
      },
      {
        meetingId: meeting1.id,
        role: 'agent',
        agentName: 'Investor',
        content: 'Subscription is the right call for venture scale. Let\'s commit to a recurring model.',
      },
    ],
  });

  await db.decision.create({
    data: {
      id: `${startupId}_decision_1`,
      startupId,
      meetingId: meeting1.id,
      category: 'business_model',
      decision: 'Use a subscription model',
      rationale: 'Ensures predictable recurring revenue and matches student budgeting patterns.',
      status: 'active',
      keywords: ['subscription', 'recurring', 'monetization', 'revenue'],
    },
  });

  // Meeting 2
  const meeting2 = await db.meeting.create({
    data: {
      id: `${startupId}_meeting_2`,
      startupId,
      meetingNumber: 2,
      title: 'Boardroom Session 2: Target Market Validation',
      topic: 'Target Audience',
      summary: 'Validated college students as the primary initial beachhead market, acknowledging they are highly price-sensitive but highly social.',
    },
  });

  await db.message.createMany({
    data: [
      {
        meetingId: meeting2.id,
        role: 'founder',
        content: 'Should we sell FitAI to gym chains first, or go direct to consumer by targeting college students?',
      },
      {
        meetingId: meeting2.id,
        role: 'agent',
        agentName: 'CEO',
        content: 'Our beachhead must be direct-to-consumer targeting college students. Gym chains take 12-18 months to close. Students are early adopters and can go viral overnight on campus.',
      },
      {
        meetingId: meeting2.id,
        role: 'agent',
        agentName: 'CMO',
        content: 'I agree, but we must remember that college students are extremely price-sensitive. Our messaging and packaging need to reflect their tight budgets.',
      },
      {
        meetingId: meeting2.id,
        role: 'agent',
        agentName: 'Investor',
        content: 'Focusing on college students gives us a clean, dense population to dominate. Keep it direct-to-consumer, but make sure the pricing model respects their low disposable income.',
      },
    ],
  });

  await db.decision.create({
    data: {
      id: `${startupId}_decision_2a`,
      startupId,
      meetingId: meeting2.id,
      category: 'audience',
      decision: 'Primary audience is college students',
      rationale: 'Direct-to-consumer targeting is faster than gym enterprise sales cycles, and students offer high viral potential.',
      status: 'active',
      keywords: ['college students', 'beachhead', 'target market', 'audience'],
    },
  });

  await db.decision.create({
    data: {
      id: `${startupId}_decision_2b`,
      startupId,
      meetingId: meeting2.id,
      category: 'audience',
      decision: 'Audience is price-sensitive',
      rationale: 'College students have very limited disposable income, so pricing must remain low and highly accessible.',
      status: 'active',
      keywords: ['price-sensitive', 'pricing', 'disposable income', 'budget'],
    },
  });

  // Meeting 3
  const meeting3 = await db.meeting.create({
    data: {
      id: `${startupId}_meeting_3`,
      startupId,
      meetingNumber: 3,
      title: 'Boardroom Session 3: Pricing Strategy Alignment',
      topic: 'Pricing',
      summary: 'Agreed on setting the price at Rs. 499/month to maximize adoption among the price-sensitive student target audience.',
    },
  });

  await db.message.createMany({
    data: [
      {
        meetingId: meeting3.id,
        role: 'founder',
        content: 'What monthly fee should we launch with for our subscription model?',
      },
      {
        meetingId: meeting3.id,
        role: 'agent',
        agentName: 'CFO',
        content: 'Given that college students are price-sensitive, we must launch at an affordable price point. I propose Rs. 499/month. That matches the cost of one or two streaming accounts and won\'t trigger subscription fatigue.',
      },
      {
        meetingId: meeting3.id,
        role: 'agent',
        agentName: 'CMO',
        content: 'Rs. 499/month is extremely easy to market. We can position it as less than a single fast-food meal or coffee run. This fits student wallets.',
      },
      {
        meetingId: meeting3.id,
        role: 'agent',
        agentName: 'CEO',
        content: 'Let\'s align on Rs. 499/month. We need high initial adoption. We can introduce higher premium tiers later as we scale.',
      },
    ],
  });

  await db.decision.create({
    data: {
      id: `${startupId}_decision_3`,
      startupId,
      meetingId: meeting3.id,
      category: 'pricing',
      decision: 'Charge Rs. 499/month',
      rationale: 'Ensures affordability and high volume adoption within the price-sensitive student cohort.',
      status: 'active',
      keywords: ['pricing', 'Rs. 499', 'monthly', 'fee', 'charge'],
    },
  });

  console.log(`[Seed Helper] Seeding completed for ${startupId}.`);
}
