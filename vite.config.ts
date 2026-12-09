import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // The 3D chunk (three.js) is intentionally large; it is lazy-loaded below
    // the fold so it never blocks first paint of the textual content.
    chunkSizeWarningLimit: 1500,
    sourcemap: false,
  },
})
