// 모든 서비스를 함께 보는 화면: 대시보드, 회원, 서비스 비교, 로그인 기록, 시스템
import { useEffect, useMemo, useState } from 'react'
import { SERVICES } from '../services/ssoService'
import { loadSystem } from './data'
import { countryName, DAY, dateTime, dayKey, DEVICES, LANGS, lastDays, num, percent, SERVICE_NAME, serviceColor, SYSTEMS } from './labels'
import { Bars, Card, Choice, countBy, Failed, List, Tiles, Trend } from './ui'

const RANGE = [[14, '14일'], [30, '30일'], [90, '90일']]
const within = (ts, at, days) => Boolean(ts) && at - ts < days * DAY
const usedServices = (p) => SERVICES.filter((s) => p.uses[s.id])

function Chips({ person }) {
  const used = usedServices(person)
  if (!used.length) return <span className="sub">아직 이용 없음</span>
  return used.map((s) => <span className="chip" key={s.id}><i style={{ background: serviceColor(s.id) }} />{s.name}</span>)
}

export function Dashboard({ data, people }) {
  const [range, setRange] = useState(30)
  const { hub, at } = data
  const today = dayKey(at)
  const days = lastDays(range, at)
  const ok = !hub.error
  const joined = countMap(people.filter((p) => p.joinedAt), (p) => dayKey(p.joinedAt))
  const perDay = ok ? new Map(hub.daily.map((d) => [`${d.day}|${d.svc}`, d.people])) : new Map()
  const sum = (key) => people.reduce((n, p) => n + (p[key] ?? 0), 0)
  const todayOf = (g) => (g.error ? '-' : (g.days.find((d) => d.day === today)?.people ?? 0))
  const linked = people.filter((p) => p.linked)
  return (
    <>
      {data.members.error && <Failed what="Recordish 회원" error={data.members.error} />}
      {!ok && <Failed what="통합 계정" error={hub.error} />}
      <Tiles items={[
        ['전체 회원', people.length, '모든 서비스에 함께 가입됨'],
        ['오늘 가입', people.filter((p) => p.joinedAt && dayKey(p.joinedAt) === today).length],
        ['7일 가입', people.filter((p) => within(p.joinedAt, at, 7)).length],
        ['30일 가입', people.filter((p) => within(p.joinedAt, at, 30)).length],
        ['오늘 접속한 회원', people.filter((p) => p.lastAt && dayKey(p.lastAt) === today).length],
        ['7일 접속한 회원', people.filter((p) => within(p.lastAt, at, 7)).length],
        ['30일 접속한 회원', people.filter((p) => within(p.lastAt, at, 30)).length],
        ['두 곳 이상 쓰는 회원', people.filter((p) => usedServices(p).length > 1).length],
        ['로그인된 브라우저', ok ? hub.sessions.n : '-'],
        ['개인메모 작성', sum('privateMemos')],
        ['공개메모 작성', sum('publicMemos')],
        ['처리할 신고', data.reports.error ? '-' : data.reports.filter((r) => !r.handledAt).length],
        ['Red Sand 오늘 방문', todayOf(data.redsandLog), '로그인하지 않은 사람 포함'],
        ['Normandy 오늘 방문', todayOf(data.normandy), '로그인하지 않은 사람 포함'],
      ]} />
      <Choice label="기간" value={range} onChange={setRange} options={RANGE} />
      <div className="cards">
        <Card title="날마다 새로 가입한 회원" wide>
          <Trend days={days} label="날짜별 새 회원 수" series={[{ name: '새 회원', color: 'var(--s1)', values: days.map((d) => joined.get(d) ?? 0) }]} />
        </Card>
        {ok && (
          <Card title="서비스별 접속한 회원" wide note="로그인한 회원만 셉니다. 통합 로그인을 시작한 날부터 쌓입니다.">
            <Trend days={days} label="날짜별 서비스 접속 회원 수" series={SERVICES.map((s) => ({ name: s.name, color: serviceColor(s.id), values: days.map((d) => perDay.get(`${d}|${s.id}`) ?? 0) }))} />
          </Card>
        )}
        <Card title="최근 가입">
          <List step={8} items={people} render={(p) => <li key={p.uid}><b>{p.name || p.uid.slice(0, 8)}</b><span className="sub">{dateTime(p.joinedAt)}</span></li>} />
        </Card>
        <Card title="어디서 처음 가입했나">
          <Bars total={linked.length} items={SERVICES.map((s) => [s.name, linked.filter((p) => p.from === s.id).length, serviceColor(s.id)])} />
        </Card>
        <Card title="회원의 나라"><Bars total={linked.length} items={countBy(linked, (p) => p.country, countryName).slice(0, 10)} /></Card>
        <Card title="회원의 언어"><Bars total={linked.length} items={countBy(linked, (p) => p.lang, (k) => LANGS[k] ?? '모름')} /></Card>
        <Card title="회원의 기기"><Bars total={linked.length} items={countBy(linked, (p) => p.dev, (k) => DEVICES[k] ?? '모름')} /></Card>
        <Card title="회원의 운영체제"><Bars total={linked.length} items={countBy(linked, (p) => p.os, (k) => SYSTEMS[k] ?? '모름')} /></Card>
      </div>
    </>
  )
}

