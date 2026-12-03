// Shared logic for the Where's Your Data check.
// Used by the page (src/pages/data.astro) and the submit function (api/wheres-your-data.js),
// so the map someone sees and the map that gets emailed always match.

export const TOOLS = {
  "Athlete content distribution": [["Socialie", "export"], ["Greenfly", "unc"], ["Teamworks Influencer", "unc"]],
  "Photo and video": [["PhotoShelter", "api"], ["Imagen", "api"], ["WSC Sports", "api"]],
  "Social management and analytics": [["Sprout Social", "gated"], ["Sprinklr", "gated"], ["Hootsuite", "api"], ["Dash Social", "api"], ["Emplifi", "gated"]],
  "Sponsorship measurement": [["Blinkfire", "gated"], ["Relo Metrics", "api"], ["Zoomph", "gated"], ["Hookit", "unc"]],
  "Stats and data feeds": [["League data feed", "unc"], ["Sportradar", "gated"], ["Genius Sports", "gated"], ["Stats Perform", "gated"], ["SportsDataIO", "gated"]],
  "Everyday tools": [["Shared drive", "everyday"], ["Spreadsheets", "everyday"], ["Email", "everyday"], ["Slack or Teams", "everyday"]],
};
export const ACC = {
  api: ["Open API", "t-api", 1, "#3fae79"],
  gated: ["API on some plans", "t-gated", 0.6, "#e0b93a"],
  export: ["Export only", "t-export", 0.4, "#5b8fd6"],
  unc: ["Not confirmed", "t-unc", 0.2, "#9aa1ad"],
};
export const ORGS = ["Pro team", "League office", "College athletic department", "Agency", "Other"];
export const DATA = ["Athletes and roster", "Sponsor contracts and deliverables", "Photos and video", "Social performance", "Players' posts", "News and fan conversation", "Fans and ticket buyers", "Schedule and stats", "Staff knowledge and docs"];
export const WHERE = ["One tool", "Several tools", "Spreadsheets", "PDFs and folders", "Someone's inbox or head"];
export const TOGETHER = ["In our tools (they connect)", "In a spreadsheet someone builds", "In a deck or report built by hand", "In a dashboard our data team runs", "In someone's head", "It doesn't. We look at each separately."];
export const REENTER = ["Never", "Monthly", "Weekly", "Daily"];
export const PLACES = ["1", "2 to 3", "4 to 6", "7 or more"];
export const MISMATCH = ["Rare for us", "We pick one", "We argue about it", "We don't usually notice"];
export const ONE = ["Yes", "No"];
export const SPEED = ["Within minutes", "Same day", "This week", "By season end"];
export const STAKE = ["Leadership loses trust", "We owe make-goods", "A renewal is at risk", "Not much"];
export const AI = ["Not yet", "People use free tools on their own", "Company accounts", "Connected to our data"];
export const HOURS = { "Under an hour": 0.75, "Half a day": 4, "A full day": 8, "More than a day": 14 };
export const FREQ = { "Weekly": 40, "Monthly": 12, "Each season or renewal": 4 };
export const ROLES = {
  "Social": { report: "weekly leadership report", qs: [["Did we deliver every sponsor post we promised this week?", "11 of 12 are live. The Sunday post for your auto partner is still in draft."], ["Which player posts drove the most reach this week?", "Three players drove most of the player reach, all using game-day photos sent Sunday night."], ["How are fans reacting to this week's news?", "Mentions roughly doubled after Tuesday's trade news. Mostly positive, with some complaints about ticket prices."]] },
  "Partnerships": { report: "sponsor recap", qs: [["Are we on track with every sponsor?", "9 of 11 partners are on track. Two are behind on social posts, and one has a signage make-good due."], ["What did our bank partner get this season?", "42 social posts against 40 promised, 3 in-venue activations, and the exposure value from your measurement tool."], ["Which renewals come up next quarter?", "Four. Two are running ahead of what was promised and two are behind."]] },
  "Comms": { report: "weekly news summary", qs: [["Which of our players were in the news this week?", "Five players: two injury updates, one community award and two trade rumors."], ["What milestones are coming up?", "Two career milestones within reach this month, plus four player birthdays."], ["What did we say the last time this came up?", "The March statement, approved by legal, with the link to the final version."]] },
  "Athletes": { report: "player engagement report", qs: [["Which players use the content we send?", "31 of 53 players posted team content this month. Eight haven't posted any this season."], ["What's coming up for each player this week?", "Three birthdays, two community appearances and one milestone within reach."], ["Which players fit this sponsor best?", "Four players already post about fitness and have audiences that match the brand."]] },
  "Operations": { report: "monthly department update", qs: [["What's on the calendar across departments this month?", "14 events, with two overlapping on the 18th."], ["Where's the latest version of the game-day playbook?", "Version 3, updated Oct 2, with the owner and the change notes."], ["Which tools are we paying for, and who uses them?", "23 tools. Five have fewer than two active users."]] },
  "Leadership": { report: "ownership or board update", qs: [["How are we doing this month, in one view?", "Social reach is up, 9 of 11 partners are on track, and ticket renewals are ahead of last year."], ["Which partnerships are at risk?", "Two, both behind on deliverables with renewals in the spring."], ["Where is staff time going?", "About a day a week across three teams goes into building reports by hand."]] },
};

const ALL_TOOLS = Object.values(TOOLS).flat().map((t) => t[0]);
const DONT = "It doesn't. We look at each separately.";

