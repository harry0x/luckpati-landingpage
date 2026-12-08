import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Set BASE_PATH=/luckpati-landingpage/ when building for GitHub Pages
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
