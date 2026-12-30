import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import GoogleSignInButton from '../components/GoogleSignInButton'
import LanguageSelect from '../components/LanguageSelect'
import { useAuth } from '../contexts/AuthContext'
import { loginWithGoogle } from '../services/authService'
import { linkAccount, returnTarget } from '../services/ssoService'
import { legalUrl, rich, t } from '../i18n'

// 로그인 화면: 어디서 왔는지에 따라 그림과 색이 바뀝니다. 새 서비스는 여기(글자, 휴대폰 위쪽 색)와
// index.css 의 .login-{id} 에 그림을 더합니다. 더하지 않으면 레코디시 모양에 그 서비스 이름이 나옵니다
const LOOK = {
  redsand: { title: 'Red Sand', theme: '#756366' },
  normandy: { title: 'Normandy', subtitle: 'D-Day', theme: '#cdc7ba' },
}

function Screen({ target, children }) {
  const look = LOOK[target?.service.id]
  useEffect(() => {
    if (!look) return
    const meta = document.querySelector('meta[name="theme-color"]')
    const before = meta?.content
    if (meta) meta.content = look.theme
    return () => {
      if (meta) meta.content = before
    }
  }, [look])

  return (
    <div className={`login${look ? ` login-game login-${target.service.id}` : ''}`}>
      <div className="login-art">
        <div className="login-top">
          {/* 게임에서 온 사람에게는 레코디시 로고를 보이지 않습니다 (사용자 결정) */}
          {!target && <Link to="/" className="login-logo" aria-label={t('Recordish 첫 화면')} title="Recordish">R</Link>}
          <LanguageSelect plain />
        </div>
        <p className="login-name">
          {look?.title ?? target?.service.name ?? 'Recordish'}
          {look?.subtitle && <> <span>{look.subtitle}</span></>}
        </p>
      </div>
      <div className="login-panel">{children}</div>
    </div>
  )
}

const BackLink = ({ target }) => (
  <p className="login-back">
    {target
      ? <a href={target.url}>{t('로그인 없이 {0} 계속하기', target.service.name)}</a>
      : <Link to="/feed">{t('로그인하지 않고 둘러보기')}</Link>}
  </p>
)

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

  if (!failed) return <Screen target={target}><p className="login-wait" role="status">{t('{0} 화면으로 돌아가는 중…', target.service.name)}</p></Screen>
  return (
    <Screen target={target}>
      <p className="login-error" role="alert">{t('계정 서버에 연결하지 못했어요. 잠시 뒤 다시 해 주세요.')}</p>
      <button
        type="button"
        className="login-retry"
        onClick={() => {
          setFailed(false)
          setTries((n) => n + 1)
        }}
      >
        {t('다시 시도')}
      </button>
      <BackLink target={target} />
    </Screen>
  )
}

export default function LoginPage() {
  const { user, loading } = useAuth()
  const { search } = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const target = returnTarget(search)

  const wait = <Screen target={target}><p className="login-wait" role="status">{t('불러오는 중…')}</p></Screen>
  if (target && loading) return wait
  // 저장해 둔 마지막 사용자(getIdToken 없음)는 아직 로그인이 확인되지 않은 상태라 기다립니다
  if (user && target) return user.getIdToken ? <GoBack user={user} target={target} /> : wait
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
    <Screen target={target}>
      <h1>{target ? t('로그인하고 이어서 하기') : t('로그인하고 메모 쓰기')}</h1>
      <p className="login-text">
        {target
          ? t('끝나면 {0} 화면으로 바로 돌아가요. 이 계정 하나로 Recordish의 모든 서비스를 쓸 수 있어요.', target.service.name)
          : t('나만의 메모를 쓰고, 원하는 것만 공개하세요.')}
      </p>
      <GoogleSignInButton onClick={handleLogin} disabled={busy} />
      {error && <p className="login-error" role="alert">{error}</p>}
      <p className="login-legal">
        {rich('로그인하면 {0}과 {1}에 동의하는 것으로 봅니다.', <a href={legalUrl('terms')}>{t('이용약관')}</a>, <a href={legalUrl('privacy')}>{t('개인정보처리방침')}</a>)}
      </p>
      <BackLink target={target} />
    </Screen>
  )
}
