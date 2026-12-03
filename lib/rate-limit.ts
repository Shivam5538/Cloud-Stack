const buckets = new Map<string, number[]>();

/**
 * Sliding-window rate limiter (e.g. 5 requests per hour per key).
 */
export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 60 * 60 * 1000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);

  if (timestamps.length >= maxRequests) {
    buckets.set(key, timestamps);
    return { allowed: false, remaining: 0 };
  }

  timestamps.push(now);
  buckets.set(key, timestamps);
  return { allowed: true, remaining: maxRequests - timestamps.length };
}
