import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  base: './',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('chart.js')) return 'charts'
          if (id.includes('naive-ui') || id.includes('css-render') || id.includes('vueuc')) {
            return 'naive-ui'
          }
          if (id.includes('vue') || id.includes('pinia')) return 'vue'
          return 'vendor'
        },
      },
    },
  },
})