function countMap(list, key) {
  const m = new Map()
  for (const x of list) m.set(key(x), (m.get(key(x)) ?? 0) + 1)
  return m
}

const SORTS = {
  joined: ['최근 가입 순', (a, b) => (b.joinedAt ?? 0) - (a.joinedAt ?? 0)],
  last: ['최근 접속 순', (a, b) => (b.lastAt ?? 0) - (a.lastAt ?? 0)],
  visits: ['접속 많은 순', (a, b) => b.allVisits - a.allVisits],
  memos: ['메모 많은 순', (a, b) => (b.privateMemos ?? 0) + (b.publicMemos ?? 0) - (a.privateMemos ?? 0) - (a.publicMemos ?? 0)],
}

// 엑셀에서 열 수 있는 파일로. =, +, -, @ 로 시작하는 이름이 수식으로 실행되지 않게 앞에 ' 를 붙입니다
function downloadCsv(list) {
  const cell = (v) => `"${String(v ?? '').replace(/^([=+\-@\t\r])/, "'$1").replaceAll('"', '""')}"`
  const head = ['이름', 'UID', '가입일', '마지막 접속', '가입 방법', '처음 가입한 곳', '이용한 서비스', '접속 횟수', '개인메모', '공개메모', '나라', '언어', '기기', '운영체제']
  const rows = list.map((p) => [p.name, p.uid, dateTime(p.joinedAt), dateTime(p.lastAt), p.invited ? '이메일' : 'Google', SERVICE_NAME[p.from], usedServices(p).map((s) => s.name).join(' / '), p.allVisits, p.privateMemos, p.publicMemos, p.country && countryName(p.country), LANGS[p.lang], DEVICES[p.dev], SYSTEMS[p.os]])
  const url = URL.createObjectURL(new Blob(['\ufeff', [head, ...rows].map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `recordish-members-${dayKey(Date.now())}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function Members({ data, people, me }) {
  const [text, setText] = useState('')
  const [service, setService] = useState('')
  const [active, setActive] = useState('')
  const [sort, setSort] = useState('joined')
  const banned = new Set(data.banned.error ? [] : data.banned.map((b) => b.id))
  const q = text.trim().toLowerCase()
  const list = people
    .filter((p) => (!q || p.name.toLowerCase().includes(q) || p.uid.toLowerCase().includes(q)) && (!service || p.uses[service]))
    .filter((p) => !active || (active === 'week' ? within(p.lastAt, data.at, 7) : active === 'new' ? within(p.joinedAt, data.at, 7) : !within(p.lastAt, data.at, 30)))
    .sort(SORTS[sort][1])
  return (
    <>
      {data.members.error && <Failed what="Recordish 회원" error={data.members.error} />}
      {data.hub.error && <Failed what="통합 계정" error={data.hub.error} />}
      <div className="tools">
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="이름 또는 UID" aria-label="회원 찾기" />
        <select value={service} onChange={(e) => setService(e.target.value)} aria-label="서비스">
          <option value="">모든 서비스</option>
          {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name} 이용</option>)}
        </select>
        <select value={active} onChange={(e) => setActive(e.target.value)} aria-label="상태">
          <option value="">모든 상태</option>
          <option value="new">7일 안에 가입</option>
          <option value="week">7일 안에 접속</option>
          <option value="away">30일 넘게 안 옴</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="순서">
          {Object.entries(SORTS).map(([k, [name]]) => <option key={k} value={k}>{name}</option>)}
        </select>
        <button type="button" onClick={() => downloadCsv(list)} disabled={!list.length}>CSV 받기</button>
      </div>
      <Card title={`${num(list.length)}명`} note="이메일과 비공개 메모 내용은 보이지 않습니다.">
        <List key={`${q}|${service}|${active}|${sort}`} step={30} items={list} empty="조건에 맞는 회원이 없습니다." render={(p) => (
          <li key={p.uid}>
            <details>
              <summary>
                <b>{p.name || p.uid.slice(0, 8)}{p.uid === me && ' (나)'}{banned.has(p.uid) && ' · 이용 제한'}</b>
                <span className="sub">가입 {dateTime(p.joinedAt)}</span>
                <span style={{ flexBasis: '100%' }}><Chips person={p} /></span>
              </summary>
              <dl>
                <dt>마지막 접속</dt><dd>{dateTime(p.lastAt)}</dd>
                <dt>가입 방법</dt><dd>{p.invited ? '이메일 (초대 코드)' : 'Google'}</dd>
                <dt>처음 가입한 곳</dt><dd>{SERVICE_NAME[p.from] ?? 'Recordish (통합 전)'}</dd>
                {usedServices(p).map((s) => [<dt key={s.id}>{s.name}</dt>, <dd key={`${s.id}-v`}>{num(p.uses[s.id].visits)}회 · 마지막 {dateTime(p.uses[s.id].last)}</dd>])}
                <dt>개인메모 작성</dt><dd>{p.privateMemos === null ? '아직 모름' : `${num(p.privateMemos)}회`}</dd>
                <dt>공개메모 작성</dt><dd>{p.publicMemos === null ? '아직 모름' : `${num(p.publicMemos)}회`}</dd>
                <dt>나라 · 언어</dt><dd>{countryName(p.country)} · {LANGS[p.lang] ?? '모름'}</dd>
                <dt>기기</dt><dd>{DEVICES[p.dev] ?? '모름'} · {SYSTEMS[p.os] ?? '모름'}</dd>
                <dt>UID</dt><dd>{p.uid}</dd>
              </dl>
            </details>
          </li>
        )} />
      </Card>
    </>
  )
}

export function Services({ data, people }) {
  const { at } = data
  const combos = countBy(people, (p) => usedServices(p).map((s) => s.name).join(' + ') || '아직 이용 없음')
  return (
    <>
      {data.hub.error && <Failed what="통합 계정" error={data.hub.error} />}
      <div className="cards">
        {SERVICES.map((s) => {
          const users = people.filter((p) => p.uses[s.id]).map((p) => p.uses[s.id])
          const active = (d) => users.filter((u) => within(u.last, at, d)).length
          const again = users.filter((u) => u.first && u.last && dayKey(u.last) > dayKey(u.first)).length
          return (
            <Card key={s.id} title={s.name}>
              <Tiles items={[
                ['이용한 회원', users.length, `전체 회원의 ${percent(users.length, people.length)}%`],
                ['24시간 접속', active(1)], ['7일 접속', active(7)], ['30일 접속', active(30)],
                ['다른 날 다시 온 회원', again, `${percent(again, users.length)}%`],
                ['회원당 접속', users.length ? (users.reduce((n, u) => n + u.visits, 0) / users.length).toFixed(1) : '0', '회 (평균)'],
              ]} />
              <p className="note"><a href={s.url}>{s.name} 열기</a></p>
            </Card>
          )
        })}
        <Card title="함께 쓰는 서비스" wide note="회원 한 명이 실제로 써 본 서비스의 묶음입니다."><Bars total={people.length} items={combos} /></Card>
      </div>
    </>
  )
}

const HOURS = [[0, 6, '새벽 0~6시'], [6, 12, '오전 6~12시'], [12, 18, '오후 12~18시'], [18, 24, '저녁 18~24시']]
export function Logins({ data, people }) {
  const [service, setService] = useState('')
  const names = useMemo(() => new Map(people.map((p) => [p.uid, p.name])), [people])
  if (data.hub.error) return <Failed what="로그인 기록" error={data.hub.error} />
  const all = data.hub.logins
  const list = all.filter((l) => !service || l.svc === service)
  const hour = (ts) => new Date(ts + 324e5).getUTCHours()
  return (
    <>
      <Choice label="서비스" value={service} onChange={setService} options={[['', '전체'], ...SERVICES.map((s) => [s.id, s.name])]} />
      <div className="cards">
        <Card title="로그인하러 온 곳"><Bars unit="번" items={SERVICES.map((s) => [s.name, all.filter((l) => l.svc === s.id).length, serviceColor(s.id)])} /></Card>
        <Card title="로그인한 시간대"><Bars unit="번" items={HOURS.map(([a, b, name]) => [name, list.filter((l) => hour(l.at) >= a && hour(l.at) < b).length])} /></Card>
        <Card title="최근 로그인" wide note="최근 200번까지 보입니다. 90일이 지나면 지웁니다. IP 주소는 저장하지 않습니다.">
          <List key={service} items={list} render={(l) => (
            <li key={`${l.at}-${l.uid}`}>
              <b>{names.get(l.uid) || l.uid.slice(0, 8)}</b><span className="sub">{dateTime(l.at)}</span>
              <span className="sub" style={{ flexBasis: '100%' }}>{SERVICE_NAME[l.svc] ?? l.svc} · {countryName(l.country)} · {DEVICES[l.dev] ?? '모름'} · {SYSTEMS[l.os] ?? '모름'}</span>
            </li>
          )} />
        </Card>
      </div>
    </>
  )
}

const LINKS = [
  ['Firebase 사용자', 'https://console.firebase.google.com/project/recordish/authentication/users'],
  ['Firebase 데이터', 'https://console.firebase.google.com/project/recordish/firestore/databases/-default-/data'],
  ['Firebase 보안 규칙', 'https://console.firebase.google.com/project/recordish/firestore/databases/-default-/rules'],
  ['Cloudflare', 'https://dash.cloudflare.com/'],
  ['GitHub 배포 기록', 'https://github.com/recordish/recordish.github.io/actions'],
  ['구글 플레이 콘솔', 'https://play.google.com/console'],
]
const RUN = { success: '성공', failure: '실패', cancelled: '취소됨' }
export function System({ data }) {
  const [sys, setSys] = useState(null)
  useEffect(() => {
    let alive = true
    loadSystem().then((s) => alive && setSys(s))
    return () => {
      alive = false
    }
  }, [data.at])
  const sources = [['Recordish 회원', data.members], ['공개 메모', data.memos], ['신고', data.reports], ['이용 제한', data.banned], ['초대 코드', data.invites], ['오늘 사용량', data.usage], ['통합 계정', data.hub], ['Normandy 플레이 기록', data.normandy], ['Red Sand 플레이 기록', data.redsandLog], ['Red Sand 저장 기록', data.redsandSave]]
  const state = (s) => (s.ok ? `✓ 정상 · ${num(s.ms)}ms` : '✕ 응답 없음')
  return (
    <div className="cards">
      <Card title="서버 상태">
        {sys ? (
          <ul className="rows">
            <li><span>통합 계정 (id.recordish.com)</span><span>{state(sys.id)}</span></li>
            <li><span>Red Sand 저장</span><span>{state(sys.save)}</span></li>
            <li><span>Red Sand 플레이 기록</span><span>{state(sys.log)}</span></li>
          </ul>
        ) : <p className="note">확인하는 중…</p>}
      </Card>
      <Card title="자료 연결">
        <ul className="rows compact">
          {sources.map(([name, v]) => <li key={name}><span>{name}</span><span>{v.error ? `✕ ${v.error === 'rules' ? '보안 규칙 게시 필요' : v.error}` : '✓ 정상'}</span></li>)}
        </ul>
      </Card>
      <Card title="지금 올라가 있는 게임 버전">
        <ul className="rows"><li><span>Red Sand</span><span>{sys?.redsand ?? '…'}</span></li><li><span>Normandy</span><span>{sys?.normandy ?? '…'}</span></li></ul>
      </Card>
      <Card title="바로가기"><ul className="rows">{LINKS.map(([name, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer">{name}</a></li>)}</ul></Card>
      <Card title="최근 배포" wide>
        {!sys ? <p className="note">확인하는 중…</p> : !sys.runs ? <p className="note">GitHub에서 불러오지 못했습니다.</p> : (
          <List step={10} items={sys.runs} render={(r) => (
            <li key={r.id}>
              <a href={r.html_url} target="_blank" rel="noreferrer">{r.display_title}</a>
              <span className="sub">{r.name} · {r.status === 'completed' ? (RUN[r.conclusion] ?? r.conclusion) : '진행 중'} · {dateTime(Date.parse(r.created_at))}</span>
            </li>
          )} />
        )}
      </Card>
    </div>
  )
}
