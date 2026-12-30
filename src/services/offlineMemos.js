// 메모의 오프라인 사본과, 오프라인에서 한 비공개 메모 추가·수정·삭제 대기열 (localStorage)
// recordish:offline:{uid} = { savedAt, memos }
// recordish:offline:{uid}:{public|all} = { savedAt, memos }  ← 내가 쓴 공개메모, 공개메모 전체 첫 페이지
// - 목록을 서버에서 받을 때마다 통째로 새로 저장합니다
// - 암호화하지 않은 사본이므로, 로그아웃·계정 삭제·로그인이 풀렸을 때 바로 지웁니다
// - 저장 공간이 없거나 막혀 있어도 앱은 그대로 동작합니다 (오프라인 읽기만 안 됨)
import { auth } from '../firebase/config'
import { t } from '../i18n'

const PREFIX = 'recordish:offline:'

export function loadCopy(uid, list = '') {
  try {
    const copy = JSON.parse(localStorage.getItem(PREFIX + uid + list))
    return Array.isArray(copy?.memos) ? copy : null
  } catch {
    return null
  }
}

export function saveCopy(uid, memos, savedAt = Date.now(), list = '') {
  // 불러오는 사이에 로그아웃했으면 저장하지 않습니다
  if (auth?.currentUser?.uid !== uid) return
  try {
    localStorage.setItem(PREFIX + uid + list, JSON.stringify({ savedAt, memos }))
  } catch (e) {
    console.warn('오프라인 사본을 저장하지 못했습니다:', e)
  }
}

// 서버에서 받은 한 페이지를 사본에 합칩니다. 아직 안 읽은 메모는 사본에 있던 것을 그대로 둡니다 (오프라인에서 전부 보이도록)
// newest: 앞 페이지 마지막 메모의 작성 시각 (첫 페이지는 없음), oldest: 이 페이지 마지막 메모의 작성 시각 (더 없으면 없음)
// 그 사이에 있는데 이번에 안 온 메모는 다른 기기에서 지웠거나 공개로 바꾼 것이라 뺍니다
export function saveCopyPage(uid, page, { newest = null, oldest = null }) {
  const ids = new Set(page.map((m) => m.id))
  const rest = (loadCopy(uid)?.memos ?? []).filter(
    (m) =>
      !ids.has(m.id) &&
      ((newest !== null && m.createdAt >= newest) || (oldest !== null && (m.createdAt === undefined || m.createdAt <= oldest))),
  )
  saveCopy(uid, [...page, ...rest])
}

// 메모를 쓰고 고치고 지운 직후 사본에도 반영합니다 (바로 다음에 인터넷이 끊겨도 맞게 보이도록)
// memo 가 null 이면 사본에서 뺍니다 (삭제, 비공개→공개)
export function patchCopy(uid, id, memo) {
  const copy = loadCopy(uid)
  if (!copy) return
  const before = copy.memos.find((m) => m.id === id)
  const rest = copy.memos.filter((m) => m.id !== id)
  saveCopy(uid, memo ? [{ ...before, ...memo, id }, ...rest] : rest, copy.savedAt)
}

// 공개메모 목록 사본: list 는 ':public'(내가 쓴 공개메모) 또는 ':all'(전체 첫 페이지, 로그인 전에는 guest)
export const loadList = (user, list) => loadCopy(user?.uid ?? 'guest', list)?.memos ?? null

export function saveList(user, list, memos) {
  if (user) return saveCopy(user.uid, memos, Date.now(), list)
  try {
    localStorage.setItem(`${PREFIX}guest${list}`, JSON.stringify({ savedAt: Date.now(), memos }))
  } catch {
    // 저장 공간이 없으면 오프라인에서 안 보일 뿐입니다
  }
}

// keepUid 의 사본만 남기고 모두 지웁니다 (생략하면 전부)
export function clearCopies(keepUid = null) {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX) && !key.startsWith(PREFIX + keepUid) && !key.startsWith(`${PREFIX}guest`))
      .forEach((key) => localStorage.removeItem(key))
  } catch {
    // 저장소를 못 쓰면 지울 것도 없습니다
  }
}

// ---------- 아직 서버에 올리지 못한 변경 (비공개 메모 추가·수정·삭제) ----------
// recordish:queue:{uid} = [{ type: 'add', id, content, createdAt, tried?, error? }
//   | { type: 'edit', id, content, updatedAt, base, error? } | { type: 'delete', id, updatedAt }]
// - base: 고치기 전 서버 메모의 수정 시각. 그사이 다른 기기에서 바뀌었으면 덮어쓰지 않고 새 메모로 남깁니다
// - tried: 서버로 보낸 적이 있음 (응답만 못 받았을 수 있어, 다시 올리기 전에 이미 있는지 확인)
// - 아직 저장되지 않은 글이므로 로그인이 저절로 풀렸을 때는 지우지 않고, 직접 로그아웃하거나 계정을 삭제할 때만 지웁니다
const QUEUE = 'recordish:queue:'

export function loadQueue(uid) {
  try {
    const queue = JSON.parse(localStorage.getItem(QUEUE + uid))
    return Array.isArray(queue) ? queue : []
  } catch {
    return []
  }
}

function writeQueue(uid, queue) {
  try {
    if (queue.length === 0) localStorage.removeItem(QUEUE + uid)
    else localStorage.setItem(QUEUE + uid, JSON.stringify(queue))
  } catch {
    // 사본과 달리 실패를 알려야 합니다 (글이 사라지지 않게)
    throw new Error(t('이 기기의 저장 공간이 부족해 저장하지 못했어요.'))
  }
}

const sameOp = (a, b) => a.type === b.type && a.id === b.id

// 대기열에 넣습니다 (같은 변경이 있으면 바꿈)
export function putOp(uid, op) {
  const queue = loadQueue(uid)
  writeQueue(uid, queue.some((o) => sameOp(o, op)) ? queue.map((o) => (sameOp(o, op) ? op : o)) : [...queue, op])
}

export function removeOp(uid, op) {
  writeQueue(uid, loadQueue(uid).filter((o) => !sameOp(o, op)))
}

export function clearQueue(uid) {
  try {
    localStorage.removeItem(QUEUE + uid)
  } catch {
    // 무시
  }
}

// 서버(또는 사본) 목록에 아직 올리지 못한 추가·수정·삭제를 겹쳐서 보여줍니다
export function withPending(uid, memos) {
  const queue = loadQueue(uid)
  if (queue.length === 0) return memos
  const deleted = new Set(queue.filter((o) => o.type === 'delete').map((o) => o.id))
  const known = new Set(memos.map((m) => m.id))
  const added = queue
    .filter((o) => o.type === 'add' && !known.has(o.id))
    .map(({ id, content, createdAt, error }) => ({
      id, uid, content, isPublic: false, createdAt, updatedAt: createdAt, pending: true, pendingError: error,
    }))
  const edits = new Map(queue.filter((o) => o.type === 'edit').map((o) => [o.id, o]))
  return [...added, ...memos]
    .filter((m) => !deleted.has(m.id))
    .map((m) => {
      const edit = edits.get(m.id)
      return edit ? { ...m, content: edit.content, updatedAt: edit.updatedAt, pending: true, pendingError: edit.error } : m
    })
}

// 서버에 연결되지 않을 때 보여줄 목록. 사본도 대기 중인 메모도 없으면 null
export function loadOffline(uid) {
  const copy = loadCopy(uid)
  if (!copy && loadQueue(uid).length === 0) return null
  return { savedAt: copy?.savedAt ?? null, memos: withPending(uid, copy?.memos ?? []) }
}
