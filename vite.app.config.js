import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import web from './vite.config.js'

const path = (name) => fileURLToPath(new URL(name, import.meta.url))

// 안드로이드 앱 전용 빌드 (npm run build:app → dist-app/). 웹 빌드(npm run build → dist/)와 따로입니다.
// 웹 설정을 그대로 쓰되, 앱에 필요 없는 통합 관리자 페이지와 게임 파일은 넣지 않습니다
export default defineConfig({
  ...web,
  plugins: [
    ...web.plugins,
    {
      name: 'app-without-games',
      closeBundle() {
        for (const game of ['redsand', 'normandy']) rmSync(path(`./dist-app/${game}`), { recursive: true, force: true })
      },
    },
  ],
  build: { outDir: 'dist-app', rolldownOptions: { input: { main: path('./index.html') } } },
})
