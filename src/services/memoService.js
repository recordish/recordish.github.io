// 메모 데이터 접근 계층
// - Firebase가 설정된 경우: Firestore
//     memos/{memoId}  { uid, authorName, content, isPublic, createdAt, updatedAt }
//     usage/{uid}     { day: 20261102, chars: 1234, pubs: 1 }  ← 오늘(한국 시간) 쓴 글자 수, 공개한 메모 수
//   · 모두의 공개 메모(공개메모 전체, /feed): isPublic == true, 작성 시각 최신순 20개씩 (복합 색인 필요: isPublic + createdAt desc)
//   · 내 비공개 메모(나만보기, /mine), 내 공개 메모(공개메모, /public):
//     uid == 내 uid && isPublic == false/true, 작성 시각 최신순 20개씩 (복합 색인 필요: uid + isPublic + createdAt desc)
//   · 하루 글자 제한: 새 메모는 글자 수 전체, 수정은 늘어난 글자 수만큼 오늘 사용량에 더합니다.
//   · 하루 공개 제한: 공개로 새로 쓰거나, 비공개를 공개로 바꿀 때마다 1씩 더합니다 (하루 2개까지, 지워도 줄지 않음)
//     보안 규칙(firestore.rules)이 서버에서도 같은 계산을 검사합니다.
// - 그 외(로컬 모드): 브라우저 localStorage (글자 제한 없음)
//
// 첫 화면을 빠르게 띄우려고 가벼운 Firestore Lite 를 씁니다 (자체 오프라인 저장·실시간 갱신 없음).
// 목록은 받을 때마다 localStorage 에 사본을 두고, 먼저 그 사본을 보여준 뒤 서버 것으로 바꿉니다 (offlineMemos.js).
// 인터넷이 안 될 때 한 비공개 메모 추가·수정·삭제는 대기열에 넣었다가, 연결되면 flushQueue 가 서버에 올립니다.
// 실시간 갱신(onSnapshot)이 필요해지면 'firebase/firestore' 로 되돌리면 됩니다.
import {
  collection,
  deleteDoc,
  doc,
  getCount,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore/lite'
import { auth, db } from '../firebase/config'
import { loadCopy, loadList, loadQueue, patchCopy, putOp, removeOp, saveCopyPage, saveList } from './offlineMemos'
import { logActivity } from './activityService'
import { getAuthorName, profileRef, recordMemoCount } from './profileService'
import { deleteMySafetyData } from './safetyService'
import { charCount, DAILY_CHAR_LIMIT, DAILY_PUBLIC_LIMIT } from '../utils/text'
import { t } from '../i18n'

export const PAGE_SIZE = 20

const isCloud = (user) => Boolean(db && user)
const memosCol = () => collection(db, 'memos')
const usageRef = (uid) => doc(db, 'usage', uid)
// 정렬은 작성 시각 기준 (수정해도 순서가 바뀌지 않음)
const createdOf = (m) => m.createdAt ?? m.updatedAt ?? 0
const byNewest = (a, b) => createdOf(b) - createdOf(a)
// 공개 메모의 작성자 이름: 마이페이지에서 정한 이름, 없으면 "Running Wolf" 같은 기본 영어 이름
const authorNameOf = (user) => getAuthorName(user)

// 오늘 날짜(한국 시간)를 20261102 같은 숫자로. 보안 규칙의 today() 와 같은 계산입니다.
export function todayKey(now = Date.now()) {
  const kst = new Date(now + 9 * 60 * 60 * 1000)
  return kst.getUTCFullYear() * 10000 + (kst.getUTCMonth() + 1) * 100 + kst.getUTCDate()
}

// ---------- localStorage ----------
const STORAGE_KEY = 'memo-app:memos'

function readAll() {
  try {
    const memos = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    return memos.map(fromLegacy)
  } catch {
    return []
  }
}

// 예전 형식의 메모를 현재 형식으로 맞춥니다.
// (제목이 있으면 내용 첫 줄로 합치고, 공개 여부가 없으면 비공개)
function fromLegacy({ title, ...memo }) {
  const content = title ? (memo.content ? `${title}\n${memo.content}` : title) : memo.content
  return { ...memo, content, isPublic: memo.isPublic === true }
}

function writeAll(memos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(memos))
}

