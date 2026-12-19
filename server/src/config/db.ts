import mongoose from 'mongoose';
import { env } from './env';

export let isMongoConnected = false;

/**
 * Connects to MongoDB when MONGODB_URI is provided.
 * If omitted in development, the server runs using the built-in in-memory store
 * so local development and testing work immediately with zero external dependencies.
 */
export async function connectDatabase(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    isMongoConnected = true;
    return;
  }

  if (!env.mongodbUri || env.useInMemoryDb) {
    if (env.nodeEnv === 'production' && !env.mongodbUri) {
      throw new Error('MONGODB_URI must be set in production');
    }
    isMongoConnected = false;
    console.log('[DB] Running with built-in in-memory data store (set MONGODB_URI for MongoDB)');
    return;
  }

  try {
    await mongoose.connect(env.mongodbUri);
    isMongoConnected = true;
    console.log('[DB] Connected to MongoDB');
  } catch (err) {
    if (env.nodeEnv !== 'production') {
      isMongoConnected = false;
      console.warn('[DB] MongoDB connection failed; falling back to in-memory data store');
      return;
    }
    throw err;
  }
}

export async function disconnectDatabase(): Promise<void> {
  if (isMongoConnected) {
    await mongoose.disconnect();
    isMongoConnected = false;
  }
}
