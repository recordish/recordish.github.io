import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import { isFirebaseConfigured } from './firebase/config'
import { logActivity, sendActivity } from './services/activityService'
import AccountPage from './pages/AccountPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import FeedPage from './pages/FeedPage'
import InvitePage from './pages/InvitePage'
import { t } from './i18n'

// 첫 화면(#/): 로그인했으면 나만보기, 로그인 전이면 공개메모 전체
function Home() {
  const { user, loading } = useAuth()
  if (loading) return <p className="empty">{t('불러오는 중…')}</p>
  return <Navigate to={!isFirebaseConfigured || user ? '/mine' : '/feed'} replace />
}

// 로그인한 회원이 연 화면을 활동 기록에 남깁니다
const SCREENS = ['mine', 'feed', 'public', 'account']
function Screens() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const signedIn = Boolean(user?.getIdToken)
  useEffect(() => {
    const k = pathname.slice(1)
    if (signedIn && SCREENS.includes(k)) logActivity('view', { k })
  }, [signedIn, pathname])
  useEffect(() => {
    const leave = () => document.visibilityState === 'hidden' && sendActivity(true)
    document.addEventListener('visibilitychange', leave)
    return () => document.removeEventListener('visibilitychange', leave)
  }, [])
  return null
}

function ToAdmin() {
  useEffect(() => location.replace('https://recordish.com/admin/'), [])
  return null
}

// 로그인 화면은 위쪽 메뉴 없이 화면 전체를 씁니다 (LoginPage)
function Layout({ children }) {
  if (useLocation().pathname === '/login') return <main>{children}</main>
  return (
    <>
      <Header />
      <main className="container">{children}</main>
    </>
  )
}

// GitHub Pages는 SPA 라우팅(새로고침 시 404)을 지원하지 않아서 HashRouter를 씁니다.
export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Screens />
        <Layout>
          <Routes>
            {/* 나만보기: 내 비공개 (로그인 필요) / 공개메모 전체: 나와 다른 사람의 공개 / 내가 쓴 공개메모 (로그인 필요) */}
            <Route path="/" element={<Home />} />
            <Route path="/feed" element={<FeedPage key="all" mode="all" />} />
            <Route path="/mine" element={<ProtectedRoute><FeedPage key="mine" mode="mine" /></ProtectedRoute>} />
            <Route path="/public" element={<ProtectedRoute><FeedPage key="public" mode="public" /></ProtectedRoute>} />
            <Route path="/account" element={<ProtectedRoute><AccountPage /></ProtectedRoute>} />
            {/* 예전 주소. 관리자 페이지는 따로 있는 화면(/admin/, src/admin)으로 옮겼습니다 */}
            <Route path="/admin" element={<ToAdmin />} />
            <Route path="/login" element={<LoginPage />} />
            {/* 테스터용 숨은 화면: 초대 코드 가입 / 이메일 로그인 (메뉴에 없음) */}
            <Route path="/invite" element={<InvitePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AuthProvider>
  )
}
