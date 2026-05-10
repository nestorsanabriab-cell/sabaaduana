import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: 'esbuild',
    minify: 'esbuild',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          emailjs: ['@emailjs/browser'],
          anime: ['animejs'],
        },
      },
    },
  },
  preview: {
    allowedHosts: ['www.sabaestudioaduanero.com.py', 'sabaestudioaduanero.com.py'],
  },
})
