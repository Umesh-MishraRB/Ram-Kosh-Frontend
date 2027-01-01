
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
// const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
export default defineConfig({
  devtools: {
    apply: 'serve',
  },

  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],

  server: {
    proxy: {
      '/api': {
        target: `https://ram-kosh-backend.onrender.com`,
        changeOrigin: true,
      }
    }
  }
})
