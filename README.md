# Sanjay G — Portfolio

A static portfolio site styled as a code editor: a file-explorer sidebar drives navigation,
projects are grouped like folders, and stats are written as git-diff `+`/`−` lines.

Interactions: scroll-triggered reveal animations, a headline "text-scramble" resolve on load,
animated counters on the hero stats, a sliding underline on the project tabs that re-staggers
the grid on every switch, and copy-to-clipboard buttons in the contact terminal. Everything
respects `prefers-reduced-motion`.

## Files
- `index.html` — all page content
- `style.css` — design system (paper + dark "chrome" theme, IBM Plex Mono/Sans)
- `script.js` — sidebar, tab filtering, scrollspy, animations, clipboard copy
- `robots.txt`, `sitemap.xml` — SEO

## Deploy on GitHub Pages
1. Create a repo named `sanjaygoffl.github.io` (for a root domain) — or any name if you're okay
   with a `/repo-name/` URL.
2. Push all files in this folder to the repo's default branch:
   ```bash
   git init
   git add .
   git commit -m "portfolio: initial site"
   git branch -M main
   git remote add origin https://github.com/SanjayGoffl/sanjaygoffl.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", branch
   `main`, folder `/ (root)`, then save.
4. Your site goes live at `https://sanjaygoffl.github.io/` (usually within a minute or two).

## Before you push — quick checklist
- If your repo is **not** named `sanjaygoffl.github.io`, update the `canonical`, Open Graph and
  `sitemap.xml` URLs in `index.html`/`sitemap.xml` to `https://sanjaygoffl.github.io/repo-name/`.
- Swap in real GitHub URLs for any project card marked "Private repo" if you decide to open-source it later.
- Optional: add a real `og-card.png` (1200×630) social preview image to the root and it'll be picked up automatically.
- Want the resume downloadable again later? Add the PDFs back into this folder and drop a link
  into `.sidebar__footer` in `index.html`.
