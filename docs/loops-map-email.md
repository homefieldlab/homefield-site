# Loops email: "Your data map"

Published in Loops as a **transactional** email named "Your data map (Where's Your Data)".

- **Transactional ID:** `cmxb2ixtm0s040k0fupr691m7` (goes in Vercel as `LOOPS_MAP_EMAIL_ID`)
- **Sender:** Kristin at Homefield Lab, kristin@mail.homefieldlab.com
- **Reply-to:** kristin@homefieldlab.com
- **Subject:** Your data map
- **Preview text:** Where your data lives, and one thing to do this week.

`flag_2` and `flag_3` are marked optional in Loops. Every other variable is required.

The Founding Five pitch was left out on purpose: Loops doesn't allow promotional content in transactional emails.

---

Hi,

Thanks for taking the Where's Your Data check. Here's your map.

{headline}
Ownership score: {ownership}. That's how easily you can get your own data out of the {paid_tools} paid tools you use.
Your {report_name}: {hours}.
Places your data lives: {places}, counting tools, spreadsheets, folders and inboxes.

**What stood out**
{flag_1}
{flag_2}
{flag_3}

**One thing to do this week**
{first_step}

[ See your full map ] (navy button, links to {map_url})

If you'd like help bringing it all into one place, or just want to talk through your map, reply to this email. It comes straight to me.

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
| hours | 320 hours a year, about 8 work weeks (or "Not enough answers") |
| places | 7 |
| flag_1 | Numbers that don't match across tools, with no single source of truth. Falls back to "Nothing big stood out. Your data is in better shape than most." when there are no flags. |
| flag_2, flag_3 | Same style as flag_1, or an empty string |
| first_step | List every spreadsheet that feeds your sponsor recap, who updates it, and how often. |
| map_url | https://homefieldlab.com/data#m=... |
