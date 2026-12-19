import { connectDatabase, disconnectDatabase } from '../config/db';
import { seedIfEmpty } from './seedData';

async function run() {
  try {
    await connectDatabase();
    await seedIfEmpty(true);
    console.log('[Seed] Database seeded successfully.');
  } catch (error) {
    console.error('[Seed] Failed:', error);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase();
  }
}

run();
