import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // For GitHub Pages: set base to '/' for a user site (Harleen08-smvec.github.io)
  // or '/repo-name/' for a project site (Harleen08-smvec.github.io/repo-name)
  base: '/portfolio/',
})
