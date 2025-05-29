import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Si ya usas `npm run dev -- --host` no necesitas esta línea;
    // si no, descoméntala para escuchar en 0.0.0.0:
    // host: '0.0.0.0',

    // Permite únicamente tu host de ngrok
    allowedHosts: [
      'eea0-2806-269-488-81bd-d139-57a3-e93-26d4.ngrok-free.app'
    ]
  }
})
