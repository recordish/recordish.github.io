import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from '../contexts/AuthContext'
import AdminApp from './AdminApp'
import './admin.css'

document.documentElement.lang = 'ko' // 관리자 페이지는 한국어만 있습니다
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <AdminApp />
    </AuthProvider>
  </StrictMode>,
)
