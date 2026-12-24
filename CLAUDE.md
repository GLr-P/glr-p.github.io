# App hub: code notes

Static page, no dependencies. `apps.mjs` (content) + `build.mjs` (template) write `index.html`; never edit `index.html` by hand.
Pushing to main publishes to https://glr-p.github.io (GitHub Pages, repo root).

- New app: icon (160 px webp or svg) and screenshot (1200 px wide webp) in `img/`, an entry in `apps.mjs`, `node build.mjs`, push.
- `repo` + `asset` on an entry lets `releases.js` find the newest release file and show its version. Without GitHub the built-in `button` link is used.
- `img/card.png` is the link preview (1200x630 screenshot of the top of the page).
- Check 375 px, 820 px and 1280 px widths, light and dark.
- Never list private things or other people's names. Screenshots use demo data only.
