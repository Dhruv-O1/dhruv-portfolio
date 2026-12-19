import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Global count for Packet (the tap-to-seal mascot).
// Production: Upstash Redis, added in Vercel (Storage). Vercel names the env vars either
// UPSTASH_REDIS_REST_* or KV_REST_API_*, so both are read.
// Local dev without those vars: an in-memory count, with no rate limit, so the page never breaks.

const KEY = "packet:sealed";
/** Taps one visitor can add: Packet is "delivered" after 6. */
export const MAX_TAPS = 6;

const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

const redis = url && token ? new Redis({ url, token }) : null;

// 12 taps per IP per 10 minutes: two full deliveries, enough for a real visitor, too few for a script.
const ratelimit = redis
  ? new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(12, "10 m"), prefix: "packet:rl" })
  : null;

let memoryCount = 0;

export async function getSealedCount(): Promise<number> {
  if (!redis) return memoryCount;
  return (await redis.get<number>(KEY)) ?? 0;
}

export type AddResult = { ok: true; count: number } | { ok: false; reason: "rate-limited" };

export async function addSeals(taps: number, ip: string): Promise<AddResult> {
  if (!redis || !ratelimit) {
    memoryCount += taps;
    return { ok: true, count: memoryCount };
  }
  const { success } = await ratelimit.limit(ip, { rate: taps });
  if (!success) return { ok: false, reason: "rate-limited" };
  return { ok: true, count: await redis.incrby(KEY, taps) };
}
