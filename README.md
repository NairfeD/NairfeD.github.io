# Defrian Supriady — Portfolio

Personal portfolio and online resume of **Defrian Supriady**, Technical Project Manager & Delivery Lead
(enterprise software, Allegro CTRM/ETRM, Telco AdTech/MarTech, GenAI platforms).

**Live site:** https://nairfed.github.io/myporto/

## Stack

Plain static site, no build step:

- `index.html` — content and structure
- `style.css` — layout, light/dark themes, motion
- `script.js` — theme toggle, mobile menu, case-study filter, scroll reveal, contact buttons
- `assets/` — profile photo and resume PDF

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

Hosted free on GitHub Pages: **Settings → Pages → Deploy from a branch → `master` / `(root)`**.
Every push to `master` updates the live site within a minute or two.
