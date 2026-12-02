import "server-only";

/**
 * Minimal fixed-window, in-memory rate limiter for a single-instance deployment.
 * For multiple replicas, replace with a shared store (e.g. Redis) or enforce the
 * limit at the reverse proxy (see deploy/nginx/site.conf.template).
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? 5);
const buckets = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(key: string, now = Date.now()): boolean {
  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    if (buckets.size > 10_000) pruneExpired(now);
    return false;
  }
  bucket.count += 1;
  return bucket.count > MAX_REQUESTS;
}

function pruneExpired(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}
