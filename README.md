# Cyber Runner — React + Vite + HTML5 Canvas

A runnable browser arcade runner starter. It includes a Canvas game loop, keyboard/touch controls, score tracking, local best score, coins, and a demo cosmetic skin shop.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Controls
- Start with the Start Game button.
- Jump with Space, Arrow Up, W, or tap/click the game canvas.
- Avoid the pink obstacles.
- Earn coins as your score increases.
- Open Skin Shop to equip or unlock cosmetic colors.

## Deploy to Vercel
1. Push this project to a Git repository.
2. Import the repository at https://vercel.com/new.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy. No environment variables are required.

## Deploy to Netlify
1. Push to Git and import at https://app.netlify.com/start.
2. Build command: `npm run build`.
3. Publish directory: `dist`.
4. Deploy.

## Publish as an HTML5 game on itch.io
1. Run `npm run build`.
2. Create a ZIP containing the *contents* of `dist/` (index.html and assets folder at ZIP root).
3. On itch.io, create a new project and set the kind to HTML.
4. Upload the ZIP and enable “This file will be played in the browser”.
5. Set the viewport to a landscape size such as 960 × 600 and test the embedded game.
6. Add screenshots, a description, tags, and a price or donation option if desired.

See https://itch.io/docs/creators/html5 for current upload rules.

## Selling and monetization — important
This repository is a starter game, not a payment platform. The in-game coin wallet and skin unlocks are **local demo progression**, not real-money purchases. They can be edited in browser storage and must not be treated as secure currency.

To sell the game:
- **Sell the game itself:** publish a paid downloadable build or source-code license on itch.io or another marketplace.
- **Sell custom work:** offer branded reskins, extra levels, source-code customization, or client-specific builds.
- **Browser game ads:** apply to an appropriate game portal and integrate its approved SDK only after acceptance. Do not insert generic ad scripts without checking the portal's requirements.
- **Real-money purchases:** use a trusted payment provider and server-side verification. Never store payment secrets in React or trust a client-side “purchase successful” flag.
- **Leaderboards/accounts:** add a backend (for example Spring Boot + PostgreSQL) with server-side validation and rate limiting before going public.

## Before commercial release
- Replace the placeholder branding, art, sounds, and copy with original assets.
- Test keyboard, touch, different screen sizes, and browsers.
- Add pause, accessibility options, audio controls, and a clear privacy notice if analytics/accounts are added.
- Add your own license and terms. Check all third-party asset/font licenses.
- Test the built `dist/` package in the actual target marketplace.
- Keep a versioned backup of your release build.

## Project structure
```text
src/
  components/GameCanvas.jsx   Canvas mount and input
  game/engine.js              Game loop, physics, obstacles and collision
  App.jsx                     UI, score, local wallet and skin shop
  styles.css                  Responsive visual design
```

## Notes
- Scores, best score, wallet and unlocked skins use `localStorage` for this single-player demo.
- No backend, accounts, online leaderboard, ads or payment integration is included.
- The project uses Vite and React; it does not require a database.
