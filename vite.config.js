import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Never watch build output (large media copies can lock the watcher on Windows).
      ignored: ['**/dist/**'],
    },
  },
})
