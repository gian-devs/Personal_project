# Static, Node-free preview — Wabii (browser-only)

This folder contains a plain HTML/CSS/JS alternative of your Vite + React project so you can open the site in a browser directly (no Node, no build step).
This version is updated to closely match the original React app's structure, styling and content:

- Navigation (desktop + mobile bottom navigation)
- Full About moments copied from the source
- Memories grid + lightbox similar to the app
- Music player UI + song list (simulated) and album art
- Letters section with the original letters, filters, and modal view

It preserves typography and layout and uses the Tailwind CDN so it looks & behaves like the original app as closely as possible without the React runtime.

What it includes
- index.html — single-file static site that mirrors the original layout and content
- styles.css — small custom styles + Tailwind via CDN
- scripts.js — vanilla JavaScript that implements the password gate, navigation, memories lightbox, music demo, and letter modal/filtering
- placeholder.svg — a lightweight placeholder image used for sections and galleries

How to use
1. Open `static-site/index.html` in any modern browser (double click or right-click → Open With)
2. Password/secret: `041622` (same as original code)
3. The app will unlock and show the static version — you can navigate sections, open photos and letters, and try the music demo.

Packaging & GitHub Pages
- Create a zip of the folder (Windows PowerShell example provided in the repo):

	Open PowerShell at the project root and run:

	```powershell
	.\scripts\zip-static-site.ps1
	```

- To publish this folder to GitHub Pages automatically, add the repository to GitHub and push to the `main` branch. A workflow has been added at `.github/workflows/deploy-static-site.yml` that will publish `static-site/` to GitHub Pages on push.

If you'd prefer a manual approach: upload the `static-site/` contents to a static host (GitHub Pages, S3, Netlify) or use the zip file created by the script.

Notes & limitations
- This static copy uses Tailwind's CDN (play) so it doesn't require Node / PostCSS / Tailwind build.
- It's a simplified reproduction — all interactions are reimplemented in vanilla JS and visual structure and copy match the original app closely.
- Media assets and richer interactions (framer-motion, real audio streaming, or icons from lucide) are simplified for portability.

If you'd like, I can:
- Add real media assets (images/audio) into `static-site/` so the preview looks exactly like the React app
- Export a zip with this static version so you can host it on any static host (GitHub Pages, S3, etc.)
- Improve accessibility, progressive enhancement, or add a small service-worker to make it work offline
