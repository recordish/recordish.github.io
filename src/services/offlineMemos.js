// 비공개 메모의 오프라인 사본 (localStorage, 읽기 전용)
// recordish:offline:{uid} = { savedAt, memos }
// - 나만보기 목록을 서버에서 받을 때마다 통째로 새로 저장합니다
// - 암호화하지 않은 사본이므로, 로그아웃·계정 삭제·로그인이 풀렸을 때 바로 지웁니다
// - 저장 공간이 없거나 막혀 있어도 앱은 그대로 동작합니다 (오프라인 읽기만 안 됨)
import { auth } from '../firebase/config'

const PREFIX = 'recordish:offline:'

export function loadCopy(uid) {
  try {
    const copy = JSON.parse(localStorage.getItem(PREFIX + uid))
    return Array.isArray(copy?.memos) ? copy : null
  } catch {
    return null
  }
}

export function saveCopy(uid, memos, savedAt = Date.now()) {
  // 불러오는 사이에 로그아웃했으면 저장하지 않습니다
  if (auth?.currentUser?.uid !== uid) return
  try {
    localStorage.setItem(PREFIX + uid, JSON.stringify({ savedAt, memos }))
  } catch (e) {
    console.warn('오프라인 사본을 저장하지 못했습니다:', e)
  }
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

// keepUid 의 사본만 남기고 모두 지웁니다 (생략하면 전부)
export function clearCopies(keepUid = null) {
  try {
    Object.keys(localStorage)
      .filter((key) => key.startsWith(PREFIX) && key !== PREFIX + keepUid)
      .forEach((key) => localStorage.removeItem(key))
  } catch {
    // 저장소를 못 쓰면 지울 것도 없습니다
  }
}