// ---------- 하루 사용량 (글자 수, 공개 메모 수) ----------
// 오늘 이미 쓴 글자 수와 공개한 메모 수 (날짜가 바뀌면 0)
async function getUsedToday(user) {
  const snap = await getDoc(usageRef(user.uid))
  const data = snap.exists() ? snap.data() : null
  if (!data || data.day !== todayKey()) return { chars: 0, pubs: 0 }
  return { chars: data.chars ?? 0, pubs: data.pubs ?? 0 }
}

// 오늘 공개한 메모 수 (로그인 전·로컬 모드는 0)
export async function getPublicCountToday(user) {
  if (!isCloud(user)) return 0
  return (await getUsedToday(user)).pubs
}

class DailyLimitError extends Error {}

// 오늘 사용량에 더한 새 값을 계산합니다. 바뀔 게 없으면 null, 한도를 넘으면 오류를 냅니다.
// addedChars: 늘어난 글자 수 (줄어든 건 0으로 침) / addedPubs: 새로 공개되는 메모 수 (0 또는 1)
async function chargeUsage(user, addedChars, addedPubs) {
  const chars = Math.max(addedChars, 0)
  if (chars === 0 && addedPubs === 0) return null
  const used = await getUsedToday(user)
  if (used.pubs + addedPubs > DAILY_PUBLIC_LIMIT) {
    logActivity('limit', { k: 'pubs' })
    throw new DailyLimitError(t('공개메모는 하루에 {0}개까지만 작성가능합니다', DAILY_PUBLIC_LIMIT))
  }
  if (used.chars + chars > DAILY_CHAR_LIMIT) {
    logActivity('limit', { k: 'chars' })
    // 하루 글자 한도는 사용자에게 숫자나 존재를 밝히지 않습니다 (남용 방지용 내부 제한)
    throw new DailyLimitError(t('지금은 이 메모를 저장할 수 없어요. 나중에 다시 시도해 주세요.'))
  }
  return { day: todayKey(), chars: used.chars + chars, pubs: used.pubs + addedPubs }
}

// 작성자 이름이 지금 내 이름(마이페이지 이름 또는 기본 영어 이름)과 다른 메모를 맞춥니다.
// 수정 시각(updatedAt)은 그대로 둡니다. 실패해도 목록은 계속 보여줍니다.
async function syncAuthorName(user, memos) {
  const name = await authorNameOf(user)
  const stale = memos.filter((m) => m.authorName !== name)
  await Promise.all(
    stale.map((m) =>
      updateDoc(doc(memosCol(), m.id), { authorName: name })
        .then(() => (m.authorName = name))
        .catch((e) => console.warn('작성자 이름 갱신 실패:', e)),
    ),
  )
}

// ---------- 오프라인 대기열 ----------
// 서버에 닿지 못한 오류인지 (서버가 거절한 것과 구분)
// (로그인 확인이 아직 안 끝났을 때도 서버를 쓸 수 없는 것으로 봅니다)
const offlineNow = () => !navigator.onLine || !auth?.currentUser
export const isNetworkError = (e) =>
  offlineNow() || e instanceof TypeError || ['unavailable', 'unknown', 'deadline-exceeded', 'auth/network-request-failed'].includes(e?.code)

// 와이파이는 잡혔는데 인터넷이 안 되는 곳에서 끝없이 기다리지 않게, 오래 걸리면 끊긴 것으로 봅니다
const WAIT_MS = 8000
export function inTime(promise, ms = WAIT_MS) {
  let timer
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error('deadline-exceeded'), { code: 'deadline-exceeded' })), ms)
  })
  return Promise.race([promise, late]).finally(() => clearTimeout(timer))
}

