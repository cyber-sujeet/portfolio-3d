
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If deploying to GitHub Pages under username/repo, set base to '/repo-name/'
base: "/portfolio-3d/",

export default defineConfig({
  plugins: [react()],
  base: '/'
})
