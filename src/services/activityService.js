// 회원 활동 기록 (관리자 페이지의 '활동 기록'). 무엇을 했는지만 보내고 메모 내용·이름은 보내지 않습니다
// - 서버: tools/id/worker.js 의 ACTS. 방침에 알린 날 전이거나 추적 거부를 켠 브라우저면 서버가 { off } 로 답하고 쌓지 않습니다
// - 잠깐 모았다가 한꺼번에 보내고, 화면을 새로 불러와도 잃지 않게 이 창(sessionStorage)에 둡니다. 실패해도 앱은 그대로입니다
import { auth } from '../firebase/config'
import { lang } from '../i18n'
import { call, device, enabled } from './ssoService'

const KEY = 'recordish:activity'
const MAX = 60
let off = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'
let timer = 0
let sending = false

const read = () => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}
const write = (list) => {
  try {
    if (list.length) sessionStorage.setItem(KEY, JSON.stringify(list.slice(-MAX)))
    else sessionStorage.removeItem(KEY)
  } catch {
    // 저장소를 못 쓰면 기록하지 않습니다
  }
}

// 화면을 떠나는 순간에는 확인표를 기다릴 수 없어 미리 받아 둡니다
let token = { uid: null, value: null }
async function prepare(user) {
  const value = await user.getIdToken()
  token = { uid: user.uid, value }
}

export function logActivity(a, d) {
  const user = auth?.currentUser
  if (!enabled || off || !user) return
  write([...read(), { a, d, at: Date.now(), uid: user.uid }])
  prepare(user).catch(() => {})
  clearTimeout(timer)
  timer = setTimeout(() => sendActivity(), 2000)
}

// leaving: 화면을 떠나는 중. 준비된 확인표가 없으면 남겨 두고, 이 창에서 다음에 보냅니다
export async function sendActivity(leaving = false) {
  const user = auth?.currentUser
  if (!enabled || off || sending || !user || !read().length) return
  sending = true
  let list = []
  try {
    if (!leaving) await prepare(user)
    if (token.uid !== user.uid) return
    // 목록에서 빼는 것과 보내는 것 사이에 기다림이 없어야, 도중에 화면이 닫혀도 잃거나 두 번 보내지 않습니다
    const mine = read().filter((e) => e.uid === user.uid)
    list = mine.slice(0, 30)
    write(mine.slice(30))
    if (!list.length) return
    const now = Date.now()
    const result = await call('POST', '/event', { keepalive: true, body: { idToken: token.value, lang, ...device(), list: list.map(({ a, d, at }) => ({ a, d, ago: now - at })) } })
    if (result.off) off = true
  } catch (e) {
    if (!e.status) write([...list, ...read()]) // 서버에 닿지 못했으면 다음에 함께 보냅니다
  } finally {
    sending = false
    if (off) write([])
    else if (read().length) {
      clearTimeout(timer)
      timer = setTimeout(() => sendActivity(), 15000)
    }
  }
}
