import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { checkAdmin, loadMembers } from '../services/adminService'
import { fullDateTime } from '../utils/relativeTime'

const WEEK = 7 * 24 * 60 * 60 * 1000

// 관리자 페이지 (#/admin): 가입자 현황. 운영자(admins/{uid})만 볼 수 있습니다.
export default function AdminPage() {
  const { user } = useAuth()
  // status: loading | denied | error | ready
  const [state, setState] = useState({ status: 'loading', list: [], at: 0 })

  const load = useCallback(async () => {
    if (!(await checkAdmin(user))) return { status: 'denied', list: [], at: 0 }
    try {
      return { status: 'ready', list: await loadMembers(), at: Date.now() }
    } catch (e) {
      return { status: 'error', list: [], at: 0, message: e.message }
    }
  }, [user])

  useEffect(() => {
    let alive = true
    load().then((next) => alive && setState(next))
    return () => {
      alive = false
    }
  }, [load])

  const refresh = async () => {
    setState((s) => ({ ...s, status: 'loading' }))
    setState(await load())
  }

  const { status, list, at, message } = state
  if (status === 'loading') return <p className="empty">불러오는 중…</p>
  if (status === 'denied') return <p className="empty">운영자만 볼 수 있는 화면이에요.</p>

  const isRecent = (ts) => ts !== null && at - ts < WEEK
  const unknown = list.filter((m) => m.joinedAt === null).length
  const uncounted = list.filter((m) => m.privateMemos === null).length
  const sum = (field) => list.reduce((total, m) => total + (m[field] ?? 0), 0)
  const times = (n) => (n === null ? '아직 모름' : `${n.toLocaleString()}회`)

  return (
    <div className="mypage">
      <h2 className="page-title">관리자 페이지</h2>

      {status === 'error' ? (
        <p className="error">가입자 현황을 불러오지 못했습니다: {message}</p>
      ) : (
        <>
          <section className="card">
            <h3>가입자 현황</h3>
            <dl className="info-list">
              <dt>전체</dt>
              <dd>{list.length.toLocaleString()}명</dd>
              <dt>최근 7일 가입</dt>
              <dd>{list.filter((m) => isRecent(m.joinedAt)).length.toLocaleString()}명</dd>
              <dt>최근 7일 접속</dt>
              <dd>{list.filter((m) => isRecent(m.lastVisitAt)).length.toLocaleString()}명</dd>
              <dt>개인메모 작성</dt>
              <dd>{times(sum('privateMemos'))}</dd>
              <dt>공개메모 작성</dt>
              <dd>{times(sum('publicMemos'))}</dd>
            </dl>
            {unknown > 0 && (
              <p className="hint admin-note">
                {unknown.toLocaleString()}명은 가입일을 아직 몰라요. 그 사람이 다시 접속하면 채워집니다.
              </p>
            )}
            {uncounted > 0 && (
              <p className="hint admin-note">
                {uncounted.toLocaleString()}명은 메모 작성 횟수를 아직 몰라 합계에서 빠졌어요. 그 사람이 다시 접속하면 채워집니다.
              </p>
            )}
          </section>

          {list.map((m) => (
            <section className="card" key={m.uid}>
              <h3>
                {m.name}
                {m.uid === user.uid && ' (나)'}
                {isRecent(m.joinedAt) && <span className="badge admin-new">새 가입</span>}
              </h3>
              <dl className="info-list">
                <dt>가입일</dt>
                <dd>{m.joinedAt ? fullDateTime(m.joinedAt) : '아직 모름'}</dd>
                <dt>마지막 접속</dt>
                <dd>{m.lastVisitAt ? fullDateTime(m.lastVisitAt) : '-'}</dd>
                <dt>접속 횟수</dt>
                <dd>{m.visitCount.toLocaleString()}회</dd>
                <dt>개인메모 작성</dt>
                <dd>{times(m.privateMemos)}</dd>
                <dt>공개메모 작성</dt>
                <dd>{times(m.publicMemos)}</dd>
                <dt>가입 방법</dt>
                <dd>{m.invited ? '이메일 (초대 코드)' : 'Google'}</dd>
                <dt>UID</dt>
                <dd>{m.uid}</dd>
              </dl>
            </section>
          ))}
        </>
      )}

      <button type="button" onClick={refresh}>새로고침</button>
      <p className="links"><Link to="/account">← 마이페이지로</Link></p>
    </div>
  )
}
