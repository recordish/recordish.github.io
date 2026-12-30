import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import GoogleSignInButton from '../components/GoogleSignInButton'
import LanguageSelect from '../components/LanguageSelect'
import { useAuth } from '../contexts/AuthContext'
import { loginWithGoogle } from '../services/authService'
import { linkAccount, returnTarget } from '../services/ssoService'
import { legalUrl, rich, t } from '../i18n'

// 다른 서비스(게임)에서 로그인하러 온 사람을 로그인 쿠키를 받은 뒤 돌려보냅니다
function GoBack({ user, target }) {
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    let alive = true
    linkAccount(user)
      // out: 다른 서비스에서 로그아웃한 상태. AuthContext 가 여기도 로그아웃하면 로그인 단추가 나옵니다
      .then(({ out }) => alive && !out && location.replace(target.url))
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [user, target.url, tries])

  if (!failed) return <p className="empty">{t('{0}(으)로 돌아가는 중…', target.service.name)}</p>
  return (
    <div className="login">
      <p className="error">{t('계정 서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요.')}</p>
      <button
        type="button"
        onClick={() => {
          setFailed(false)
          setTries((n) => n + 1)
        }}
      >
        {t('다시 시도')}
      </button>
      <p className="links"><a href={target.url}>{t('로그인하지 않고 {0}(으)로 돌아가기', target.service.name)}</a></p>
    </div>
  )
}

export default function LoginPage() {
  const { user, loading } = useAuth()
  const { search } = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const target = returnTarget(search)

  if (target && loading) return <p className="empty">{t('불러오는 중…')}</p>
  // 저장해 둔 마지막 사용자(getIdToken 없음)는 아직 로그인이 확인되지 않은 상태라 기다립니다
  if (user && target) return user.getIdToken ? <GoBack user={user} target={target} /> : <p className="empty">{t('불러오는 중…')}</p>
  if (user) return <Navigate to="/" replace />

  const handleLogin = async () => {
    try {
      setError('')
      setBusy(true)
      await loginWithGoogle()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login">
      <h2>{t('로그인')}</h2>
      {target && <p>{t('{0}에서 쓸 계정으로 로그인하세요. 한 번 가입하면 모든 서비스를 함께 쓸 수 있어요.', target.service.name)}</p>}
      <GoogleSignInButton onClick={handleLogin} disabled={busy} />
      {error && <p className="error">{error}</p>}
      <p className="links">
        {rich('로그인하면 {0}과 {1}에 동의하는 것으로 봅니다.', <a href={legalUrl('terms')}>{t('이용약관')}</a>, <a href={legalUrl('privacy')}>{t('개인정보처리방침')}</a>)}
      </p>
      {target && <p className="links"><a href={target.url}>{t('로그인하지 않고 {0}(으)로 돌아가기', target.service.name)}</a></p>}
      <LanguageSelect />
    </div>
  )
}
