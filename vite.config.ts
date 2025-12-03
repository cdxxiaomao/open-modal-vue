import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import * as path from 'path'
import pkg from './package.json'

export default defineConfig({
  plugins: [
    vue(),
    dts()
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'lib/index.ts'),
      fileName: (format) => `index.${format}.js`,
      name: 'PoohouOpenModalVue'
    },
    rollupOptions: {
      external: ['vue'],
      output: {
        // 配置生成的资源文件名
        assetFileNames: (assetInfo) => {
          // CSS 文件命名规则
          if (assetInfo.name && /\.css$/.test(assetInfo.name)) {
            return 'style.css'
          }
        },
      }
    }
  }
})
