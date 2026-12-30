// 통합 계정: Recordish 로그인 하나로 게임 등 모든 서비스를 함께 씁니다 (서버: tools/id/worker.js, 설명: docs/AccountHandoff.md)
// 여기(recordish.com)에서 로그인하면 확인표를 id.recordish.com 에 보내 로그인 쿠키를 받고, 다른 서비스는 그 쿠키로 로그인됩니다.
import { Capacitor } from '@capacitor/core'
import { lang } from '../i18n'

const API = 'https://id.recordish.com'
const RED_SAND = 'https://redsand-save.avecvalse.workers.dev/login'
const PENDING = 'recordish:sso-logout' // 인터넷이 끊겨 못 보낸 로그아웃
const LOGIN_AT = 'recordish:sso-login-at' // 이 브라우저의 어느 탭에서든 마지막으로 직접 로그인한 시각
const LOGIN_RECENT = 10 * 60 * 1000
const RECHECKS = 2 // 로그인 직후의 로그아웃 표시는 이만큼 다시 확인합니다
const RECHECK_MS = 2000

// 새 서비스는 여기와 tools/id/worker.js 의 SVC 에 한 줄씩 더합니다
export const SERVICES = [
  { id: 'recordish', name: 'Recordish', url: 'https://recordish.com/' },
  { id: 'redsand', name: 'Red Sand', url: 'https://redsand.recordish.com/' },
  { id: 'normandy', name: 'Normandy D-Day', url: 'https://normandy.recordish.com/' },
]
// 배포된 사이트와 안드로이드 앱에서만 (앱은 쿠키 없이 가입 기록만 남김. 개발·에뮬레이터에서는 실제 계정 서버를 건드리지 않음)
export const enabled = typeof location !== 'undefined' && (location.hostname === 'recordish.com' || Capacitor.isNativePlatform())

export async function call(method, path, { body, token, keepalive } = {}) {
  const res = await fetch(API + path, {
    method,
    credentials: 'include',
    keepalive,
    signal: AbortSignal.timeout(8000),
    headers: { ...(body ? { 'content-type': 'text/plain' } : {}), ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json()
  if (!res.ok) throw Object.assign(new Error(data.error ?? String(res.status)), { status: res.status })
  return data
}

// 로그인한 뒤 돌아갈 서비스 (#/login?next=…). 목록에 있는 주소만 믿습니다
export function returnTarget(search = location.hash.split('?')[1] ?? '') {
  try {
    const url = new URL(new URLSearchParams(search).get('next'))
    const service = SERVICES.find((s) => s.id !== 'recordish' && new URL(s.url).origin === url.origin)
    return service ? { service, url: url.href } : null
  } catch {
    return null
  }
}

export function device() {
  const ua = navigator.userAgent
  const tablet = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  const os = /Android/.test(ua) ? 'android' : /iPhone|iPad/.test(ua) || tablet ? 'ios' : /Windows/.test(ua) ? 'windows' : /Mac/.test(ua) ? 'mac' : /Linux|CrOS/.test(ua) ? 'linux' : 'other'
  return { dev: tablet ? 'tablet' : /Mobi|iPhone/.test(ua) ? 'phone' : 'pc', os }
}

const flag = (store, key, value) => {
  try {
    if (value === undefined) return store.getItem(key)
    if (value === null) store.removeItem(key)
    else store.setItem(key, value)
  } catch {
    // 저장소를 못 쓰면 기억하지 못할 뿐입니다
  }
  return null
}

let fresh = false // 방금 직접 로그인했는지 (다른 서비스에서 로그아웃한 표시를 무시하고 새로 로그인)
let linking = { uid: null, promise: null }
export const markFreshLogin = () => {
  fresh = true
  flag(localStorage, LOGIN_AT, String(Date.now()))
  linking = { uid: null, promise: null }
}

// 다른 탭에서 방금 로그인했는지. 그 탭이 로그아웃 표시를 지우기 전에 이 탭이 먼저 물으면 { out: true } 가 오는데,
// 그대로 믿으면 방금 한 로그인이 모든 탭에서 풀립니다
const justLoggedIn = () => Math.abs(Date.now() - Number(flag(localStorage, LOGIN_AT))) < LOGIN_RECENT

// 통합 계정에 연결합니다. 결과 { out: true } 는 다른 서비스에서 로그아웃했다는 뜻입니다
export function linkAccount(user, force = false) {
  if (!enabled || !user?.getIdToken) return Promise.resolve({})
  if (linking.uid === user.uid && !force) return linking.promise
  const run = async () => {
    if (flag(localStorage, PENDING)) await call('POST', '/logout').then(() => flag(localStorage, PENDING, null))
    const visitKey = `recordish:sso-visit:${user.uid}`
    const body = {
      idToken: await user.getIdToken(),
      fresh: fresh || force,
      svc: returnTarget()?.service.id ?? 'recordish',
      joined: new Date(user.metadata.creationTime).getTime(),
      visit: !flag(sessionStorage, visitKey),
      lang,
      ...device(),
    }
    if (body.fresh) flag(localStorage, LOGIN_AT, String(Date.now())) // 구글 창에 오래 머물렀을 수 있어 다시 적습니다
    let result = await call('POST', '/link', { body })
    for (let i = 0; i < RECHECKS && result.out && justLoggedIn(); i++) {
      await new Promise((done) => setTimeout(done, RECHECK_MS))
      if (linking.promise !== promise) return {} // 그사이 로그아웃했거나 다른 사람이 로그인했습니다
      result = await call('POST', '/link', { body })
    }
    if (!result.out) flag(sessionStorage, visitKey, '1')
    fresh = false
    return result
  }
  const promise = run()
  linking = { uid: user.uid, promise }
  // 실패하면 다음에 다시 시도할 수 있게 합니다
  promise.catch(() => {
    if (linking.promise === promise) linking = { uid: null, promise: null }
  })
  return promise
}

export async function logoutEverywhere() {
  linking = { uid: null, promise: null }
  if (!enabled) return
  try {
    await call('POST', '/logout')
  } catch {
    flag(localStorage, PENDING, '1')
  }
}

// 로그인하지 않은 상태로 열렸을 때, 못 보낸 로그아웃이 있으면 마저 보냅니다
export function finishPendingLogout() {
  if (enabled && flag(localStorage, PENDING)) call('POST', '/logout').then(() => flag(localStorage, PENDING, null)).catch(() => {})
}

// 내가 써 본 서비스 [{ svc, first, last, visits }]
export async function loadMyServices(user) {
  if (!enabled) return []
  return (await call('GET', '/account', { token: await user.getIdToken() })).uses
}

// 계정 삭제: 게임 저장 기록과 통합 계정을 지웁니다. 하나라도 실패하면 멈춰서 다시 시도할 수 있게 합니다
export async function deleteEverywhere(user) {
  if (!enabled) return
  const token = await user.getIdToken()
  const { ticket } = await call('POST', '/account/ticket', { token })
  const res = await fetch(RED_SAND, { method: 'POST', body: JSON.stringify({ ticket, forget: true }), signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error(`Red Sand ${res.status}`)
  await call('DELETE', '/account', { token })
}

export const adminOverview = async (user) => call('GET', '/admin/overview', { token: await user.getIdToken() })
export const adminGame = async (user, svc) => call('GET', `/admin/game?svc=${svc}`, { token: await user.getIdToken() })
export const adminEvents = async (user, params) => call('GET', `/admin/events?${new URLSearchParams(params)}`, { token: await user.getIdToken() })
