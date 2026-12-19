import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

/** Vite can skip dotfiles from `public/` ; o2switch needs `.htaccess` in `dist/`. */
function htaccess() {
  return {
    name: 'htaccess',
    closeBundle() {
      const from = resolve('public/.htaccess')
      const to = resolve('dist/.htaccess')
      if (existsSync(from)) copyFileSync(from, to)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), htaccess()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'motion'
          if (id.includes('node_modules/react')) return 'react'
        },
      },
    },
  },
})
