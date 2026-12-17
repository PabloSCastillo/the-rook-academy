// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Dominios externos permitidos: links temporales de Cloudflare Tunnel para compartir el proyecto.
const allowedHosts = ['.trycloudflare.com']

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Si el 5173 está ocupado, dará error en vez de cambiar de puerto
    host: true,       // Permite el acceso desde tu celular (Network)
    allowedHosts,
  },
  preview: {
    port: 4173,
    strictPort: true,
    allowedHosts,
  },
})
