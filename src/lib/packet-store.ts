import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

// Global "hellos" count for Packet (the tap-to-seal mascot): one hello per visitor, added when
// they finish the 6 taps and the letter is sealed.
// Production: Upstash Redis, added in Vercel (Storage). Vercel names the env vars either
// UPSTASH_REDIS_REST_* or KV_REST_API_*, so both are read.
// Local dev without those vars: an in-memory count, with no rate limit, so the page never breaks.

const KEY = "packet:sealed";

const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;

const redis = url && token ? new Redis({ url, token }) : null;

// 5 hellos per IP per 10 minutes: the browser sends only one, but people in one office can share
// an IP. Too few for a script to pump the count.
const ratelimit = redis
  ? new Ratelimit({ redis, limiter: Ratelimit.slidingWindow(5, "10 m"), prefix: "packet:hello" })
  : null;

let memoryCount = 0;

export async function getHelloCount(): Promise<number> {
  if (!redis) return memoryCount;
  return (await redis.get<number>(KEY)) ?? 0;
}

export type AddResult = { ok: true; count: number } | { ok: false; reason: "rate-limited" };

/** Adds one hello. The new total is also this visitor's number ("hello #N"). */
export async function addHello(ip: string): Promise<AddResult> {
  if (!redis || !ratelimit) return { ok: true, count: ++memoryCount };
  const { success } = await ratelimit.limit(ip);
  if (!success) return { ok: false, reason: "rate-limited" };
  return { ok: true, count: await redis.incr(KEY) };
}
