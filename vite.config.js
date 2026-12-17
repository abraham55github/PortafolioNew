import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  ssr: {
    // MUI's ESM builds use extensionless/directory imports that Node cannot
    // resolve, so bundle them into the prerender (SSR) build.
    noExternal: [/^@mui\//],
  },
})
