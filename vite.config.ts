import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import electron from 'vite-plugin-electron/simple'

const aliases = {
  '@renderer': path.resolve(__dirname, 'src/renderer'),
  '@common': path.resolve(__dirname, 'src/common'),
  '@main': path.resolve(__dirname, 'src/main')
}

export default defineConfig({
  plugins: [
    react(),
    electron({
      main: {
        entry: 'src/main/index.ts',
        vite: {
          build: {
            outDir: 'dist-electron/main',
            rollupOptions: {
              external: ['serialport'],
              output: {
                entryFileNames: 'index.js'
              }
            }
          },
          resolve: {
            alias: aliases
          }
        }
      },
      preload: {
        input: {
          preload: 'src/preload/index.ts'
        },
        vite: {
          build: {
            outDir: 'dist-electron/preload',
            rollupOptions: {
              output: {
                entryFileNames: 'index.js'
              }
            }
          },
          resolve: {
            alias: aliases
          }
        }
      }
    })
  ],
  resolve: {
    alias: aliases
  },
  server: {
    port: 5173
  },
  build: {
    outDir: 'dist'
  }
})
