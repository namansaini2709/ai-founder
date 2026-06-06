import { PrismaClient } from '@prisma/client';
import { seedStartupData } from '../lib/seed-helper';

const prisma = new PrismaClient();

async function main() {
  console.log('Clearing database for fresh seed...');
  await prisma.decision.deleteMany({});
  await prisma.message.deleteMany({});
  await prisma.meeting.deleteMany({});
  await prisma.startup.deleteMany({});

  console.log('Creating FitAI Startup...');
  await prisma.startup.create({
    data: {
      id: 'startup_fitai',
      name: 'FitAI',
      description: 'AI fitness coach for college students',
      industry: 'Fitness / EdTech',
    },
  });

  // Call the shared seed helper to populate meetings, messages, and decisions
  await seedStartupData('startup_fitai');
  
  console.log('Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('Seed script failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
