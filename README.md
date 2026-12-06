# homefieldlab.com

The Homefield Lab website, built with [Astro](https://astro.build) and deployed on Vercel.

## Where things live

| What | Where |
| --- | --- |
| Pages (home, playbooks, work with us, team, resources) | `src/pages/` |
| Shared header, footer and page shell | `src/layouts/Hf.astro` (new pages), `src/layouts/Site.astro` (free tool pages) |
| Brand fonts, colors and base styles | `src/styles/hf.css` |
| Styles for Field Notes and Resources | `src/styles/content.css` |
| Playbooks, essays and notes (one Markdown file each) | `src/content/writing/` |
| Resources (one Markdown file each) | `src/content/resources/` |
| Images, fonts, favicons, old standalone pages | `public/` |

## Add a playbook, essay or note

1. Copy any file in `src/content/writing/` and rename it. The file name becomes the URL: `my-piece.md` is published at `/writing/my-piece`.
2. Edit the details at the top (title, summary, kind, pillar, date) and write the piece below the `---` line.
3. Push. It shows up on the homepage and `/writing`, newest first.

- `draft: true` keeps a piece off the live site. Drafts still show on preview links, marked Draft, so you can review layouts while writing.
- `featured: true` puts a piece in the big navy block on the homepage.
- `series: "Product practice for sports"` adds it to that series. The series row appears on the homepage once it has three pieces.

Homepage questions live in `src/lib/faqs.ts`, and the team in `src/lib/team.ts`.

## Add a Resource

Same as a Field Note, in `src/content/resources/`. Resources start as `draft: true`, so nothing goes live until you change it to `draft: false`. The `/resources` page is not in the menu yet. Add it to `navLinks` in the pages once the first resource is published.

## Run it on your computer

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Deploy

Vercel builds the site on every push. `main` is the live site. Any other branch gets its own preview link.
