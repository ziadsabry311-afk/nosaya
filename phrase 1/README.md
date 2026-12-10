# TalabGo — Landing Page (Figma Part 2)

Pure HTML, CSS, and JavaScript implementation of an online food & item delivery landing page (Talabat-style) with both **Light Theme** and **Dark Theme**.

## Files
- `index.html` — Semantic HTML5 structure
- `styles.css` — Light (`:root`) & Dark (`[data-theme="dark"]`) CSS variables, `1440px` container (`--frame-width`), and responsive grid
- `app.js` — Interactive theme toggle, category/search filtering, store menu modal, live cart drawer, and order tracking simulator
- `images/` — Local assets (16:9 hero, 4:3 partner cards)

## Customizing to Exact Figma Values
If you want to tweak any exact pixel/hex values from the Figma right-hand panel:
1. Frame width: edit `--frame-width: 1440px;` in `styles.css`
2. Theme colors: edit `--bg-page`, `--bg-surface`, `--text-primary`, `--accent`, etc. under `:root` (Light) and `[data-theme="dark"]` (Dark) in `styles.css`
