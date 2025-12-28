import Redis from 'ioredis';

declare global {
  var redis: Redis | undefined;
}

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';

let redis: Redis;

if (process.env.NODE_ENV === 'production') {
  redis = new Redis(REDIS_URL);
} else {
  if (!global.redis) {
    global.redis = new Redis(REDIS_URL, {
      maxRetriesPerRequest: 3,
      retryStrategy: (times) => {
        if (times > 3) {
          console.log('❌ Redis connection failed after 3 retries');
          return null;
        }
        return Math.min(times * 50, 2000);
      },
    });

    global.redis.on('connect', () => {
      console.log('✅ Redis Connected Successfully');
    });

    global.redis.on('error', (err) => {
      console.log('⚠️  Redis connection error:', err.message);
    });
  }
  redis = global.redis;
}

export const cache = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redis.get(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Redis GET error:', error);
      return null;
    }
  },

  async set(key: string, value: any, expiresIn: number = 3600): Promise<void> {
    try {
      await redis.setex(key, expiresIn, JSON.stringify(value));
    } catch (error) {
      console.error('Redis SET error:', error);
    }
  },

  async del(key: string): Promise<void> {
    try {
      await redis.del(key);
    } catch (error) {
      console.error('Redis DEL error:', error);
    }
  },

  async clearPattern(pattern: string): Promise<void> {
    try {
      const keys = await redis.keys(pattern);
      if (keys.length > 0) {
        await redis.del(...keys);
      }
    } catch (error) {
      console.error('Redis CLEAR PATTERN error:', error);
    }
  },
};

export default redis;
