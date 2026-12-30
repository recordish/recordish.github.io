import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const page = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 상대 경로로 빌드해서 어느 경로에 배포해도 동작하게 합니다.
  base: './',
  // 화면 두 개: 메모 앱(/)과 통합 관리자 페이지(/admin/)
  build: { rolldownOptions: { input: { main: page('./index.html'), admin: page('./admin/index.html') } } },
})
