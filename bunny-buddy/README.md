# Bunny Buddy — Pastel Digital Rabbit

A wholesome, pastel-themed digital rabbit you can raise day by day. Your bunny mirrors your mood and shares a gentle, aspirational quote to match.

## Features

- Pastel UI with soft aura and a cute SVG bunny
- Age progression tracked per real calendar day
- Mood picker that adjusts bunny expression and aura
- Quote engine with short, affirming messages per mood
- Personalization: name, accent color, and theme (Blush, Mint, Lavender, Sky)
- Local persistence via `localStorage`

## Quick start

Open `index.html` directly in a browser, or serve locally:

```bash
# From repo root
cd /workspace/bunny-buddy
python3 -m http.server 5173
# Then open http://localhost:5173 in your browser
```

No build step required.

## Project structure

- `index.html` — HTML skeleton, bunny SVG, settings dialog
- `styles.css` — Pastel theme and layout
- `app.js` — State, mood/quotes, rendering, persistence

## Notes

- Age increases by the number of calendar days since you last opened the app.
- Quotes are intentionally short and gentle. Add your own in `app.js`.

## License

MIT