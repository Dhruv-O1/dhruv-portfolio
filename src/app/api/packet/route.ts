import { connection } from "next/server";
import { addHello, getHelloCount } from "@/lib/packet-store";

// GET: the global hellos count. POST: add one hello (sent once per visitor, when Packet is
// sealed), rate-limited per IP; answers with the new total, which is the visitor's number.
// connection() makes GET run per request instead of being prerendered (Cache Components).

export async function GET() {
  await connection();
  try {
    return Response.json({ count: await getHelloCount() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(request: Request) {
  // Only the site's own pages may add a hello: browsers mark requests from other sites as
  // cross-site, so another site cannot make its visitors pump the count. Old browsers without
  // Sec-Fetch-Site are let through; the rate limit still applies.
  // Modern Web Guidance: security (Fetch Metadata).
  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }
  // Vercel sets x-forwarded-for; its first entry is the visitor.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  try {
    const result = await addHello(ip);
    if (!result.ok) return Response.json({ error: "slow down" }, { status: 429 });
    return Response.json({ count: result.count });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
