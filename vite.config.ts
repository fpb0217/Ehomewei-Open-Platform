import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  // Preserve fractional alpha values instead of converting them to 8-bit hex colors.
  build: { cssMinify: false },
  plugins: [vue({ template: { transformAssetUrls: false } })],
  server: { host: '127.0.0.1', port: 5173, strictPort: false },
  preview: { host: '127.0.0.1', port: 4173, strictPort: true },
})
