import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    // Vite ne lit pas les `paths` du tsconfig : l'alias se redéclare ici.
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
