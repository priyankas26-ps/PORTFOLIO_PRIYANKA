import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: globalThis.process?.env?.GITHUB_PAGES === 'true' ? '/PORTFOLIO_PRIYANKA/' : '/',
  plugins: [react()],
})
