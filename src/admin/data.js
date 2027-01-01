// 관리자 페이지 자료
// - 통합 계정: id.recordish.com (tools/id) / 메모·신고·초대: Firestore / Red Sand: redsand-log, redsand-save
// 한 곳이 고장 나도 나머지는 보이도록 따로 받습니다. 실패한 곳은 { error } 로 돌려줍니다
import { collection, getCount, getDocs, limit, orderBy, query, where } from 'firebase/firestore/lite'
import { db } from '../firebase/config'
import { loadMembers } from '../services/adminService'
import { adminGame, adminOverview } from '../services/ssoService'

const LOG = 'https://redsand-log.avecvalse.workers.dev/admin'
const SAVE = 'https://redsand-save.avecvalse.workers.dev/admin'
export const MEMO_LIMIT = 500

const rows = async (name) => (await getDocs(collection(db, name))).docs.map((d) => ({ id: d.id, ...d.data() }))

async function publicMemos() {
  const only = where('isPublic', '==', true)
  const [list, count] = await Promise.all([
    getDocs(query(collection(db, 'memos'), only, orderBy('createdAt', 'desc'), limit(MEMO_LIMIT))),
    getCount(query(collection(db, 'memos'), only)),
  ])
  return { list: list.docs.map((d) => ({ id: d.id, ...d.data() })), total: count.data().count }
}

async function getJson(url, token) {
  const res = await fetch(url, { headers: token ? { authorization: `Bearer ${token}` } : {}, signal: AbortSignal.timeout(12000) })
  if (!res.ok) throw new Error(String(res.status))
  return res.json()
}

const reason = (e) => {
  if (e?.code === 'permission-denied') return 'rules'
  return e?.message || String(e)
}
const settle = (promise) => promise.catch((e) => ({ error: reason(e) }))

export async function loadAll(user) {
  const hub = settle(adminOverview(user))
  const redsand = (url) => hub.then((h) => (h.error ? { error: '계정 서버에 연결되지 않아 확인표를 받지 못함' } : settle(getJson(url, h.ticket))))
  const names = ['members', 'memos', 'reports', 'banned', 'invites', 'usage', 'hub', 'normandy', 'redsandLog', 'redsandSave']
  const values = await Promise.all([
    settle(loadMembers()), settle(publicMemos()), settle(rows('reports')), settle(rows('banned')), settle(rows('invites')), settle(rows('usage')),
    hub, settle(adminGame(user, 'normandy')), redsand(LOG), redsand(SAVE),
  ])
  return { at: Date.now(), ...Object.fromEntries(names.map((n, i) => [n, values[i]])) }
}

// 레코디시 프로필과 통합 계정을 한 사람으로 합칩니다
export function mergePeople(data) {
  const people = new Map()
  const blank = (uid) => ({ uid, name: '', invited: false, joinedAt: null, lastAt: null, privateMemos: null, publicMemos: null, visits: 0, uses: {}, linked: false })
  for (const m of data.members.error ? [] : data.members) {
    people.set(m.uid, { ...blank(m.uid), name: m.name, invited: m.invited, joinedAt: m.joinedAt, lastAt: m.lastVisitAt, privateMemos: m.privateMemos, publicMemos: m.publicMemos, visits: m.visitCount })
  }
  if (!data.hub.error) {
    for (const a of data.hub.accounts) {
      const p = people.get(a.uid) ?? blank(a.uid)
      people.set(a.uid, {
        ...p, linked: true, invited: a.via === 'email', from: a.svc0, country: a.country, lang: a.lang, dev: a.dev, os: a.os,
        joinedAt: p.joinedAt ?? a.joined, lastAt: Math.max(p.lastAt ?? 0, a.last ?? 0) || null,
      })
    }
    for (const u of data.hub.uses) {
      const p = people.get(u.uid)
      if (p) p.uses[u.svc] = u
    }
  }
  // 통합 계정이 생기기 전의 레코디시 이용도 이용으로 봅니다
  for (const p of people.values()) {
    if (p.visits > 0 && !p.uses.recordish) p.uses.recordish = { svc: 'recordish', first: p.joinedAt, last: p.lastAt, visits: p.visits }
    else if (p.uses.recordish) p.uses.recordish.visits = Math.max(p.visits, p.uses.recordish.visits)
    p.allVisits = Object.values(p.uses).reduce((n, u) => n + u.visits, 0)
  }
  return [...people.values()].sort((a, b) => (b.joinedAt ?? 0) - (a.joinedAt ?? 0) || (b.lastAt ?? 0) - (a.lastAt ?? 0))
}

// 시스템 화면: 서버가 응답하는지, 지금 올라가 있는 버전, 최근 배포
export async function loadSystem() {
  const ping = async (url) => {
    const start = performance.now()
    try {
      const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) })
      return { ok: res.status < 500, ms: Math.round(performance.now() - start) }
    } catch {
      return { ok: false, ms: null }
    }
  }
  // 게임은 따로 배포되므로(tools/deploy-game.sh) 이 사이트에 든 사본이 아니라 배포 전용 브랜치에서 버전을 읽는다
  const LIVE = 'https://raw.githubusercontent.com/recordish/recordish.github.io/'
  const version = (path, pattern) => fetch(path, { cache: 'no-store' }).then((r) => r.text()).then((t) => t.match(pattern)?.[1] ?? '모름', () => '모름')
  const [id, save, log, redsand, normandy, runs] = await Promise.all([
    ping('https://id.recordish.com/health'), ping(SAVE), ping(LOG),
    version(LIVE + 'redsand-live/index.html', /const VER='([^']+)'/), version(LIVE + 'normandy-live/game.js', /const VER = '([^']+)'/),
    settle(getJson('https://api.github.com/repos/recordish/recordish.github.io/actions/runs?per_page=10&branch=main')),
  ])
  return { id, save, log, redsand, normandy, runs: runs.error ? null : runs.workflow_runs }
}
