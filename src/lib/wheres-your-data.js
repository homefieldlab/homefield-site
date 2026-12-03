// Shared logic for the Where's Your Data check.
// Used by the page (src/pages/data.astro) and the submit function (api/wheres-your-data.js),
// so the map someone sees and the map that gets emailed always match.
//
// Data access ratings come from the Sports Tech Stack Map (public vendor docs, Dec 2026).
// "unc" means we have not confirmed how data comes out, not that there is no way.

export const TOOLS = {
  "Athlete content distribution": [["Socialie", "export"], ["Greenfly", "unc"], ["Teamworks Influencer", "unc"], ["ScorePlay", "unc"]],
  "Photo and video": [["PhotoShelter", "gated"], ["ScorePlay", "unc"], ["Getty Images", "unc"], ["AP", "unc"], ["Imagen", "api"], ["WSC Sports", "gated"], ["Grabyo", "unc"]],
  "Social management and analytics": [["Sprout Social", "gated"], ["Sprinklr", "gated"], ["Hootsuite", "api"], ["Dash Social", "api"], ["Emplifi", "gated"]],
  "Sponsorship measurement": [["Blinkfire", "gated"], ["Relo Metrics", "api"], ["Zoomph", "gated"], ["Hookit", "unc"]],
  "Partnerships, fans and tickets": [["KORE", "unc"], ["Salesforce", "gated"], ["Ticketmaster", "unc"], ["SeatGeek", "unc"]],
  "Stats and data feeds": [["League data feed", "unc"], ["Sportradar", "gated"], ["Genius Sports", "gated"], ["Stats Perform", "gated"], ["SportsDataIO", "gated"]],
  "Files and everyday tools": [["Dropbox", "api"], ["Box", "api"], ["Shared drive", "everyday"], ["Spreadsheets", "everyday"], ["Email", "everyday"], ["Slack or Teams", "everyday"]],
};
// [label, css class, score weight, bar color]
export const ACC = {
  api: ["API", "t-api", 1, "#3fae79"],
  gated: ["API, by plan or approval", "t-gated", 0.6, "#e0b93a"],
  export: ["Export only", "t-export", 0.4, "#5b8fd6"],
  unc: ["Not confirmed", "t-unc", 0.2, "#9aa1ad"],
};
export const ORGS = ["Pro team", "League office", "Federation", "College athletic department", "Agency", "Other"];
export const DATA_GROUPS = {
  "Team and performance": ["Athletes and roster", "Schedule and results", "Performance stats"],
  "Content": ["Photos and video", "Graphics and design files", "Website and digital content", "Press releases and media notes"],
  "Social and fans": ["Social performance", "Players' posts", "News and fan conversation", "Fans and ticket buyers"],
  "Business": ["Sponsor contracts and deliverables", "Staff knowledge and docs"],
};
export const DATA = Object.values(DATA_GROUPS).flat();
export const DATA_MAX = 5;
export const WHERE = ["One tool", "Several tools", "Spreadsheets", "PDFs and folders", "Someone's inbox or head"];
export const TOGETHER = ["In our tools (they connect)", "In a spreadsheet someone builds", "In a deck or report built by hand", "In a dashboard our data team runs", "In someone's head", "It doesn't. We look at each separately."];
export const REENTER = ["Never", "Monthly", "Weekly", "Daily"];
export const PLACES = ["1", "2 to 3", "4 to 6", "7 or more"];
export const MISMATCH = ["Rare for us", "We pick one", "We argue about it", "We don't usually notice"];
export const ONE = ["Yes", "No"];
export const SPEED = ["Within minutes", "Same day", "This week", "By season end"];
export const AI = ["Not yet", "People use free tools on their own", "Company accounts", "Connected to our data"];
export const HOURS = { "Under an hour": 0.75, "Half a day": 4, "A full day": 8, "More than a day": 14 };
export const EVENT = "Around each game or event";
export const FREQ = { "Weekly": 40, "Monthly": 12, [EVENT]: 0, "Each season or renewal": 4 };
export const EXTERNAL = ["Sponsors", "League office", "Players and agents", "Media", "Data or analytics team"];
export const SALARY_DEFAULT = 65000;

