// POST /api/wheres-your-data
// Saves a Where's Your Data submission to Attio and emails the person their map through Loops.
//
// Environment variables (set in Vercel > Project > Settings > Environment Variables):
//   ATTIO_API_KEY        Attio access token (Workspace settings > Developers)
//   LOOPS_API_KEY        Loops API key (Settings > API)
//   LOOPS_MAP_EMAIL_ID   ID of the "Your data map" transactional email in Loops
//   SITE_URL             optional, defaults to https://homefieldlab.com
//
// The email is built only from the fixed answer options, never from free text,
// so the form can't be used to send made-up messages from our domain.

import { createHash } from "node:crypto";
import { cleanState, computeMap, encodeState } from "../src/lib/wheres-your-data.js";

const ATTIO = "https://api.attio.com/v2";
const LIST = "wheres_your_data";
const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

async function attio(path, method, body) {
  const res = await fetch(ATTIO + path, {
    method,
    headers: { Authorization: `Bearer ${process.env.ATTIO_API_KEY}`, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Attio ${method} ${path} ${res.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

// Find the person by email, or create them. Never overwrites the name of someone already in Attio.
async function findOrCreatePerson(email, name) {
  const found = await attio("/objects/people/records/query", "POST", { filter: { email_addresses: email }, limit: 1 });
  if (found.data && found.data[0]) return found.data[0].id.record_id;
  const values = { email_addresses: [email] };
  if (name) {
    const [first, ...rest] = name.split(/\s+/);
    values.name = [{ first_name: first, last_name: rest.join(" "), full_name: name }];
  }
  const created = await attio("/objects/people/records", "POST", { data: { values } });
  return created.data.id.record_id;
}

function answersText(s) {
  const lines = [
    ["Org type", s.org], ["Team", s.team], ["League or sport", s.league], ["Area", s.area], ["Trades data with", s.connects.join(", ")],
    ["Data", s.data.map((d) => `${d} (${(s.where[d] || []).join(", ") || "not sure"})`).join("; ")],
    ["Tools", s.tools.join(", ")], ["Other tools", s.other],
    ["Comes together", s.together.join(", ")], ["Re-entered by hand", s.reenter], ["Places pulled for report", s.places],
    ["Time per report", s.time], ["How often", s.freq + (s.freq === "Around each game or event" && s.events ? ` (${s.events} a year)` : "")], ["When numbers don't match", s.mismatch],
    ["One person holds the numbers", s.one], ["Needs answers", s.speed], ["When the report is late or wrong", s.stake.join(", ")], ["AI use", s.ai],
  ];
  return lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
}

async function saveToAttio(email, name, s, m) {
  const recordId = await findOrCreatePerson(email, name);
  const values = {
    submitted_at: new Date().toISOString(),
    team_name: s.team,
    org_type: s.org,
    league: s.league,
    area: s.area,
    trades_data_with: s.connects.join(", "),
    data_types: s.data.join(", "),
    tools: [...s.tools, ...s.other.split(",").map((x) => x.trim()).filter(Boolean)].join(", "),
    comes_together: s.together.join(", "),
    places_count: m.totalPlaces,
    ai_use: s.ai,
    risk_flags: m.flags.join("\n"),
    all_answers: answersText(s),
  };
  if (m.score !== null) values.ownership_score = m.score;
  if (m.hours !== null) { values.report_hours = m.hours; values.report_cost = m.cost; }
  Object.keys(values).forEach((k) => { if (values[k] === "") delete values[k]; });
  // Adds them to the list, or updates their entry if they've taken the check before.
  // Stage is left for you to set in Attio, so a retake never resets it.
  await attio(`/lists/${LIST}/entries`, "PUT", { data: { parent_record_id: recordId, parent_object: "people", entry_values: values } });
}

async function loops(path, method, body, extraHeaders = {}) {
  const res = await fetch("https://app.loops.so/api/v1" + path, {
    method,
    headers: { Authorization: `Bearer ${process.env.LOOPS_API_KEY}`, "Content-Type": "application/json", ...extraHeaders },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  // 409 = this exact map was already sent to this address today. Treat as sent.
  if (!res.ok && res.status !== 409) throw new Error(`Loops ${path} ${res.status}: ${text.slice(0, 300)}`);
}

async function sendMap(email, s, m, optin, name) {
  const site = (process.env.SITE_URL || "https://homefieldlab.com").replace(/\/$/, "");
  const code = encodeState(s);
  const day = new Date().toISOString().slice(0, 10);
  const key = createHash("sha256").update(`${email}|${code}|${day}`).digest("hex").slice(0, 64);
  const flag = (i) => m.flags[i] || "";
  await loops("/transactional", "POST", {
    transactionalId: process.env.LOOPS_MAP_EMAIL_ID,
    email,
    dataVariables: {
      headline: m.headline,
      ownership: m.score === null ? "Not enough answers" : `${m.score}%`,
      paid_tools: m.paid.length,
      hours: m.hours === null ? "Not enough answers" : `${m.hours.toLocaleString("en-US")} hours a year, about ${m.weeks} work weeks`,
      report_name: m.role.report,
      places: m.totalPlaces,
      // flag_1 is required in Loops; flag_2 and flag_3 are optional, so "" is fine there.
      flag_1: m.flags[0] || "Nothing big stood out. Your data is in better shape than most.",
      flag_2: flag(1),
      flag_3: flag(2),
      first_step: m.firstStep,
      map_url: `${site}/data#m=${code}`,
    },
  }, { "Idempotency-Key": key });
  // Only people who ticked the box join the mailing list.
  if (optin) {
    const first = (name || "").split(/\s+/)[0] || "";
    await loops("/contacts/update", "PUT", { email, firstName: first, subscribed: true, source: "Where's Your Data", userGroup: "wheres-your-data" });
  }
}

export async function POST(request) {
  let body;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return json(413, { ok: false });
    body = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "Bad request" });
  }
  // Honeypot: real people never fill the hidden "website" field.
  if (body.website) return json(200, { ok: true });

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return json(400, { ok: false, error: "Invalid email" });
  const name = String(body.name || "").trim().replace(/\s+/g, " ").slice(0, 80);
  const s = cleanState(body.answers);
  const m = computeMap(s);

  if (!process.env.LOOPS_API_KEY || !process.env.LOOPS_MAP_EMAIL_ID || !process.env.ATTIO_API_KEY) {
    console.error("wheres-your-data: missing environment variables");
    return json(500, { ok: false });
  }

  // Run both. The email matters most to the person, so only a failed email counts as a failure.
  const [attioResult, loopsResult] = await Promise.allSettled([
    saveToAttio(email, name, s, m),
    sendMap(email, s, m, Boolean(body.optin), name),
  ]);
  if (attioResult.status === "rejected") console.error("wheres-your-data attio:", attioResult.reason);
  if (loopsResult.status === "rejected") {
    console.error("wheres-your-data loops:", loopsResult.reason);
    return json(502, { ok: false });
  }
  return json(200, { ok: true });
}
