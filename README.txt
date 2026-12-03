VSPLAT POCKET VIEWER — Vite project

Why this project instead of the previous single HTML:
The previous HTML imported the PlayCanvas package through esm.sh. That CDN-hosted package tried to start its worker from a different origin than CodeBeautify, and the browser blocked it. This project uses Vite to serve/bundle the engine and its worker assets with the app.

Run/build:
  npm install
  npm run dev
  npm run build

Important:
- Requires a host/build environment that supports npm/Vite (for example StackBlitz).
- This is a prototype; test with your .vsplat file.
- It does not upload your character to Viggle.
