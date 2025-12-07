import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
//匯入css from 別名
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {alias:{'@':path.resolve(__dirname, 'src')}}
})
