import { createContext, useContext, useEffect, useState } from 'react'
import { logout, subscribeAuth } from '../services/authService'
import { flushQueue } from '../services/memoService'
import { loadQueue } from '../services/offlineMemos'
import { recordVisit } from '../services/profileService'
import { finishPendingLogout, linkAccount } from '../services/ssoService'

// 마지막으로 로그인한 사람. 와이파이만 잡히고 인터넷이 안 되면 로그인 확인이 1분까지 걸리므로,
// 그동안 이 정보로 화면을 먼저 엽니다 (이 기기에 저장된 것만 보이고, 서버에는 로그인이 확인된 뒤에만 접근)
const LAST = 'recordish:last-user'
const WAIT_MS = 2000

function rememberUser(user) {
  try {
    if (!user) return localStorage.removeItem(LAST)
    const { uid, email, displayName, metadata } = user
    const providerData = user.providerData.map(({ providerId }) => ({ providerId }))
    localStorage.setItem(LAST, JSON.stringify({ uid, email, displayName, providerData, metadata: { creationTime: metadata.creationTime } }))
  } catch {
    // 저장소를 못 쓰면 로그인 확인을 기다릴 뿐입니다
  }
}

function lastUser() {
  try {
    const user = JSON.parse(localStorage.getItem(LAST))
    return user?.uid ? user : null
  } catch {
    return null
  }
}

// 통합 계정에 연결합니다. 게임 등에서 로그아웃했으면 여기도 로그아웃하되,
// 아직 서버에 올리지 못한 메모가 있으면 잃지 않도록 로그인을 유지합니다
async function connect(user) {
  const { out } = await linkAccount(user)
  if (!out) return
  await flushQueue(user)
  if (loadQueue(user.uid).length > 0) await linkAccount(user, true)
  else await logout(false)
}

const AuthContext = createContext({ user: null, loading: true, profile: null, setProfile: () => {} })

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  // 프로필(이름, 접속 횟수 등). 불러오지 못하면 null 이고, 앱은 기본값으로 계속 동작합니다.
  const [profile, setProfile] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      const last = lastUser()
      if (!last) return
      setUser(last)
      setLoading(false)
    }, WAIT_MS)
    const unsubscribe = subscribeAuth((u) => {
      clearTimeout(timer)
      rememberUser(u)
      setUser(u)
      setLoading(false)
      setProfile(null)
      if (u) {
        recordVisit(u)
          .then(setProfile)
          .catch((e) => console.warn('프로필을 불러오지 못했습니다:', e))
        connect(u).catch((e) => console.warn('통합 계정에 연결하지 못했습니다:', e))
      } else finishPendingLogout()
    })
    return () => {
      clearTimeout(timer)
      unsubscribe()
    }
  }, [])

  // 오프라인에서 한 추가·수정·삭제를 올립니다: 앱을 열 때, 다시 연결될 때, 화면으로 돌아올 때, 켜 둔 동안 30초마다
  // (올릴 것이 없으면 서버에 아무 요청도 하지 않음). 올린 뒤에는 목록 화면에 알립니다
  useEffect(() => {
    if (!user) return
    const flush = async () => {
      if (document.visibilityState !== 'visible') return
      if (await flushQueue(user)) window.dispatchEvent(new Event('recordish:synced'))
    }
    flush()
    window.addEventListener('online', flush)
    document.addEventListener('visibilitychange', flush)
    // 서버가 거절한 변경만 남았으면 30초마다 되풀이하지 않습니다
    const timer = setInterval(() => loadQueue(user.uid).some((o) => !o.error) && flush(), 30 * 1000)
    return () => {
      window.removeEventListener('online', flush)
      document.removeEventListener('visibilitychange', flush)
      clearInterval(timer)
    }
  }, [user])

  return <AuthContext.Provider value={{ user, loading, profile, setProfile }}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
