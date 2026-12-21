import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Publicado no GitHub Pages em /MyPortifolio/ — base precisa bater com o nome do repo.
export default defineConfig({
  plugins: [react()],
  base: '/MyPortifolio/',
})
