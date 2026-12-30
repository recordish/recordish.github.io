// 활동 기록: 회원이 한 일을 한 건씩, 최신 것부터
import { useEffect, useMemo, useState } from 'react'
import { adminEvents, SERVICES } from '../services/ssoService'
import { activityText, activityWhere, KINDS, pastActivity } from './activityLog'
import { dayKey, num, serviceColor } from './labels'
import { Card, Choice, Failed } from './ui'

const STEP = 100
const time = (at) => new Date(at + 324e5).toISOString().slice(11, 19)
const WEEK = ['일', '월', '화', '수', '목', '금', '토']
const dayTitle = (key) => `${Number(key.slice(0, 4))}년 ${Number(key.slice(5, 7))}월 ${Number(key.slice(8))}일 (${WEEK[new Date(key).getUTCDay()]})`
const fullDay = (at) => dayTitle(dayKey(at))

export function Activity({ data, people, user }) {
  const [uid, setUid] = useState('')
  const [text, setText] = useState('')
  const [service, setService] = useState('')
  const [kind, setKind] = useState('')
  const [shown, setShown] = useState(STEP)
  const [log, setLog] = useState({ key: null, list: [], next: null, from: 0, error: '' })
  const [busy, setBusy] = useState(false)
  const key = `${data.at}|${uid}|${service}|${kind}`

  const params = (before) => Object.fromEntries(Object.entries({ uid, svc: service, act: KINDS[kind]?.[1].join(','), before }).filter(([, v]) => v))
  useEffect(() => {
    let alive = true
    adminEvents(user, params()).then(
      (r) => alive && setLog({ key, list: r.list, next: r.next, from: r.from, error: '' }),
      (e) => alive && setLog({ key, list: [], next: null, from: 0, error: e.message }),
    )
    return () => {
      alive = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- key 가 바뀔 때만 처음부터 다시 받습니다
  }, [key, user])

  const names = useMemo(() => new Map(people.map((p) => [p.uid, p.name])), [people])
  const memos = useMemo(() => new Map((data.memos.error ? [] : data.memos.list).map((m) => [m.id, m.content])), [data.memos])
  const loading = log.key !== key
  const list = useMemo(() => {
    const events = log.list
    // 서버 기록을 아직 다 받지 않았으면, 받은 데까지만 다른 자료를 섞어야 순서가 맞습니다
    const oldest = log.next ? events.at(-1).at : 0
    const acts = KINDS[kind]?.[1]
    const past = pastActivity(data, people, events).filter((e) => e.at >= oldest && (!uid || e.uid === uid) && (!service || e.svc === service) && (!acts || acts.includes(e.act)))
    return [...events, ...past].sort((a, b) => b.at - a.at)
  }, [log, data, people, uid, service, kind])

  const change = (set) => (v) => {
    set(v)
    setShown(STEP)
  }
  const more = async () => {
    if (list.length > shown || !log.next) return setShown((n) => n + STEP)
    setBusy(true)
    try {
      const r = await adminEvents(user, params(log.next))
      setLog((l) => (l.key === key ? { ...l, list: [...l.list, ...r.list], next: r.next } : l))
      setShown((n) => n + STEP)
    } catch (e) {
      alert(`더 불러오지 못했습니다. (${e.message})`)
    } finally {
      setBusy(false)
    }
  }
  const q = text.trim().toLowerCase()
  const found = q && !uid ? people.filter((p) => p.name.toLowerCase().includes(q) || p.uid.toLowerCase().includes(q)).slice(0, 8) : []
  const pick = (id) => {
    change(setUid)(id)
    setText('')
  }
  const days = []
  for (const e of list.slice(0, shown)) {
    const d = dayKey(e.at)
    if (days.at(-1)?.[0] !== d) days.push([d, []])
    days.at(-1)[1].push(e)
  }

  return (
    <>
      {data.members.error && <Failed what="Recordish 회원" error={data.members.error} />}
      {log.error && !loading && <Failed what="세세한 활동 기록" error={log.error} />}
      {!loading && log.from > data.at && <p className="failed">화면 열기, 메모 작성, 게임 저장 같은 세세한 기록은 방침에 알린 {fullDay(log.from)}부터 저절로 쌓입니다. 지금은 이미 남아 있는 기록만 보입니다.</p>}
      <div className="tools">
        {uid ? <button type="button" onClick={() => pick('')}>{names.get(uid) || uid.slice(0, 8)} ✕</button> : <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="회원 이름 또는 UID" aria-label="회원 고르기" />}
        <select value={service} onChange={(e) => change(setService)(e.target.value)} aria-label="서비스">
          <option value="">모든 서비스</option>
          {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>
      {q && !uid && <div className="choice">{found.length ? found.map((p) => <button type="button" key={p.uid} onClick={() => pick(p.uid)}>{p.name || p.uid.slice(0, 8)}</button>) : <span className="sub">맞는 회원이 없습니다.</span>}</div>}
      <Choice label="종류" value={kind} onChange={change(setKind)} options={[['', '전체'], ...Object.entries(KINDS).map(([k, [name]]) => [k, name])]} />
      <Card note="최신순입니다. 이름을 누르면 그 회원의 활동만 봅니다. 비공개 메모의 내용과 IP 주소는 남기지 않고, 세세한 기록은 90일 뒤에 지웁니다.">
        {loading ? <p className="note">불러오는 중…</p> : !list.length ? <p className="note">조건에 맞는 활동이 없습니다.</p> : days.map(([d, rows]) => (
          <section key={d}>
            <h3 className="day">{dayTitle(d)}</h3>
            <ul className="log">
              {rows.map((e) => (
                <li key={`${e.act}-${e.id}`}>
                  <time dateTime={new Date(e.at).toISOString()}>{time(e.at)}</time>
                  <div>
                    <button type="button" className="who" onClick={() => pick(e.uid)}>{names.get(e.uid) || e.uid.slice(0, 8)}</button> {activityText(e)}
                    {e.d.id && memos.has(e.d.id) && <p className="quote">{memos.get(e.d.id)}</p>}
                    <span className="sub"><i style={{ background: serviceColor(e.svc) }} />{activityWhere(e)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!loading && (list.length > shown || log.next) && <button type="button" onClick={more} disabled={busy}>{busy ? '불러오는 중…' : list.length > shown ? `더 보기 (${num(list.length - shown)}${log.next ? '건 이상' : '건'} 남음)` : '더 보기'}</button>}
      </Card>
    </>
  )
}