export function emptyState() {
  return { step: 0, org: "", league: "", team: "", area: "", data: [], where: {}, tools: [], other: "", together: [], reenter: "", places: "", time: "", freq: "", mismatch: "", one: "", speed: "", stake: [], ai: "" };
}

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, opts) => (opts.includes(v) ? v : "");
const pickMany = (v, opts, max) => (Array.isArray(v) ? [...new Set(v.filter((x) => opts.includes(x)))].slice(0, max || 99) : []);

// Keep only known answers. Free text is length-limited. Used on load-from-link and on the server.
export function cleanState(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const s = emptyState();
  s.org = pick(r.org, ORGS);
  s.league = str(r.league, 80);
  s.team = str(r.team, 80);
  s.area = pick(r.area, Object.keys(ROLES));
  s.data = pickMany(r.data, DATA, 4);
  if (r.where && typeof r.where === "object") s.data.forEach((d) => { s.where[d] = pickMany(r.where[d], WHERE); });
  s.tools = pickMany(r.tools, ALL_TOOLS);
  s.other = str(r.other, 200);
  s.together = pickMany(r.together, TOGETHER);
  s.reenter = pick(r.reenter, REENTER);
  s.places = pick(r.places, PLACES);
  s.time = pick(r.time, Object.keys(HOURS));
  s.freq = pick(r.freq, Object.keys(FREQ));
  s.mismatch = pick(r.mismatch, MISMATCH);
  s.one = pick(r.one, ONE);
  s.speed = pick(r.speed, SPEED);
  s.stake = pickMany(r.stake, STAKE);
  s.ai = pick(r.ai, AI);
  s.step = 4;
  return s;
}

export function roleOf(s) { return ROLES[s.area] || ROLES["Social"]; }

// Everything the results page and the email show, as plain text and numbers.
export function computeMap(s) {
  const r = roleOf(s);
  const places = new Set();
  s.data.forEach((d) => (s.where[d] || []).forEach((w) => places.add(w)));
  const toolList = [];
  Object.values(TOOLS).forEach((l) => l.forEach(([n, a]) => { if (s.tools.includes(n)) toolList.push([n, a]); }));
  const other = s.other.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 10);
  const paid = toolList.filter((t) => t[1] !== "everyday").concat(other.map((o) => [o, "unc"]));
  const score = paid.length ? Math.round((100 * paid.reduce((a, t) => a + ACC[t[1]][2], 0)) / paid.length) : null;
  const tg = s.together.length ? s.together : [DONT];
  const manual = tg.filter((t) => !/tools \(they connect\)|dashboard/.test(t));
  const meetText = tg.map((t) => t.replace(DONT, "nowhere, each is looked at separately").replace(/^In /, "in ")).join(", ");
  const totalPlaces = places.size + paid.length;
  const hours = HOURS[s.time] && FREQ[s.freq] ? Math.round(HOURS[s.time] * FREQ[s.freq]) : null;
  const headline = s.data.length
    ? `Your ${s.data.length === 1 ? "most important data lives" : s.data.length + " most important kinds of data live"} across ${places.size} kinds of places and ${paid.length} paid tool${paid.length === 1 ? "" : "s"}, and ${manual.length ? "come together " + manual.map((t) => t.replace(DONT, "nowhere at all").replace(/^In /, "in ")).join(" and ") : "come together in your own systems"}.`
    : "Add your data on step 2 to see your map.";
  const flags = [];
  if (s.mismatch === "We argue about it" || s.mismatch === "We don't usually notice") flags.push("Numbers that don't match across tools, with no single source of truth.");
  if (s.one === "Yes") flags.push("One person holds the numbers. If they're out, the report waits.");
  if (s.speed === "Within minutes" && manual.length) flags.push("You need answers in minutes, but your data comes together by hand.");
  if (s.reenter === "Weekly" || s.reenter === "Daily") flags.push(`Information is re-entered by hand ${s.reenter.toLowerCase()}, which is where errors creep in.`);
  s.stake.filter((x) => x !== "Not much").forEach((x) => flags.push(`When the ${r.report} is late or wrong: ${x.toLowerCase()}.`));
  const gated = toolList.filter((t) => t[1] === "gated").map((t) => t[0]);
  const firstStep = gated.length
    ? `Check whether your current ${gated[0]} plan includes API access. Getting your own data out may already be paid for, or may need a higher plan.`
    : places.has("Spreadsheets") || tg.some((t) => /spreadsheet/.test(t))
      ? `List every spreadsheet that feeds your ${r.report}, who updates it, and how often. That list is your real data map.`
      : "Write down the three questions leadership asks most, and which tools each answer needs.";
  const counts = {};
  paid.forEach((t) => (counts[t[1]] = (counts[t[1]] || 0) + 1));
  return { role: r, places, paid, score, tg, manual, meetText, totalPlaces, hours, headline, flags, firstStep, counts, knownTools: toolList };
}

// Map state <-> short link, so the email can link back to the full map.
export function encodeState(s) {
  const keep = { ...s };
  delete keep.step;
  const json = JSON.stringify(keep);
  const b64 = typeof btoa === "function" ? btoa(unescape(encodeURIComponent(json))) : Buffer.from(json, "utf8").toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeState(code) {
  const b64 = code.replace(/-/g, "+").replace(/_/g, "/");
  const json = typeof atob === "function" ? decodeURIComponent(escape(atob(b64))) : Buffer.from(b64, "base64").toString("utf8");
  return cleanState(JSON.parse(json));
}