// 새 메모와 사용량을 함께 저장합니다
async function commitNewMemo(user, id, { content, isPublic, createdAt }) {
  const usage = await chargeUsage(user, charCount(content), isPublic ? 1 : 0)
  const memo = { uid: user.uid, authorName: await authorNameOf(user), content, isPublic, createdAt, updatedAt: createdAt }
  const batch = writeBatch(db)
  batch.set(doc(memosCol(), id), memo)
  if (usage) batch.set(usageRef(user.uid), usage)
  await batch.commit()
  if (!isPublic) patchCopy(user.uid, id, memo)
  logActivity('memo_add', { pub: isPublic, n: charCount(content), id: isPublic ? id : undefined })
  recordMemoCount(user, isPublic) // 기다리지 않음: 실패해도 메모는 이미 저장됨
}

// 서버에 있는 내 메모. 없으면 null (보안 규칙은 없는 문서 읽기를 권한 오류로 돌려줍니다)
async function getServerMemo(id) {
  try {
    const snap = await getDoc(doc(memosCol(), id))
    return snap.exists() ? snap.data() : null
  } catch (e) {
    if (e.code === 'permission-denied') return null
    throw e
  }
}

async function sendOp(user, op) {
  if (op.type === 'add') {
    // 전에 보냈는데 응답만 못 받았을 수 있으니, 이미 있으면 다시 쓰지 않습니다
    if (op.tried && (await getServerMemo(op.id))) return
    putOp(user.uid, { ...op, tried: true })
    try {
      await commitNewMemo(user, op.id, { content: op.content, isPublic: false, createdAt: op.createdAt })
    } catch (e) {
      // 앞서 보낸 요청이 늦게 도착해 이미 저장됐으면 거절됩니다. 그때는 끝난 것입니다
      if (isNetworkError(e) || !(await getServerMemo(op.id))) throw e
    }
    return
  }
  if (op.type === 'edit') return sendEdit(user, op)
  // 오프라인에서 지운 뒤 다른 기기에서 고친 메모는 지우지 않고 남깁니다
  const memo = await getServerMemo(op.id)
  if (memo && memo.updatedAt === op.updatedAt) {
    await deleteDoc(doc(memosCol(), op.id))
    logActivity('memo_del', { pub: false })
  }
  if (!memo || memo.updatedAt === op.updatedAt) patchCopy(user.uid, op.id, null)
}

async function sendEdit(user, op) {
  const server = await getServerMemo(op.id)
  if (server?.updatedAt === op.updatedAt) return // 앞서 보낸 것이 이미 저장됨
  if (!server || server.updatedAt !== op.base) {
    // 그사이 다른 기기에서 고치거나 지웠으면, 여기서 쓴 글을 잃지 않게 새 메모로 남깁니다
    return putOp(user.uid, { type: 'add', id: crypto.randomUUID(), content: op.content, createdAt: op.updatedAt })
  }
  await commitEdit(user, op.id, server, { content: op.content, isPublic: server.isPublic, updatedAt: op.updatedAt })
}

// 고친 메모와 사용량을 함께 저장합니다
async function commitEdit(user, id, before, { content, isPublic, updatedAt }) {
  // 비공개였던 메모를 공개로 바꿀 때만 공개 수에 1을 더합니다
  const usage = await chargeUsage(user, charCount(content) - charCount(before?.content), isPublic && before?.isPublic !== true ? 1 : 0)
  const batch = writeBatch(db)
  const changes = { content, isPublic, authorName: await authorNameOf(user), updatedAt }
  batch.update(doc(memosCol(), id), changes)
  if (usage) batch.set(usageRef(user.uid), usage)
  await batch.commit()
  patchCopy(user.uid, id, isPublic ? null : { ...before, ...changes })
  const kind = isPublic === (before?.isPublic === true) ? 'memo_edit' : isPublic ? 'memo_pub' : 'memo_priv'
  logActivity(kind, { pub: isPublic, n: charCount(content), was: charCount(before?.content), id: isPublic ? id : undefined })
}

