import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter lets the app work from any GitHub Pages repo path.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { chunkSizeWarningLimit: 2500 }
})
