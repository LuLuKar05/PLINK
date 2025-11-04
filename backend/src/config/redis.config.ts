import Redis from 'ioredis';
import { config } from './steam.config';

let redisClient: Redis | null = null;
let redisAvailable = true;

export const getRedisClient = (): Redis => {
  if (!redisClient && redisAvailable) {
    try {
      // Check if Redis URL is configured
      if (!config.redisUrl || config.redisUrl === 'redis://localhost:6379') {
        console.warn('⚠️  Redis is not configured. Running without cache. Demo mode will still work.');
        redisAvailable = false;
        // Return a mock Redis client
        return createMockRedis();
      }

      redisClient = new Redis(config.redisUrl, {
        password: config.redisPassword,
        retryStrategy: (times: number) => {
          if (times > 3) {
            console.warn('⚠️  Redis connection failed. Running without cache.');
            redisAvailable = false;
            return null; // Stop retrying
          }
          const delay = Math.min(times * 50, 2000);
          return delay;
        },
        maxRetriesPerRequest: 3,
        lazyConnect: true,
      });

      redisClient.on('error', (err) => {
        console.error('Redis Client Error:', err.message);
        redisAvailable = false;
      });

      redisClient.on('connect', () => {
        console.log('✅ Connected to Redis');
        redisAvailable = true;
      });

      // Try to connect
      redisClient.connect().catch(() => {
        console.warn('⚠️  Redis connection failed. Running without cache.');
        redisAvailable = false;
      });
    } catch (error) {
      console.warn('⚠️  Failed to initialize Redis. Running without cache:', error);
      redisAvailable = false;
      return createMockRedis();
    }
  }
  
  if (!redisAvailable || !redisClient) {
    return createMockRedis();
  }
  
  return redisClient;
};

// Mock Redis client for when Redis is not available
function createMockRedis(): any {
  return {
    get: async () => null,
    setex: async () => 'OK',
    del: async () => 1,
    exists: async () => 0,
    quit: async () => 'OK',
    ping: async () => 'PONG',
    on: () => {},
  };
}

export const closeRedisConnection = async (): Promise<void> => {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
  }
};
