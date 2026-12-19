import { connection } from "next/server";
import { addSeals, getSealedCount, MAX_TAPS } from "@/lib/packet-store";

// GET: the global "sealed" count. POST { taps: 1–6 }: add taps, rate-limited per IP.
// connection() makes GET run per request instead of being prerendered (Cache Components).

export async function GET() {
  await connection();
  try {
    return Response.json({ count: await getSealedCount() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  let taps: unknown;
  try {
    taps = (await request.json())?.taps;
  } catch {
    return Response.json({ error: "bad json" }, { status: 400 });
  }
  if (typeof taps !== "number" || !Number.isInteger(taps) || taps < 1 || taps > MAX_TAPS) {
    return Response.json({ error: `taps must be a whole number from 1 to ${MAX_TAPS}` }, { status: 400 });
  }

  // Vercel sets x-forwarded-for; its first entry is the visitor.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  try {
    const result = await addSeals(taps, ip);
    if (!result.ok) return Response.json({ error: "slow down" }, { status: 429 });
    return Response.json({ count: result.count });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
