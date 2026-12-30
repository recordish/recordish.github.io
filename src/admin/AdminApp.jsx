// 통합 관리자 페이지 (https://recordish.com/admin/): 모든 서비스를 한곳에서 봅니다. 한국어만 있습니다. 바꿀 수 있는 것은 신고 처리와 이용 제한뿐입니다.
// 볼 수 있는 계정: Firestore admins/{uid} 문서가 있는 계정 (firestore.rules 와 tools/id/worker.js 가 확인)
import { useCallback, useEffect, useMemo, useState } from 'react'
import GoogleSignInButton from '../components/GoogleSignInButton'
import { useAuth } from '../contexts/AuthContext'
import { checkAdmin } from '../services/adminService'
import { loginWithGoogle, logout } from '../services/authService'
import { Activity } from './activity'
import { loadAll, mergePeople } from './data'
import { dateTime } from './labels'
import { Dashboard, Logins, Members, Services, System } from './pages'
import { NormandyPage, RecordishPage, RedSandPage, Reports } from './servicePages'

const MENU = [
  ['dashboard', '대시보드', Dashboard],
  ['activity', '활동 기록', Activity],
  ['members', '회원', Members],
  ['services', '서비스 비교', Services],
  ['recordish', 'Recordish', RecordishPage],
  ['redsand', 'Red Sand', RedSandPage],
  ['normandy', 'Normandy', NormandyPage],
  ['reports', '신고·제한', Reports],
  ['logins', '로그인 기록', Logins],
  ['system', '시스템', System],
]
const current = () => {
  const id = location.hash.slice(1)
  return MENU.some(([m]) => m === id) ? id : 'dashboard'
}

// 휴대폰에서는 메뉴가 옆으로 길다: 고른 메뉴가 늘 보이게 한다
const showMenu = (el) => el?.parentElement.scrollTo({ left: el.offsetLeft - (el.parentElement.clientWidth - el.offsetWidth) / 2 })

export default function AdminApp() {
  const { user, loading } = useAuth()
  const [menu, setMenu] = useState(current)
  // status: loading | denied | ready
  const [state, setState] = useState({ status: 'loading', data: null })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  // 저장해 둔 마지막 사용자(getIdToken 없음)는 아직 로그인이 확인되지 않은 상태입니다
  const signedIn = Boolean(user?.getIdToken)

  useEffect(() => {
    const change = () => {
      setMenu(current())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  const load = useCallback(async () => ((await checkAdmin(user)) ? { status: 'ready', data: await loadAll(user) } : { status: 'denied', data: null }), [user])
  useEffect(() => {
    if (!signedIn) return
    let alive = true
    load().then((next) => alive && setState(next))
    return () => {
      alive = false
    }
  }, [load, signedIn])

  const people = useMemo(() => (state.data ? mergePeople(state.data) : []), [state.data])

  if (loading || (user && !signedIn)) return <p className="gate">불러오는 중…</p>
  if (!user) {
    const login = () => {
      setError('')
      loginWithGoogle().catch((e) => setError(e.message))
    }
    return (
      <div className="gate">
        <h1>통합 관리자</h1>
        <p>관리자 계정으로 로그인해 주세요.</p>
        <GoogleSignInButton onClick={login}>Google 계정으로 로그인</GoogleSignInButton>
        {error && <p className="failed">{error}</p>}
      </div>
    )
  }
  if (state.status === 'loading') return <p className="gate">자료를 모으는 중…</p>
  if (state.status === 'denied') {
    return (
      <div className="gate">
        <h1>관리자만 볼 수 있습니다</h1>
        <p>지금 로그인한 계정에는 권한이 없습니다.</p>
        <button type="button" onClick={() => logout()}>다른 계정으로 로그인</button>
        <a href="/">Recordish로 가기</a>
      </div>
    )
  }

  const refresh = async () => {
    setBusy(true)
    setState(await load())
    setBusy(false)
  }
  const { data } = state
  const [, title, Page] = MENU.find(([id]) => id === menu)
  const reports = data.reports.error ? 0 : data.reports.filter((r) => !r.handledAt).length
  return (
    <>
      <header className="bar-top">
        <a href="/" aria-label="Recordish 첫 화면">R</a>
        <h1>통합 관리자</h1>
        <button type="button" onClick={refresh} disabled={busy}>{busy ? '불러오는 중' : '새로고침'}</button>
      </header>
      <div className="shell">
        <nav className="nav" aria-label="관리자 메뉴">
          {MENU.map(([id, name]) => (
            <a key={id} href={`#${id}`} ref={id === menu ? showMenu : undefined} aria-current={id === menu ? 'page' : undefined}>
              {name}
              {id === 'reports' && reports > 0 && <em>{reports}</em>}
            </a>
          ))}
        </nav>
        <main className="page">
          <h2>{title}</h2>
          <Page data={data} people={people} me={user.uid} user={user} refresh={refresh} />
          <p className="stamp">{dateTime(data.at)}에 불러옴 · 날짜와 시각은 한국 시간</p>
        </main>
      </div>
    </>
  )
}
