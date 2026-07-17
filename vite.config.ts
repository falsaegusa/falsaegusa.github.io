import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// User site served from the domain root (falsaegusa.github.io) → base '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
