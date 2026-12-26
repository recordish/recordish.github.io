import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { isFirebaseConfigured } from '../firebase/config'
import { t } from '../i18n'

// Firebase가 설정된 경우에만 로그인을 요구합니다.
// 로그인하지 않은 방문자는 로그인 화면으로 보냅니다.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (!isFirebaseConfigured) return children
  if (loading) return <p className="empty">{t('불러오는 중…')}</p>
  return user ? children : <Navigate to="/login" replace />
}
