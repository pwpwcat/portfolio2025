import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import eslint from 'vite-plugin-eslint'
import path from 'path'

export default defineConfig({
    plugins: [react(), eslint()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            styles: path.resolve(__dirname, 'src/styles'), // Sass 用のエイリアス
        },
    },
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