async function runQueue(user) {
  const done = new Set()
  let changed = false
  for (;;) {
    // 올리는 동안 대기열이 바뀔 수 있어 매번 다시 읽습니다
    const op = loadQueue(user.uid).find((o) => !done.has(`${o.type}:${o.id}`))
    if (!op || auth.currentUser?.uid !== user.uid) return changed
    done.add(`${op.type}:${op.id}`)
    try {
      await inTime(sendOp(user, op), 20000)
      // 올리는 동안 또 고쳤으면 그 변경은 남겨 둡니다
      const now = loadQueue(user.uid).find((o) => o.type === op.type && o.id === op.id)
      if (now && now.content === op.content) removeOp(user.uid, op)
      else if (now) done.delete(`${op.type}:${op.id}`)
      changed = true
    } catch (e) {
      if (isNetworkError(e)) return changed // 다음에 연결되면 이어서
      // 서버가 거절(하루 한도, 이용 제한 등): 글을 잃지 않게 남겨 두고 이유를 보여줍니다
      const current = loadQueue(user.uid).find((o) => o.type === op.type && o.id === op.id)
      if (current) putOp(user.uid, { ...current, error: e instanceof DailyLimitError ? e.message : t('서버가 저장을 거절했어요.') })
    }
  }
}

// 대기 중인 추가·삭제를 서버에 올립니다. 동시에 여러 번 불러도(다른 탭 포함) 한 번에 하나만 돕니다.
let flushing = null
export function flushQueue(user) {
  if (!isCloud(user) || offlineNow() || loadQueue(user.uid).length === 0) return Promise.resolve(false)
  flushing ??= (navigator.locks ? navigator.locks.request('recordish-sync', () => runQueue(user)) : runQueue(user))
    .catch((e) => {
      console.warn('오프라인 변경을 올리지 못했습니다:', e)
      return false
    })
    .finally(() => {
      flushing = null
    })
  return flushing
}

// ---------- 공개 함수 ----------
// 색인(uid + isPublic + createdAt desc)이 아직 없으면 true. 그동안은 예전처럼 전부 불러옵니다
let noIndex = false
// 작성 시각(createdAt)이 없는 예전 메모가 없다고 확인된 목록 (`${uid}:${isPublic}`)
const noLegacy = new Set()

// 내 메모 전부 (색인이 없을 때, 작성 시각이 없는 예전 메모가 있을 때)
async function getAllMine(user, isPublic) {
  const snap = await inTime(getDocs(query(memosCol(), where('uid', '==', user.uid), where('isPublic', '==', isPublic))), 15000)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() })).sort(byNewest)
}

// 작성 시각순으로 읽으면 createdAt 이 없는 메모는 빠집니다. 끝까지 읽었을 때 개수를 세어 빠진 것이 있는지 봅니다
async function hasLegacy(user, isPublic, loaded) {
  const key = `${user.uid}:${isPublic}`
  if (noLegacy.has(key)) return false
  try {
    const mine = query(memosCol(), where('uid', '==', user.uid), where('isPublic', '==', isPublic))
    if ((await inTime(getCount(mine))).data().count > loaded) return true
    noLegacy.add(key)
  } catch (e) {
    console.warn('메모 수를 확인하지 못했습니다:', e)
  }
  return false
}

