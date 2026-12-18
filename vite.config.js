import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const root = fileURLToPath(new URL('.', import.meta.url))

// base './' : GitHub Pages 어느 주소에서든 동작하도록 상대 경로로 빌드
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: { alias: { '@': resolve(root, 'src') } },
  build: {
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        ut1: resolve(root, 'ut1.html'),
        ut2: resolve(root, 'ut2.html'),
        ut3: resolve(root, 'ut3.html'),
      },
    },
  },
})
