// POST /api/subscribe
// Adds an email to the Homefield newsletter list in Loops.
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   LOOPS_API_KEY   Loops API key (Settings > API). The same key the Where's Your Data check uses.
//
// Body: { email, source, website }
//   source   where the signup came from, e.g. "Homepage newsletter" or "Roster accounts guide"
//   website  honeypot field; real people leave it empty

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
const SOURCES = new Set([
  "Homepage newsletter",
  "Free tools page",
  "Audit guide",
  "Roster accounts guide",
]);

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

export async function POST(request) {
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 2000) return json(413, { ok: false });
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Bad request" });
  }
  if (body.website) return json(200, { ok: true });

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return json(400, { ok: false, error: "Invalid email" });
  const source = SOURCES.has(body.source) ? body.source : "Website";

  if (!process.env.LOOPS_API_KEY) {
    console.error("subscribe: missing LOOPS_API_KEY");
    return json(500, { ok: false });
  }

  // contacts/update creates the contact if it doesn't exist, and never overwrites a name already in Loops.
  const res = await fetch("https://app.loops.so/api/v1/contacts/update", {
    method: "PUT",
    headers: { Authorization: `Bearer ${process.env.LOOPS_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, subscribed: true, source, userGroup: "newsletter" }),
  });
  if (!res.ok) {
    console.error("subscribe loops:", res.status, (await res.text()).slice(0, 300));
    return json(502, { ok: false });
  }
  return json(200, { ok: true });
}
