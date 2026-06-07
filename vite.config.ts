import { defineConfig } from 'vite'
import devServer from '@hono/vite-dev-server'

export default defineConfig({
  plugins: [
    devServer({
      entry: 'src/index.tsx',
    }),
  ],
  build: {
    rollupOptions: {
      input: 'src/index.tsx',
      output: {
        format: 'es',
        entryFileNames: 'index.js',
      },
      external: ['node:fs', 'node:path', 'node:url', 'node:http', 'node:https', 'node:stream', 'node:buffer'],
    },
    outDir: 'dist',
    minify: false,
    ssr: true,
    target: 'node18',
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
