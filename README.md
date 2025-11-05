
# Cyber Dev — 3D Storytelling Portfolio

Stack: React + Vite + @react-three/fiber + drei + Three.js + framer-motion + jsPDF

## Quick Start
```bash
npm install
npm run dev
```

## Add Your Avatar
Place a GLB at `public/assets/avatar.glb`. If missing, a neon CyberOrb renders as fallback.

## Deploy
- GitHub Pages: update `vite.config.js` base, then `npm run build && npx gh-pages -d dist`
- Or connect repo to Vercel (recommended for WebGL).

## Case Study PDFs
Each case study page lets you export a PDF using jsPDF (client-side).
