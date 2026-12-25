import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative URLs, so the build works under /random-student-picker/ on GitHub Pages.
  base: './',
  plugins: [react()],
})
