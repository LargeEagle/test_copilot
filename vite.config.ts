import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      'react-native': path.resolve(__dirname, './src/components/ui/web.ts'),
      'styled-components/native': 'styled-components'
    }
  },
  optimizeDeps: {
    include: ['styled-components'],
    exclude: ['react-native']
  },
  define: {
    'process.env': {
      NODE_ENV: JSON.stringify(process.env.NODE_ENV || 'development'),
      VITE_API_BASE_URL: JSON.stringify(process.env.VITE_API_BASE_URL || '/api')
    }
  }
})