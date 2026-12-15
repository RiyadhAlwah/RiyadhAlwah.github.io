# 𝔸𝕓𝕦 𝔼𝕝𝕚𝕒𝕤 — Riyadh Alwah (رياض علوه)

Premium personal developer portfolio for **Riyadh Alwah (رياض علوه)**, known as **𝔸𝕓𝕦 𝔼𝕝𝕚𝕒𝕤** — a Yemeni software developer building Telegram bots, WhatsApp bots, AI integrations, API-connected systems, automation tools, and backend web applications.

Live site: **https://riyadhalwah.github.io**
GitHub: **https://github.com/RiyadhAlwah** · Telegram: **https://t.me/D_Y_4l**

## Features

- Dark premium design (black / deep navy, purple + electric blue), glassmorphism cards, smooth reveal animations
- Arabic / English toggle with full RTL support
- Dark / Light theme switcher (saved in `localStorage`)
- Live GitHub data via the GitHub REST API: public repositories, followers, following, repository list, recent public activity — no hardcoded statistics
- SEO metadata, Open Graph tags, JSON-LD structured data, custom AE favicon
- Fully responsive (mobile, tablet, desktop), no backend, no build step

## Files

```
index.html    Page structure, SEO/Open Graph metadata, JSON-LD
styles.css    Design system: themes, glassmorphism, responsive layout, RTL
app.js        Language/theme switching, skills, GitHub API integration
favicon.svg   AE logo favicon
README.md     This file
```

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Deploy to GitHub Pages

This site is designed for the user site repository **`RiyadhAlwah.github.io`**, which serves at https://riyadhalwah.github.io — separate from the profile repository `RiyadhAlwah/RiyadhAlwah`, which is not touched.

1. Create a public repository named exactly `RiyadhAlwah.github.io`.
2. Upload `index.html`, `styles.css`, `app.js`, `favicon.svg`, and `README.md` to the repository root (branch `main`).
3. In the repository: **Settings → Pages → Source: Deploy from a branch → Branch: `main`, Folder: `/ (root)` → Save**.
4. Wait 1–2 minutes, then open https://riyadhalwah.github.io

No build step or extra configuration is required; all paths are relative.

## Notes

- GitHub statistics and repositories load live from `api.github.com` (unauthenticated, subject to GitHub's public rate limits). If the API is unreachable, the page links to the GitHub profile instead of showing invented numbers.
- Contributions graph is not embedded because GitHub's REST API does not expose it without authentication; the GitHub Activity section shows recent public events instead.
