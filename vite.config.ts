import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
  Dev server notes
  ────────────────
  - `strictPort` makes the server fail loudly instead of silently moving to
    another port. A stale tab on an old port is the most common reason edits
    "don't hot reload": the browser is talking to a server that is no longer
    watching the files.
  - `clearScreen: false` keeps the HMR log (`hmr update /src/...`) visible, so
    you can confirm that the watcher saw the change.
  - Editors that save without emitting filesystem events (or running over a
    mounted/virtual filesystem) can set `VITE_WATCH_POLL=1 npm run dev` to
    fall back to polling.
*/
declare const process: { env: Record<string, string | undefined> } | undefined

const usePolling = process?.env?.VITE_WATCH_POLL === '1'

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    hmr: { overlay: true },
    watch: {
      usePolling,
      interval: 150,
      ignored: ['**/dist/**', '**/.git/**'],
    },
  },
})
