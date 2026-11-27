# homefieldlab.com

The Homefield Lab website, built with [Astro](https://astro.build) and deployed on Vercel.

## Where things live

| What | Where |
| --- | --- |
| Pages (home, how we work, field notes, resources) | `src/pages/` |
| Shared header, footer and page shell | `src/components/`, `src/layouts/Base.astro` |
| Brand fonts, colors and base styles | `src/styles/global.css` |
| Styles for Field Notes and Resources | `src/styles/content.css` |
| Field Notes (one Markdown file each) | `src/content/field-notes/` |
| Resources (one Markdown file each) | `src/content/resources/` |
| Images, fonts, favicons, old standalone pages | `public/` |

## Add a Field Note

1. Copy `src/content/field-notes/hidden-cost-of-sports-saas.md` and rename it. The file name becomes the URL: `my-note.md` is published at `/field-notes/my-note`.
2. Edit the details at the top (title, summary, tag, date) and write the note below the `---` line.
3. Push. It shows up on `/field-notes`, newest first.

Set `draft: true` at the top to keep a note off the live site while you work on it.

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
