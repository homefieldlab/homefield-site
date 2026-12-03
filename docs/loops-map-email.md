# Loops email: "Your data map"

Create this in Loops as a **transactional** email (Transactional > New). Paste the copy below and insert each `{variable}` with Loops' data variable button, using the exact names shown. Mark `flag_2` and `flag_3` as optional, since some people get fewer flags.

After you publish it, copy its **Transactional ID** into Vercel as `LOOPS_MAP_EMAIL_ID`.

**From:** Kristin Adams, kristin@homefieldlab.com
**Reply-to:** kristin@homefieldlab.com
**Subject:** Your data map
**Preview text:** Where your data lives, and one thing to do this week.

---

Hi,

Thanks for taking the Where's Your Data check. Here's your map.

**{headline}**

- **Ownership score:** {ownership}. That's how easily you can get your own data out of the {paid_tools} paid tools you use.
- **Your {report_name}:** {hours}.
- **Places your data lives:** {places}, counting tools, spreadsheets, folders and inboxes.

**What stood out**
- {flag_1}
- {flag_2}
- {flag_3}

**One thing to do this week**
{first_step}

[See your full map]({map_url})

This winter I'm setting up Team Data Hub free for five teams, in exchange for honest feedback. It puts your data in one place you own and connects it to your AI. If you'd like to be one of the five, or just want to talk through your map, reply to this email. It comes straight to me.

Kristin Adams
Principal, Homefield Lab
homefieldlab.com

---

## Variables the site sends

| Variable | Example |
| --- | --- |
| headline | Your 2 most important kinds of data live across 3 kinds of places and 4 paid tools, and come together in a spreadsheet someone builds. |
| ownership | 50% (or "Not enough answers") |
| paid_tools | 4 |
| report_name | sponsor recap |
| hours | 320 hours a year (or "Not enough answers") |
| places | 7 |
| flag_1, flag_2, flag_3 | Numbers that don't match across tools, with no single source of truth. (can be empty) |
| first_step | List every spreadsheet that feeds your sponsor recap, who updates it, and how often. |
| map_url | https://homefieldlab.com/data#m=... |

If someone gets no flags at all, the "What stood out" bullets will be empty. That's rare, since it takes picking the calmest answer on every question.
