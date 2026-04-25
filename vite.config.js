import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // Mengizinkan akses dari IP luar
    allowedHosts: true, // INI KUNCINYA: Mengizinkan akses dari semua domain (termasuk Ngrok)
    // atau jika versi Vite kamu agak lama, gunakan:
    // strictPort: false,
  }
})
