import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The engine loaded from the CDN must match the installed (locked) package
const { version: mediapipeVersion } = JSON.parse(
  readFileSync(new URL('./node_modules/@mediapipe/tasks-vision/package.json', import.meta.url), 'utf8')
)

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'import.meta.env.MEDIAPIPE_VERSION': JSON.stringify(mediapipeVersion),
  },
})
