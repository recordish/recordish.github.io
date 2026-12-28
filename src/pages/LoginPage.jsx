import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import GoogleSignInButton from '../components/GoogleSignInButton'
import LanguageSelect from '../components/LanguageSelect'
import { useAuth } from '../contexts/AuthContext'
import { loginWithGoogle } from '../services/authService'
import { legalUrl, rich, t } from '../i18n'

export default function LoginPage() {
  const { user } = useAuth()
  const { state } = useLocation()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to={state?.next ?? '/'} replace />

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
      <GoogleSignInButton onClick={handleLogin} disabled={busy} />
      {error && <p className="error">{error}</p>}
      <p className="links">
        {rich('로그인하면 {0}과 {1}에 동의하는 것으로 봅니다.', <a href={legalUrl('terms')}>{t('이용약관')}</a>, <a href={legalUrl('privacy')}>{t('개인정보처리방침')}</a>)}
      </p>
      <LanguageSelect />
    </div>
  )
}
