/// <reference types="node" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
// @ts-ignore
import eslint from 'vite-plugin-eslint'
import tsconfigPaths from 'vite-tsconfig-paths'
import path from 'path'
import { fileURLToPath } from 'url'

// ↓ Node.js の __dirname 互換処理
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
    plugins: [
        react(),
        process.env.NODE_ENV !== 'production' && eslint(),
        tsconfigPaths(),
    ].filter(Boolean),
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
    css: {
        preprocessorOptions: {
            sass: {
                additionalData: `
          @use "@/styles/variables" as v
          @use "@/styles/mixins" as m
        `,
            },
        },
    },
})