export const ROLES = {
  "Social": {
    report: "weekly leadership report",
    stake: ["Leadership loses trust", "We owe sponsors make-goods", "Player posts go out late or wrong"],
    qs: [["Did we deliver every sponsor post we promised this week?", "11 of 12 are live. The Sunday post for your auto partner is still in draft."], ["Which player posts drove the most reach this week?", "Three players drove most of the player reach, all using game-day photos sent Sunday night."], ["How are fans reacting to this week's news?", "Mentions roughly doubled after Tuesday's trade news. Mostly positive, with some complaints about ticket prices."]],
  },
  "Partnerships": {
    report: "sponsor recap",
    stake: ["We owe make-goods", "A renewal is at risk", "Sales can't show partners their value"],
    qs: [["Are we on track with every sponsor?", "9 of 11 partners are on track. Two are behind on social posts, and one has a signage make-good due."], ["What did our bank partner get this season?", "42 social posts against 40 promised, 3 in-venue activations, and the exposure value from your measurement tool."], ["Which renewals come up next quarter?", "Four. Two are running ahead of what was promised and two are behind."]],
  },
  "Comms": {
    report: "weekly news summary",
    stake: ["Wrong numbers go public", "Media gets outdated information", "Leadership is caught off guard"],
    qs: [["Which of our players were in the news this week?", "Five players: two injury updates, one community award and two trade rumors."], ["What milestones are coming up?", "Two career milestones within reach this month, plus four player birthdays."], ["What did we say the last time this came up?", "The March statement, approved by legal, with the link to the final version."]],
  },
  "Athletes": {
    report: "player engagement report",
    stake: ["Players miss content or deadlines", "Players or agents lose trust", "Sponsor obligations slip"],
    qs: [["Which players use the content we send?", "31 of 53 players posted team content this month. Eight haven't posted any this season."], ["What's coming up for each player this week?", "Three birthdays, two community appearances and one milestone within reach."], ["Which players fit this sponsor best?", "Four players already post about fitness and have audiences that match the brand."]],
  },
  "Operations": {
    report: "monthly department update",
    stake: ["Departments double-book or miss deadlines", "Budget calls use old numbers", "Staff time gets wasted"],
    qs: [["What's on the calendar across departments this month?", "14 events, with two overlapping on the 18th."], ["Where's the latest version of the game-day playbook?", "Version 3, updated Oct 2, with the owner and the change notes."], ["Which tools are we paying for, and who uses them?", "23 tools. Five have fewer than two active users."]],
  },
  "Leadership": {
    report: "ownership or board update",
    stake: ["We decide on stale numbers", "Ownership or the board loses confidence", "A deal or renewal is at risk"],
    qs: [["How are we doing this month, in one view?", "Social reach is up, 9 of 11 partners are on track, and ticket renewals are ahead of last year."], ["Which partnerships are at risk?", "Two, both behind on deliverables with renewals in the spring."], ["Where is staff time going?", "About a day a week across three teams goes into building reports by hand."]],
  },
};
export const NOT_MUCH = "Not much";
const ALL_STAKES = [...new Set(Object.values(ROLES).flatMap((r) => r.stake)), NOT_MUCH];

// Deduplicated tool list (ScorePlay sits in two groups).
const TOOL_ACC = {};
Object.values(TOOLS).forEach((l) => l.forEach(([n, a]) => { TOOL_ACC[n] = a; }));
export const ALL_TOOLS = Object.keys(TOOL_ACC);

const DONT = "It doesn't. We look at each separately.";
export const MANUAL_PLACE = /head|PDF|Spreadsheet/;

export function emptyState() {
  return { step: 0, org: "", league: "", team: "", area: "", connects: [], data: [], where: {}, tools: [], other: "", together: [], reenter: "", places: "", time: "", freq: "", events: "", mismatch: "", one: "", speed: "", stake: [], ai: "", salary: "" };
}

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const pick = (v, opts) => (opts.includes(v) ? v : "");
const pickMany = (v, opts, max) => (Array.isArray(v) ? [...new Set(v.filter((x) => opts.includes(x)))].slice(0, max || 99) : []);
const num = (v, min, max) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n >= min && n <= max ? String(n) : ""; };

// Keep only known answers. Free text is length-limited. Used on load-from-link and on the server.
export function cleanState(raw) {
  const r = raw && typeof raw === "object" ? raw : {};
  const s = emptyState();
  s.org = pick(r.org, ORGS);
  s.league = str(r.league, 80);
  s.team = str(r.team, 80);
  s.area = pick(r.area, Object.keys(ROLES));
  s.connects = pickMany(r.connects, [...Object.keys(ROLES), ...EXTERNAL].filter((x) => x !== s.area));
  s.data = pickMany(r.data, DATA, DATA_MAX);
  if (r.where && typeof r.where === "object") s.data.forEach((d) => { s.where[d] = pickMany(r.where[d], WHERE); });
  s.tools = pickMany(r.tools, ALL_TOOLS);
  s.other = str(r.other, 200);
  s.together = pickMany(r.together, TOGETHER);
  s.reenter = pick(r.reenter, REENTER);
  s.places = pick(r.places, PLACES);
  s.time = pick(r.time, Object.keys(HOURS));
  s.freq = pick(r.freq, Object.keys(FREQ));
  s.events = num(r.events, 1, 500);
  s.mismatch = pick(r.mismatch, MISMATCH);
  s.one = pick(r.one, ONE);
  s.speed = pick(r.speed, SPEED);
  s.stake = pickMany(r.stake, ALL_STAKES);
  s.ai = pick(r.ai, AI);
  s.salary = num(r.salary, 20000, 500000);
  s.step = 4;
  return s;
}