// 내 메모 중 공개(isPublic=true) 또는 비공개(false)를 작성 시각 최신순으로 size 개씩 가져옵니다.
// cursor: 이전 페이지가 돌려준 next 값 (첫 페이지는 생략)
// 반환: { memos, next, all }  next 가 null 이면 더 없음, all 이 true 이면 이어 붙일 페이지가 아니라 목록 전체
// 올리지 못한 변경은 겹치지 않은 서버 목록입니다 (화면에서 withPending 으로 겹침)
export async function getMyMemos(user, isPublic, { cursor = null, size = PAGE_SIZE } = {}) {
  if (!isCloud(user)) {
    // Firebase 모드인데 로그인 전이면 빈 목록
    return { memos: db ? [] : readAll().filter((m) => m.isPublic === isPublic).sort(byNewest), next: null, all: true }
  }
  if (!isPublic && !cursor) await flushQueue(user)
  let memos = null
  let next = null
  if (!noIndex) {
    const parts = [where('uid', '==', user.uid), where('isPublic', '==', isPublic), orderBy('createdAt', 'desc')]
    if (cursor) parts.push(startAfter(cursor.doc))
    parts.push(limit(size + 1)) // 하나 더 읽어서 다음 페이지가 있는지 확인
    try {
      const { docs } = await inTime(getDocs(query(memosCol(), ...parts)), 15000)
      memos = docs.slice(0, size).map((d) => ({ id: d.id, ...d.data() }))
      const loaded = (cursor?.loaded ?? 0) + memos.length
      if (docs.length > size) next = { doc: docs[size - 1], createdAt: memos[size - 1].createdAt, loaded }
      else if (await hasLegacy(user, isPublic, loaded)) memos = null
    } catch (e) {
      if (e.code !== 'failed-precondition') throw e
      noIndex = true
      console.warn('내 메모 색인이 없어 전부 불러옵니다:', e)
    }
  }
  const all = memos === null
  if (all) memos = await getAllMine(user, isPublic)
  await syncAuthorName(user, memos)
  if (!isPublic) saveCopyPage(user.uid, memos, { newest: all ? null : cursor?.createdAt, oldest: next?.createdAt })
  else if (all || !cursor) saveList(user, ':public', memos.slice(0, PAGE_SIZE))
  return { memos, next, all }
}

// 공개 메모를 작성 시각 최신순으로 PAGE_SIZE 개씩 가져옵니다.
// cursor: 이전 페이지가 돌려준 next 값 (첫 페이지는 생략)
// 반환: { memos, next }  next 가 null 이면 더 없음
export async function getPublicMemos(user = null, cursor = null) {
  if (db) {
    const parts = [where('isPublic', '==', true), orderBy('createdAt', 'desc')]
    if (cursor) parts.push(startAfter(cursor))
    parts.push(limit(PAGE_SIZE + 1)) // 하나 더 읽어서 다음 페이지가 있는지 확인
    const snap = await inTime(getDocs(query(memosCol(), ...parts)), 15000)
    const docs = snap.docs.slice(0, PAGE_SIZE)
    const memos = docs.map((d) => ({ id: d.id, ...d.data() }))
    if (!cursor) saveList(user, ':all', memos)
    return {
      memos,
      next: snap.docs.length > PAGE_SIZE ? docs[docs.length - 1] : null,
    }
  }
  const all = readAll().filter((m) => m.isPublic).sort(byNewest)
  const start = cursor ?? 0
  return {
    memos: all.slice(start, start + PAGE_SIZE),
    next: all.length > start + PAGE_SIZE ? start + PAGE_SIZE : null,
  }
}

export async function createMemo(user, { content, isPublic = false }) {
  const now = Date.now()
  const id = crypto.randomUUID()
  if (isCloud(user)) {
    const op = { type: 'add', id, content, createdAt: now }
    if (!isPublic && offlineNow()) return putOp(user.uid, op)
    try {
      await inTime(commitNewMemo(user, id, { content, isPublic, createdAt: now }))
    } catch (e) {
      // 공개 메모는 하루 한도와 규칙 동의를 서버에서 확인해야 해서 대기열에 넣지 않습니다
      if (isPublic || !isNetworkError(e)) throw e
      putOp(user.uid, { ...op, tried: true })
    }
    return
  }
  writeAll([{ id, content, isPublic, createdAt: now, updatedAt: now }, ...readAll()])
}

