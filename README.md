# Defrian Supriady - Portfolio

Personal portfolio and online resume of **Defrian Supriady**, Technical Project Manager & Delivery Lead
(enterprise software, Allegro CTRM/ETRM, Telco AdTech/MarTech, GenAI platforms).

**Live site:** https://nairfed.github.io/

## Stack

Plain static site, no build step:

- `index.html`: content and structure
- `style.css`: layout, light/dark themes, motion
- `script.js`: theme toggle, mobile menu, case-study filter, scroll reveal, contact form
- `assets/`: profile photo and resume PDF
- `404.html`, `robots.txt`, `sitemap.xml`: hosting extras

## Content edits that need a human

- **Recommendations section**: commented out in `index.html` until real quotes
  exist. To publish, fill the two cards, delete the comment wrapper, and
  renumber the sections that follow it (the note sits inside the comment).
- **Availability** in the hero snapshot says *1-month notice*; update it if wrong.
- **Timezone overlap** assumes WIB (UTC+7) working hours; recalculate if you move.

## Contact form

No backend. The form composes a `mailto:` so it works with zero infrastructure.
To use a real endpoint, point `<form action>` at Formspree/Netlify Forms and
replace the submit handler in `script.js`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Hosted free on GitHub Pages: **Settings → Pages → Deploy from a branch → `master` / `(root)`**.
Every push to `master` updates the live site within a minute or two.
