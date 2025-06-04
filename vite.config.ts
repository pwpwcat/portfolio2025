/// <reference types="node" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
// @ts-ignore
import eslint from 'vite-plugin-eslint'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
    plugins: [
        react(),
        process.env.NODE_ENV !== 'production' && eslint(),
        tsconfigPaths(),
    ].filter(Boolean),
    css: {
        preprocessorOptions: {
            sass: {
                additionalData: `
          @use "styles/variables.sass"
          @use "styles/mixins.sass"
        `,
            },
        },
    },
})
