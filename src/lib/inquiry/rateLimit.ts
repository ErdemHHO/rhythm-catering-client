/**
 * Sliding-window rate limit per client IP, kept in server memory.
 * Serverless instances keep their memory between requests while warm, so this
 * stops bursts from one visitor; it is not a global, cross-instance quota.
 */
export const INQUIRY_LIMIT = 3;
export const INQUIRY_WINDOW_MS = 60_000;

const hits = new Map<string, number[]>();

export type RateLimitResult = { allowed: true } | { allowed: false; retryAfterSeconds: number };

export function checkRateLimit(key: string, now = Date.now(), limit = INQUIRY_LIMIT, windowMs = INQUIRY_WINDOW_MS): RateLimitResult {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000)) };
  }
  recent.push(now);
  hits.set(key, recent);

  // Keep memory bounded: drop clients whose window has fully expired.
  if (hits.size > 5000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return { allowed: true };
}

/** Best-effort client IP from proxy headers (Vercel sets x-forwarded-for). */
export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