export async function updateMemo(user, id, { content, isPublic }) {
  const updatedAt = Date.now()
  if (isCloud(user)) {
    const queue = loadQueue(user.uid)
    const adding = queue.find((o) => o.type === 'add' && o.id === id)
    const editing = queue.find((o) => o.type === 'edit' && o.id === id)
    const base = editing?.base ?? adding?.createdAt ?? loadCopy(user.uid)?.memos.find((m) => m.id === id)?.updatedAt
    const queueEdit = () => {
      // 아직 한 번도 보내지 않은 새 메모는 그 글만 바꾸면 됩니다
      if (adding && !adding.tried) return putOp(user.uid, { ...adding, content, error: undefined })
      if (adding?.error) putOp(user.uid, { ...adding, error: undefined })
      putOp(user.uid, { type: 'edit', id, content, updatedAt, base })
    }
    if (!isPublic && base && (adding || editing || offlineNow())) return queueEdit()
    const save = async () => {
      const before = (await getDoc(doc(memosCol(), id))).data()
      await commitEdit(user, id, before, { content, isPublic, updatedAt })
    }
    try {
      if (adding || editing) await flushQueue(user) // 공개로 바꾸기 전에, 기다리던 변경부터 올립니다
      await inTime(save())
    } catch (e) {
      // 공개로 바꾸는 것은 하루 한도와 규칙 동의를 서버에서 확인해야 해서 대기열에 넣지 않습니다
      if (isPublic || !base || !isNetworkError(e)) throw e
      queueEdit()
    }
    return
  }
  writeAll(readAll().map((m) => (m.id === id ? { ...m, content, isPublic, updatedAt } : m)))
}

// 서버를 기다리지 않고 바로 보여줄, 이 기기에 저장된 목록. 없으면 null
export const getSavedPublic = (user, mode) => (db ? loadList(user, mode === 'all' ? ':all' : ':public') : null)

export async function deleteMemo(user, id) {
  if (isCloud(user)) {
    const waiting = loadQueue(user.uid).find((o) => o.type === 'add' && o.id === id)
    if (waiting) {
      // 아직 올리지 않은 메모는 대기열에서 빼면 끝. 보낸 적이 있으면 서버에 있을 수 있어 삭제도 예약합니다
      if (waiting.tried) putOp(user.uid, { type: 'delete', id, updatedAt: waiting.createdAt })
      removeOp(user.uid, waiting)
      return
    }
    const edit = loadQueue(user.uid).find((o) => o.type === 'edit' && o.id === id)
    if (edit) removeOp(user.uid, edit)
    const copied = loadCopy(user.uid)?.memos.find((m) => m.id === id) // 비공개 메모만 있음
    const op = copied && { type: 'delete', id, updatedAt: copied.updatedAt }
    if (op && offlineNow()) return putOp(user.uid, op)
    try {
      await inTime(deleteDoc(doc(memosCol(), id)))
      patchCopy(user.uid, id, null)
      logActivity('memo_del', { pub: !copied, id: copied ? undefined : id })
    } catch (e) {
      if (!op || !isNetworkError(e)) throw e
      putOp(user.uid, op)
    }
    return
  }
  writeAll(readAll().filter((m) => m.id !== id))
}

// 회원 탈퇴용: 내 메모(공개·비공개 전부), 하루 사용량, 프로필, 신고 기록, 차단 목록, 예전 위치의 메모를 모두 지웁니다.
// 한 번에 지울 수 있는 개수(500)를 넘지 않도록 나눠서 지웁니다.
export async function deleteAllMyData(user) {
  if (!isCloud(user)) return
  await deleteMySafetyData(user) // 내 신고 기록, 차단 목록·규칙 동의
  const refs = [
    ...(await getDocs(query(memosCol(), where('uid', '==', user.uid)))).docs.map((d) => d.ref),
    ...(await getDocs(collection(db, 'users', user.uid, 'memos'))).docs.map((d) => d.ref),
    usageRef(user.uid),
    profileRef(user.uid),
    doc(db, 'members', user.uid),
  ]
  for (let i = 0; i < refs.length; i += 400) {
    const batch = writeBatch(db)
    refs.slice(i, i + 400).forEach((ref) => batch.delete(ref))
    await batch.commit()
  }
}