export function roleOf(s) { return ROLES[s.area] || ROLES["Social"]; }
export function stakesFor(s) { return [...roleOf(s).stake, NOT_MUCH]; }
export function timesPerYear(s) { return s.freq === EVENT ? Number(s.events) || 0 : FREQ[s.freq] || 0; }

// Everything the results page and the email show, as plain text and numbers.
export function computeMap(s) {
  const r = roleOf(s);
  const places = new Set();
  s.data.forEach((d) => (s.where[d] || []).forEach((w) => places.add(w)));
  const toolList = s.tools.filter((n) => TOOL_ACC[n]).map((n) => [n, TOOL_ACC[n]]);
  const other = s.other.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 10);
  const paid = toolList.filter((t) => t[1] !== "everyday").concat(other.map((o) => [o, "unc"]));
  const score = paid.length ? Math.round((100 * paid.reduce((a, t) => a + ACC[t[1]][2], 0)) / paid.length) : null;
  const tg = s.together.length ? s.together : [DONT];
  const manual = tg.filter((t) => !/tools \(they connect\)|dashboard/.test(t));
  const meetText = tg.map((t) => t.replace(DONT, "nowhere, each is looked at separately").replace(/^In /, "in ")).join(", ");
  const totalPlaces = places.size + paid.length;
  const per = timesPerYear(s);
  const hours = HOURS[s.time] && per ? Math.round(HOURS[s.time] * per) : null;
  const salary = Number(s.salary) || SALARY_DEFAULT;
  const cost = hours ? Math.round((hours * salary) / 2080 / 100) * 100 : null;
  const weeks = hours ? Math.round((hours / 40) * 10) / 10 : null;
  const headline = s.data.length
    ? `Your ${s.data.length === 1 ? "most important data lives" : s.data.length + " most important kinds of data live"} across ${places.size} kinds of places and ${paid.length} paid tool${paid.length === 1 ? "" : "s"}, and ${manual.length ? "come together " + manual.map((t) => t.replace(DONT, "nowhere at all").replace(/^In /, "in ")).join(" and ") : "come together in your own systems"}.`
    : "Add your data on step 2 to see your map.";
  const flags = [];
  if (s.mismatch === "We argue about it" || s.mismatch === "We don't usually notice") flags.push("Numbers that don't match across tools, with no single source of truth.");
  if (s.one === "Yes") flags.push("One person holds the numbers. If they're out, the report waits.");
  if (s.connects.length >= 3 && manual.length) flags.push(`${s.connects.length} groups send you data or ask you for it, and it all comes together by hand.`);
  if (s.speed === "Within minutes" && manual.length) flags.push("You need answers in minutes, but your data comes together by hand.");
  if (s.reenter === "Weekly" || s.reenter === "Daily") flags.push(`Information is re-entered by hand ${s.reenter.toLowerCase()}, which is where errors creep in.`);
  s.stake.filter((x) => x !== NOT_MUCH).forEach((x) => flags.push(`When the ${r.report} is late or wrong: ${x.charAt(0).toLowerCase() + x.slice(1)}.`));
  const gated = toolList.filter((t) => t[1] === "gated").map((t) => t[0]);
  const firstStep = gated.length
    ? `Check whether your current ${gated[0]} plan lets you pull your own data by API. It may already be included, or it may need a higher plan or approval.`
    : places.has("Spreadsheets") || tg.some((t) => /spreadsheet/.test(t))
      ? `List every spreadsheet that feeds your ${r.report}, who updates it, and how often. That list is your real data map.`
      : "Write down the three questions leadership asks most, and which tools each answer needs.";
  const counts = {};
  paid.forEach((t) => (counts[t[1]] = (counts[t[1]] || 0) + 1));
  return { role: r, places, paid, score, tg, manual, meetText, totalPlaces, hours, cost, weeks, salary, per, headline, flags, firstStep, counts, knownTools: toolList };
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
