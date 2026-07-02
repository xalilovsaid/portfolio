import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages loyiha reposi uchun base yo'li: https://xalilovsaid.github.io/portfolio/
  base: '/portfolio/',
  plugins: [react()],
})
