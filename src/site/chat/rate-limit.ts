/**
 * In-memory abuse guard, no database. One container serves the site, so a
 * process-local map is the whole truth; a restart forgets old buckets, which
 * is acceptable for a personal site.
 */

export const CHAT_LIMITS = {
  /** Questions one visitor may ask in a short burst window. */
  burstMax: 12,
  burstWindowMs: 10 * 60_000,
  /** Questions one visitor may ask per day. */
  dailyMax: 60,
  dailyWindowMs: 24 * 60 * 60_000,
  /** Questions the whole site answers per hour: caps the API bill. */
  siteHourlyMax: 400,
  siteWindowMs: 60 * 60_000,
  /** Answers a single visitor may stream at the same time. */
  concurrentPerVisitor: 2,
} as const;

export type RateLimitVerdict =
  | { allowed: true; release: () => void }
  | { allowed: false; scope: "visitor" | "site"; retryAfterSeconds: number };

const visitorHits = new Map<string, number[]>();
const visitorActive = new Map<string, number>();
let siteHits: number[] = [];
let lastSweep = 0;

function prune(hits: number[], now: number, windowMs: number): number[] {
  return hits.filter((time) => now - time < windowMs);
}

function retryAfter(hits: number[], now: number, windowMs: number): number {
  const oldest = hits[0] ?? now;
  return Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
}

function sweep(now: number): void {
  if (now - lastSweep < CHAT_LIMITS.burstWindowMs) {
    return;
  }
  lastSweep = now;
  for (const [visitor, hits] of visitorHits) {
    const kept = prune(hits, now, CHAT_LIMITS.dailyWindowMs);
    if (kept.length === 0) {
      visitorHits.delete(visitor);
    } else {
      visitorHits.set(visitor, kept);
    }
  }
}

export function takeChatSlot(
  visitor: string,
  now = Date.now(),
): RateLimitVerdict {
  sweep(now);

  siteHits = prune(siteHits, now, CHAT_LIMITS.siteWindowMs);
  if (siteHits.length >= CHAT_LIMITS.siteHourlyMax) {
    return {
      allowed: false,
      scope: "site",
      retryAfterSeconds: retryAfter(siteHits, now, CHAT_LIMITS.siteWindowMs),
    };
  }

  const daily = prune(
    visitorHits.get(visitor) ?? [],
    now,
    CHAT_LIMITS.dailyWindowMs,
  );
  const burst = prune(daily, now, CHAT_LIMITS.burstWindowMs);
  if (daily.length >= CHAT_LIMITS.dailyMax) {
    return {
      allowed: false,
      scope: "visitor",
      retryAfterSeconds: retryAfter(daily, now, CHAT_LIMITS.dailyWindowMs),
    };
  }
  if (burst.length >= CHAT_LIMITS.burstMax) {
    return {
      allowed: false,
      scope: "visitor",
      retryAfterSeconds: retryAfter(burst, now, CHAT_LIMITS.burstWindowMs),
    };
  }
  const active = visitorActive.get(visitor) ?? 0;
  if (active >= CHAT_LIMITS.concurrentPerVisitor) {
    return { allowed: false, scope: "visitor", retryAfterSeconds: 5 };
  }

  daily.push(now);
  visitorHits.set(visitor, daily);
  siteHits.push(now);
  visitorActive.set(visitor, active + 1);

  let released = false;
  return {
    allowed: true,
    release: (): void => {
      if (released) {
        return;
      }
      released = true;
      const current = (visitorActive.get(visitor) ?? 1) - 1;
      if (current <= 0) {
        visitorActive.delete(visitor);
      } else {
        visitorActive.set(visitor, current);
      }
    },
  };
}

/** Test hook: forget every bucket. */
export function resetChatLimits(): void {
  visitorHits.clear();
  visitorActive.clear();
  siteHits = [];
  lastSweep = 0;
}
