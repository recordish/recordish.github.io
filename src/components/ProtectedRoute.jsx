import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { isFirebaseConfigured } from '../firebase/config'
import { t } from '../i18n'

// Firebase가 설정된 경우에만 로그인을 요구합니다.
// 로그인하지 않은 방문자는 로그인 화면으로 보냅니다. 관리자 페이지로 온 경우에는 로그인한 뒤 관리자 페이지로 돌아옵니다.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const { pathname } = useLocation()

  if (!isFirebaseConfigured) return children
  if (loading) return <p className="empty">{t('불러오는 중…')}</p>
  return user ? children : <Navigate to="/login" replace state={pathname === '/admin' ? { next: '/admin' } : null} />
}
