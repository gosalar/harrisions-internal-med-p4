import { copyFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This folder is its own GitHub repository. Project Pages serves it at
// https://<user>.github.io/harrisions-internal-med-p4/
const repoName = 'harrisions-internal-med-p4'

export default defineConfig({
  base: `/${repoName}/`,
  plugins: [
    react(),
    {
      name: 'github-pages-404',
      apply: 'build',
      closeBundle() {
        copyFileSync('dist/index.html', 'dist/404.html')
      },
    },
  ],
})
