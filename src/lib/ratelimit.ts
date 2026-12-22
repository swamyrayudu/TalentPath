import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redisUrl = process.env.UPSTASH_REDIS_REST_URL2 || process.env.UPSTASH_REDIS_REST_URL1;
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN2 || process.env.UPSTASH_REDIS_REST_TOKEN1;

/**
 * Compiler Rate Limiter
 * 
 * Limits each user to 5 compile requests per 30-second sliding window.
 * Uses Upstash Redis with sliding window algorithm for accurate rate limiting.
 * 
 * When the limit is exceeded, the API returns a 429 (Too Many Requests) response.
 * The window resets automatically after 30 seconds.
 * 
 * Returns null if Redis env vars are not configured (rate limiting disabled).
 */
export const compilerRateLimiter = redisUrl && redisToken
  ? new Ratelimit({
      redis: new Redis({ url: redisUrl, token: redisToken }),
      limiter: Ratelimit.slidingWindow(5, '30 s'),
      analytics: true,
      prefix: 'ratelimit:compiler',
    })
  : null;

const LIMIT = 5;
const WINDOW_MS = 30_000;
const REDIS_RETRY_MS = 10 * 60_000;

const recentRuns = new Map<string, number[]>();
let redisDownUntil = 0;

/** Same limit, counted in this process only. */
function limitInMemory(identifier: string) {
  const now = Date.now();
  for (const [key, times] of recentRuns) {
    if (times[times.length - 1] <= now - WINDOW_MS) recentRuns.delete(key);
  }
  const times = (recentRuns.get(identifier) ?? []).filter((t) => t > now - WINDOW_MS);
  const success = times.length < LIMIT;
  if (success) times.push(now);
  recentRuns.set(identifier, times);
  return { success, remaining: LIMIT - times.length, reset: times[0] + WINDOW_MS };
}

/**
 * Check the compiler limit. If Redis cannot be reached, the limit is counted
 * in memory instead, so a Redis outage does not take the compiler down.
 */
export async function limitCompile(identifier: string) {
  if (!compilerRateLimiter) return null;
  if (Date.now() < redisDownUntil) return limitInMemory(identifier);
  try {
    return await compilerRateLimiter.limit(identifier);
  } catch (error) {
    console.error('[RateLimit] Redis unreachable, counting in memory:', error);
    redisDownUntil = Date.now() + REDIS_RETRY_MS;
    return limitInMemory(identifier);
  }
}
