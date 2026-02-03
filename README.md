# Obsidian Cinema

An elite, cinematic movie discovery experience built with React + Vite and the TMDB API.

## Features
- Multi-page experience (Movies, TV, People, Search, Collections, Providers, Explorer, Account)
- TMDB v3 + v4 support
- Account auth, lists, favorites, watchlist
- Rich detail pages (reviews, release dates, certifications)
- Mock mode for offline demo

## Local Development
```bash
npm install
npm run dev
```

## Environment Variables
Create a `.env` file (local dev only):
```bash
VITE_TMDB_API_KEY=your_tmdb_v3_key
VITE_TMDB_ACCESS_TOKEN=your_tmdb_v4_read_token
VITE_USE_MOCK=false
```

## Deploy to Vercel
1. Import the repo into Vercel.
2. Framework preset: **Vite**.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add environment variables in Vercel Project Settings:
   - `VITE_TMDB_API_KEY`
   - `VITE_TMDB_ACCESS_TOKEN` (optional)
   - `VITE_USE_MOCK=false`
6. Deploy.

## Notes
- Mock mode only runs in local dev (`VITE_USE_MOCK=true` + `npm run dev`).
- The app is read‑only unless you use account endpoints via the Account page.
