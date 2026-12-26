import { createContext, useContext, useEffect, useState } from 'react'
import { subscribeAuth } from '../services/authService'
import { flushQueue } from '../services/memoService'
import { loadQueue } from '../services/offlineMemos'
import { recordVisit } from '../services/profileService'

const AuthContext = createContext({ user: null, loading: true, profile: null, setProfile: () => {} })

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  // 프로필(이름, 접속 횟수 등). 불러오지 못하면 null 이고, 앱은 기본값으로 계속 동작합니다.
  const [profile, setProfile] = useState(null)

  useEffect(
    () =>
      subscribeAuth((u) => {
        setUser(u)
        setLoading(false)
        setProfile(null)
        if (u) {
          recordVisit(u)
            .then(setProfile)
            .catch((e) => console.warn('프로필을 불러오지 못했습니다:', e))
        }
      }),
    [],
  )

  // 오프라인에서 한 추가·삭제를 올립니다: 앱을 열 때, 다시 연결될 때, 화면으로 돌아올 때, 켜 둔 동안 30초마다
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
