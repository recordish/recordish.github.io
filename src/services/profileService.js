// 내 프로필: profiles/{uid} = { name, visitCount, lastVisitAt, prevVisitAt, joinedAt }
// - name: 공개 메모에 표시되는 이름. 없으면(null) 기본값 = "Running Wolf" 같은 영어 이름 (utils/defaultName.js)
// - visitCount: 접속 횟수 (앱을 열 때마다 1, 같은 창에서 새로고침은 세지 않음)
// - lastVisitAt: 이번 접속 시각 / prevVisitAt: 그 전 접속 시각 (마이페이지의 "마지막 접속")
// - joinedAt: 가입 시각 (관리자 페이지용, 한 번 적으면 바뀌지 않음)
// - privateMemos, publicMemos: 비공개·공개 메모를 새로 쓴 횟수 (관리자 페이지용, 줄지 않음)
import { collection, doc, getCount, getDoc, getDocs, increment, query, setDoc, where, writeBatch } from 'firebase/firestore/lite'
import { db } from '../firebase/config'
import { natureName } from '../utils/defaultName'
import { t } from '../i18n'
import { logActivity } from './activityService'

export const NAME_MAX = 20
const profileRef = (uid) => doc(db, 'profiles', uid)

// 지금 로그인한 사람의 프로필을 기억해 둡니다 (메모 작성 때 이름을 바로 쓰기 위해)
let cache = { uid: null, data: null }

export const defaultName = (user) => natureName(user?.uid)

export async function loadProfile(user) {
  if (!db || !user) return null
  if (cache.uid === user.uid && cache.data) return cache.data
  const snap = await getDoc(profileRef(user.uid))
  cache = { uid: user.uid, data: snap.exists() ? snap.data() : {} }
  return cache.data
}

// 공개 메모에 쓸 작성자 이름 (프로필을 아직 안 불러왔으면 불러옵니다)
export async function getAuthorName(user) {
  const profile = await loadProfile(user).catch(() => null)
  return profile?.name || defaultName(user)
}

// 가입 시각이 아직 없으면 적어 둡니다.
// 보안 규칙이 아직 새 버전이 아니면 거부되므로, 실패해도 다른 기능에 영향이 없게 따로 저장합니다.
async function recordJoinedAt(user, profile) {
  const joinedAt = new Date(user.metadata.creationTime).getTime()
  if (profile.joinedAt || !joinedAt) return
  try {
    await setDoc(profileRef(user.uid), { joinedAt }, { merge: true })
    if (cache.uid === user.uid) cache = { uid: user.uid, data: { ...cache.data, joinedAt } }
  } catch (e) {
    console.warn('가입일을 기록하지 못했습니다:', e)
  }
}

// 메모 작성 횟수 (관리자 페이지용). 메모 내용은 담지 않고 숫자만 적습니다.
// - 새로 쓸 때만 1씩 늘고, 지우거나 공개 여부를 바꿔도 그대로입니다.
// - 기록이 아직 없는 계정은 지금 남아 있는 메모 수로 시작합니다 (방금 쓴 메모도 이미 포함됨).
// 보안 규칙이 아직 새 버전이 아니면 거부되므로, 실패해도 메모 저장에 영향이 없게 따로 저장합니다.
// written: 방금 쓴 메모의 공개 여부 (true/false). 생략하면 기록이 없을 때 시작값만 채웁니다.
export async function recordMemoCount(user, written) {
  try {
    const known = cache.uid === user.uid && cache.data?.privateMemos !== undefined
    if (known && written === undefined) return
    const snap = await getDoc(profileRef(user.uid))
    const saved = snap.exists() ? snap.data() : {}
    let next
    if (saved.privateMemos === undefined || saved.publicMemos === undefined) {
      const countOf = async (isPublic) =>
        (await getCount(query(collection(db, 'memos'), where('uid', '==', user.uid), where('isPublic', '==', isPublic)))).data().count
      const [privateMemos, publicMemos] = await Promise.all([countOf(false), countOf(true)])
      next = { privateMemos, publicMemos }
      await setDoc(profileRef(user.uid), next, { merge: true })
    } else {
      next = { privateMemos: saved.privateMemos, publicMemos: saved.publicMemos }
      if (written !== undefined) {
        const field = written ? 'publicMemos' : 'privateMemos'
        await setDoc(profileRef(user.uid), { [field]: increment(1) }, { merge: true })
        next[field] += 1
      }
    }
    if (cache.uid === user.uid) cache = { uid: user.uid, data: { ...cache.data, ...next } }
  } catch (e) {
    console.warn('메모 작성 횟수를 기록하지 못했습니다:', e)
  }
}

// 앱을 열 때 한 번: 접속 횟수 +1, 이번/이전 접속 시각 기록
export async function recordVisit(user) {
  const profile = await loadProfile(user)
  const key = `recordish:visit:${user.uid}`
  let counted = false
  try {
    counted = sessionStorage.getItem(key) === '1'
  } catch {
    // 저장소를 못 쓰면 매번 새 접속으로 셉니다
  }
  if (counted) {
    recordJoinedAt(user, profile).then(() => recordMemoCount(user))
    return profile
  }
  const next = {
    visitCount: (profile.visitCount ?? 0) + 1,
    lastVisitAt: Date.now(),
    prevVisitAt: profile.lastVisitAt ?? null,
  }
  await setDoc(profileRef(user.uid), next, { merge: true })
  try {
    sessionStorage.setItem(key, '1')
  } catch {
    // 무시
  }
  cache = { uid: user.uid, data: { ...profile, ...next } }
  recordJoinedAt(user, profile).then(() => recordMemoCount(user))
  return cache.data
}

// 이름 확인: 앞뒤 공백 제거, 1~20자, 줄바꿈 불가
export function validateName(raw) {
  const name = raw.trim()
  if (!name) return { error: t('이름을 입력해 주세요.') }
  if (/[\r\n]/.test(name)) return { error: t('이름에 줄바꿈은 쓸 수 없어요.') }
  if (name.length > NAME_MAX) return { error: t('이름은 {0}자까지 쓸 수 있어요.', NAME_MAX) }
  return { name }
}

// 이름 바꾸기 (null 이면 기본값으로). 이미 쓴 내 메모의 작성자 이름도 함께 바꿉니다.
export async function updateName(user, name) {
  await setDoc(profileRef(user.uid), { name }, { merge: true })
  logActivity('name', { k: name ? 'set' : 'reset' })
  cache = { uid: user.uid, data: { ...(cache.uid === user.uid ? cache.data : {}), name } }
  const shown = name || defaultName(user)
  const mine = await getDocs(query(collection(db, 'memos'), where('uid', '==', user.uid)))
  const stale = mine.docs.filter((d) => d.data().authorName !== shown)
  for (let i = 0; i < stale.length; i += 400) {
    const batch = writeBatch(db)
    stale.slice(i, i + 400).forEach((d) => batch.update(d.ref, { authorName: shown }))
    await batch.commit()
  }
  return cache.data
}

export function clearProfileCache() {
  cache = { uid: null, data: null }
}

export { profileRef }
