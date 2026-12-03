import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static site, no backend. `base: './'` makes the build work when hosted
// in a subfolder (GitHub Pages, cPanel subdir) as well as at the root.
export default defineConfig({
  plugins: [react()],
  base: './',
})
