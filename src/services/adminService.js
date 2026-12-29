// 관리자 페이지 (운영자 전용, 보기만 함)
// 운영자: Firebase 콘솔에서 admins/{uid} 문서를 만든 계정. 실제 접근 제한은 firestore.rules 가 합니다.
import { collection, doc, getDoc, getDocs } from 'firebase/firestore/lite'
import { db } from '../firebase/config'
import { natureName } from '../utils/defaultName'

export async function checkAdmin(user) {
  if (!db || !user) return false
  try {
    return (await getDoc(doc(db, 'admins', user.uid))).exists()
  } catch {
    return false // 보안 규칙이 아직 새 버전이 아닐 때 등
  }
}

// 가입자 목록 (최근 가입 순, 가입일을 모르는 계정은 맨 뒤)
export async function loadMembers() {
  const [profiles, members] = await Promise.all([
    getDocs(collection(db, 'profiles')),
    getDocs(collection(db, 'members')),
  ])
  const invited = new Map(members.docs.map((d) => [d.id, d.data()]))
  const profileOf = new Map(profiles.docs.map((d) => [d.id, d.data()]))
  // 초대 가입은 했지만 프로필이 아직 없는 계정도 포함합니다
  return [...new Set([...profileOf.keys(), ...invited.keys()])]
    .map((uid) => {
      const p = profileOf.get(uid) ?? {}
      return {
        uid,
        name: p.name || natureName(uid),
        invited: invited.has(uid),
        joinedAt: p.joinedAt ?? invited.get(uid)?.joinedAt ?? null,
        lastVisitAt: p.lastVisitAt ?? null,
        visitCount: p.visitCount ?? 0,
        privateMemos: p.privateMemos ?? null,
        publicMemos: p.publicMemos ?? null,
      }
    })
    .sort((a, b) => (b.joinedAt ?? 0) - (a.joinedAt ?? 0) || (b.lastVisitAt ?? 0) - (a.lastVisitAt ?? 0))
}
