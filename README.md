# Mobile Games (React + Vite)

Mobile‑first page showcasing mobile games with cards, a reusable modal, and smooth animations.

## Features
- Mobile‑first responsive layout
- Modal with overlay click/Escape close and scroll lock
- Framer Motion animations for header, cards, and modal
- Accessible labels and keyboard support

## Tech Stack
- React + Vite
- Framer Motion
- Vanilla CSS

## Getting Started
1) Install dependencies
```
npm install
```
2) Start dev server
```
npm run dev
```
3) Build for production
```
npm run build
```

## Project Structure
- `src/pages/MobileGamesPage.jsx` — mobile page with game cards and CTA
- `src/components/Modal.jsx` — reusable modal component (animated)
- `src/pages/mobile.css` — page styles
- `src/App.jsx` — renders the mobile page

## Accessibility Notes
- Modal closes with Escape and overlay click
- Background scroll locked while modal is open

## Customization
- Edit the `GAMES` array in `MobileGamesPage.jsx`
- Tweak timings/easing in `framer-motion` props
- Update colors and spacing in `mobile.css`

## Deploy
Any static host works (Vercel, Netlify, GitHub Pages). Build with `npm run build` and deploy `dist/`.

## Git
This repo includes a `.gitignore` for Node/Vite projects. Add your remote and push:
```
# example
# git remote add origin https://github.com/<user>/<repo>.git
# git push -u origin main
```
