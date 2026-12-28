import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Capacitor } from '@capacitor/core'
import App from './App.jsx'
import { setupNative } from './native'
import { setupUpdateCheck } from './utils/updateCheck'

// 앱 설치(PWA)와 오프라인을 위한 서비스 워커 (배포된 사이트에서만. 안드로이드 앱은 화면이 앱 안에 있어 필요 없음)
if ('serviceWorker' in navigator && import.meta.env.PROD && !Capacitor.isNativePlatform()) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((e) => console.warn('서비스 워커 등록 실패:', e))
  })
}

setupNative()
setupUpdateCheck()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
