/**
 * Small in-memory rate limiter. Counts are kept per server instance, so on
 * serverless hosting treat it as a first line of defence, not a hard cap.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_TRACKED = 5000;

const hits = new Map<string, { count: number; resetAt: number }>();

export function isRateLimited(
  request: Request,
  scope: string,
  limit = 5
): boolean {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();

  if (hits.size >= MAX_TRACKED) {
    for (const [k, v] of hits) {
      if (v.resetAt <= now) hits.delete(k);
    }
    if (hits.size >= MAX_TRACKED) hits.clear();
  }

  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > limit;
}
