import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import eslint from 'vite-plugin-eslint'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
    plugins: [react(), eslint()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            styles: path.resolve(__dirname, 'src/styles'),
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
