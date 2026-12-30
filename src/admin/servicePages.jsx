// 서비스마다 자세히 보는 화면: Recordish, Red Sand, Normandy, 신고·제한
import { useState } from 'react'
import { banUser, handleReports, unbanUser } from '../services/adminService'
import { MEMO_LIMIT } from './data'
import { countryName, dateTime, dayKey, DEVICES, ENDINGS, LANGS, lastDays, minutes, NATIONS, num, percent, REASONS, serviceColor, SYSTEMS } from './labels'
import { Bars, Card, Choice, countBy, Failed, List, Tiles, Trend } from './ui'

const RANGE = [[14, '14일'], [30, '30일'], [90, '90일']]

export function RecordishPage({ data, people }) {
  const [text, setText] = useState('')
  const color = serviceColor('recordish')
  const members = data.members.error ? [] : data.members
  const memos = data.memos.error ? [] : data.memos.list
  const today = dayKey(data.at)
  const days = lastDays(30, data.at)
  const perDay = new Map(countBy(memos, (m) => dayKey(m.createdAt)))
  const sum = (f) => members.reduce((n, m) => n + (m[f] ?? 0), 0)
  const wrote = members.filter((m) => m.privateMemos + m.publicMemos > 0).length
  const unknown = members.filter((m) => m.privateMemos === null).length
  const names = new Map(people.map((p) => [p.uid, p.name]))
  const q = text.trim().toLowerCase()
  const found = memos.filter((m) => !q || m.content.toLowerCase().includes(q) || m.authorName.toLowerCase().includes(q))
  const VISITS = [[1, 1, '1회'], [2, 4, '2~4회'], [5, 9, '5~9회'], [10, 29, '10~29회'], [30, 99, '30~99회'], [100, Infinity, '100회 이상']]
  const usage = data.usage.error ? [] : data.usage.filter((u) => String(u.day) === today.replaceAll('-', ''))
  return (
    <>
      {data.members.error && <Failed what="Recordish 회원" error={data.members.error} />}
      {data.memos.error && <Failed what="공개 메모" error={data.memos.error} />}
      <Tiles items={[
        ['프로필이 있는 회원', members.length],
        ['메모를 써 본 회원', wrote, `${percent(wrote, members.length)}%`],
        ['개인메모 작성', sum('privateMemos'), '지운 것 포함'],
        ['공개메모 작성', sum('publicMemos'), '지운 것 포함'],
        ['지금 공개된 메모', data.memos.error ? '-' : data.memos.total],
        ['오늘 공개된 메모', perDay.get(today) ?? 0],
        ['오늘 메모를 쓴 회원', data.usage.error ? '-' : usage.length],
        ['오늘 쓴 글자', data.usage.error ? '-' : usage.reduce((n, u) => n + (u.chars ?? 0), 0)],
        ['초대 코드 가입', members.filter((m) => m.invited).length],
        ['전체 접속', sum('visitCount'), '회'],
      ]} />
      {unknown > 0 && <p className="note">{num(unknown)}명은 메모 작성 횟수를 아직 몰라 합계에서 빠졌습니다. 다시 접속하면 채워집니다.</p>}
      <div className="cards">
        <Card title="날마다 공개된 메모 (30일)" wide note={memos.length === MEMO_LIMIT ? `최근 ${num(MEMO_LIMIT)}개만 셌습니다.` : undefined}>
          <Trend days={days} unit="개" label="날짜별 공개 메모 수" series={[{ name: '공개 메모', color, values: days.map((d) => perDay.get(d) ?? 0) }]} />
        </Card>
        <Card title="접속 횟수별 회원"><Bars color={color} total={members.length} items={VISITS.map(([a, b, name]) => [name, members.filter((m) => m.visitCount >= a && m.visitCount <= b).length])} /></Card>
        <Card title="공개 메모를 많이 쓴 회원"><Bars color={color} unit="개" items={countBy(memos, (m) => m.uid, (uid) => names.get(uid) || uid.slice(0, 8)).slice(0, 10)} /></Card>
        <Card title="초대 코드">
          {data.invites.error ? <Failed what="초대 코드" error={data.invites.error} /> : <List items={data.invites} render={(i) => <li key={i.id}><b>{i.id}</b><span className="sub">{num(i.uses)} / {num(i.maxUses)}명 사용</span></li>} />}
        </Card>
        <Card title="공개 메모" wide>
          <div className="tools"><input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="내용 또는 작성자" aria-label="공개 메모 찾기" /></div>
          <List key={q} items={found} empty="공개 메모가 없습니다." render={(m) => <li key={m.id}><b>{m.authorName}</b><span className="sub">{dateTime(m.createdAt)}</span><p>{m.content.length > 300 ? `${m.content.slice(0, 300)}…` : m.content}</p></li>} />
        </Card>
      </div>
    </>
  )
}

const RESULT = { deleted: '메모 삭제함', kept: '문제없음' }
export function Reports({ data, people, me, refresh }) {
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const names = new Map(people.map((p) => [p.uid, p.name]))
  const name = (uid) => names.get(uid) || uid?.slice(0, 8) || '모름'
  const memos = new Map((data.memos.error ? [] : data.memos.list).map((m) => [m.id, m]))
  const reports = data.reports.error ? [] : [...data.reports].sort((a, b) => b.createdAt - a.createdAt)
  const banned = new Set(data.banned.error ? [] : data.banned.map((b) => b.id))
  // 같은 메모에 들어온 신고는 한 번에 처리합니다
  const groups = [...Map.groupBy(reports.filter((r) => Boolean(r.handledAt) === done), (r) => r.memoId).values()]
  const waiting = new Set(reports.filter((r) => !r.handledAt).map((r) => r.memoId)).size

  const run = async (question, action) => {
    if (!confirm(question)) return
    setBusy(true)
    try {
      await action()
      await refresh()
    } catch (e) {
      alert(e.code === 'permission-denied' ? '권한이 없습니다. Firebase 콘솔에 최신 보안 규칙(firestore.rules)을 게시해야 합니다.' : `처리하지 못했습니다. (${e.message})`)
    } finally {
      setBusy(false)
    }
  }
  const ban = (uid, reason) => run(`${name(uid)} 님의 이용을 제한할까요?\n메모를 읽을 수는 있지만 새로 쓰거나 고칠 수 없게 됩니다. 언제든 풀 수 있습니다.`, () => banUser(uid, reason))
  const unban = (uid) => run(`${name(uid)} 님의 이용 제한을 풀까요?`, () => unbanUser(uid))
  return (
    <>
      {data.reports.error && <Failed what="신고" error={data.reports.error} />}
      {data.banned.error && <Failed what="이용 제한" error={data.banned.error} />}
      <Choice label="처리 상태" value={done} onChange={setDone} options={[[false, `처리할 신고 ${num(waiting)}`], [true, '처리한 신고']]} />
      <div className="cards">
        <Card title={done ? '처리한 신고' : '처리할 신고'} wide note="신고한 사람과 메모를 쓴 사람에게는 알림이 가지 않습니다.">
          <List key={String(done)} items={groups} empty={done ? '처리한 신고가 없습니다.' : '처리할 신고가 없습니다.'} render={(g) => {
            const [r] = g
            const memo = memos.get(r.memoId)
            return (
              <li key={r.memoId}>
                <b>{[...new Set(g.map((x) => REASONS[x.reason] ?? x.reason))].join(', ')}{g.length > 1 && ` · 신고 ${num(g.length)}건`}</b><span className="sub">{dateTime(r.createdAt)}</span>
                <p>{memo?.content ?? '(지웠거나 비공개로 바뀌었거나 오래된 메모)'}</p>
                <span className="sub">쓴 사람 {name(r.memoUid)}{banned.has(r.memoUid) && ' (이용 제한 중)'} · 신고한 사람 {g.map((x) => name(x.reporterUid)).join(', ')} · 메모 {r.memoId}</span>
                {done ? <span className="sub">{RESULT[r.result] ?? '처리함'} · {dateTime(r.handledAt)}</span> : (
                  <div className="acts">
                    {memo && <button type="button" className="danger" disabled={busy} onClick={() => run('이 공개 메모를 지울까요? 되돌릴 수 없습니다.', () => handleReports(g, 'deleted'))}>메모 삭제</button>}
                    <button type="button" disabled={busy} onClick={() => run(memo ? '문제없는 메모로 처리할까요? 메모는 그대로 남습니다.' : '이 신고를 처리한 것으로 할까요?', () => handleReports(g, 'kept'))}>{memo ? '문제없음' : '신고 닫기'}</button>
                    {r.memoUid !== me && (banned.has(r.memoUid)
                      ? <button type="button" disabled={busy} onClick={() => unban(r.memoUid)}>제한 풀기</button>
                      : <button type="button" className="danger" disabled={busy} onClick={() => ban(r.memoUid, REASONS[r.reason] ?? '기타')}>쓴 사람 이용 제한</button>)}
                  </div>
                )}
              </li>
            )
          }} />
        </Card>
        <Card title={`이용 제한 ${num(banned.size)}명`} note="제한하면 메모를 새로 쓰거나 고치지 못합니다. 로그인과 게임은 그대로입니다.">
          <List items={data.banned.error ? [] : data.banned} empty="제한한 회원이 없습니다." render={(b) => (
            <li key={b.id}><b>{name(b.id)}</b><span className="sub">{b.reason ?? ''} {typeof b.at === 'number' ? dateTime(b.at) : ''}</span><div className="acts"><button type="button" disabled={busy} onClick={() => unban(b.id)}>제한 풀기</button></div></li>
          )} />
        </Card>
        <Card title="신고 이유"><Bars unit="건" items={countBy(reports, (r) => r.reason, (k) => REASONS[k] ?? k)} /></Card>
        <Card title="신고를 많이 받은 회원"><Bars unit="건" items={countBy(reports, (r) => r.memoUid, name).slice(0, 10)} /></Card>
      </div>
    </>
  )
}

// 게임 공통: 로그인하지 않은 사람까지 이름 없이 센 기록
function Play({ log, color, at, children, detail }) {
  const [range, setRange] = useState(30)
  const days = lastDays(range, at)
  const of = new Map(log.days.map((d) => [d.day, d]))
  const values = (f) => days.map((d) => of.get(d)?.[f] ?? 0)
  const t = log.tot
  const now = of.get(log.today) ?? {}
  return (
    <>
      <Tiles items={[
        ['오늘 온 사람', now.people ?? 0], ['오늘 시작한 사람', now.started ?? 0], ['오늘 플레이 시간', minutes(now.sec ?? 0), '모두 합쳐서'],
        ['지금까지 온 사람', t.players], ['그중 시작한 사람', t.started, `${percent(t.started, t.players)}%`],
        ['한 사람 평균 플레이', minutes(t.started ? t.sec / t.started : 0)], ['전체 플레이 시간', minutes(t.sec)], ['전체 방문', t.visits, '번'],
      ]} />
      <Choice label="기간" value={range} onChange={setRange} options={RANGE} />
      <div className="cards">
        <Card title="날마다 온 사람" wide><Trend days={days} label="날짜별 방문자 수" series={[{ name: '온 사람', color, values: values('people') }]} /></Card>
        <Card title="날마다 플레이 시간" wide><Trend days={days} unit="분" label="날짜별 플레이 시간" series={[{ name: '플레이', color, values: values('sec').map((s) => Math.round(s / 60)) }]} /></Card>
        {children}
        <Card title="나라"><Bars color={color} total={t.players} items={log.country.map((x) => [countryName(x.k), x.n])} /></Card>
        <Card title="언어"><Bars color={color} total={t.players} items={log.lang.map((x) => [LANGS[x.k] ?? '모름', x.n])} /></Card>
        <Card title="기기"><Bars color={color} total={t.players} items={log.dev.map((x) => [DEVICES[x.k] ?? '모름', x.n])} /></Card>
        <Card title="운영체제"><Bars color={color} total={t.players} items={log.os.map((x) => [SYSTEMS[x.k] ?? '모름', x.n])} /></Card>
        <Card title="플레이어별 (최근 100명)" wide note="이름 없는 무작위 번호입니다. 회원과 연결되지 않습니다.">
          <List items={log.list} render={(p) => (
            <li key={`${p.pid}-${p.first}`}>
              <details>
                <summary><b>{p.pid}</b><span className="sub">{p.starts ? minutes(p.sec) : '시작 안 함'} · 마지막 {dateTime(p.last)}</span></summary>
                <dl>
                  <dt>처음 온 때</dt><dd>{dateTime(p.first)}</dd>
                  <dt>방문 · 시작</dt><dd>{num(p.visits)}번 · {num(p.starts)}번</dd>
                  {detail(p).map(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}
                  <dt>나라 · 언어</dt><dd>{countryName(p.country)} · {LANGS[p.lang] ?? '모름'}</dd>
                  <dt>기기</dt><dd>{DEVICES[p.dev] ?? '모름'} · {SYSTEMS[p.os] ?? '모름'}</dd>
                </dl>
              </details>
            </li>
          )} />
        </Card>
      </div>
    </>
  )
}

const SOLS = [[1, 1], [2, 5], [6, 10], [11, 15], [16, 20], [21, Infinity]]
export function RedSandPage({ data }) {
  const color = serviceColor('redsand')
  const { redsandLog: log, redsandSave: save, at } = data
  const quit = log.error ? 0 : log.quit.reduce((n, x) => n + x.n, 0)
  const inRange = (a, b) => Object.entries(save.sols ?? {}).reduce((n, [k, v]) => (Number(k) >= a && Number(k) <= b ? n + v : n), 0)
  return (
    <>
      {save.error ? <Failed what="저장 기록" error={save.error} /> : (
        <>
          <Tiles items={[
            ['저장한 회원', save.players], ['진행 중인 판', save.playing], ['24시간 안에 저장', save.day], ['7일 안에 저장', save.week], ['30일 안에 저장', save.month],
            ['결말을 본 회원', save.players - (save.endCount[0] ?? 0), `${percent(save.players - (save.endCount[0] ?? 0), save.players)}%`],
          ]} />
          <div className="cards">
            <Card title="회원이 버틴 날"><Bars color={color} total={save.playing} items={SOLS.map(([a, b]) => [a === b ? `SOL ${a}` : b === Infinity ? `SOL ${a} 이상` : `SOL ${a}~${b}`, inRange(a, b)])} /></Card>
            <Card title="회원이 본 결말"><Bars color={color} total={save.players} items={Object.entries(ENDINGS).map(([k, name]) => [name, save.ends[k] ?? 0])} /></Card>
            <Card title="최근 저장"><List step={8} items={save.recent} render={(r, i) => <li key={`${r.at}-${i}`}><span>{dateTime(r.at)}</span><span className="sub">{r.sol ? `SOL ${num(r.sol)}` : '진행 중인 판 없음'} · 결말 {num(r.ends)}개</span></li>} /></Card>
          </div>
        </>
      )}
      <h2>로그인하지 않은 사람까지 (이름 없음)</h2>
      {log.error ? <Failed what="플레이 기록" error={log.error} /> : (
        <Play log={log} color={color} at={at} detail={(p) => [['지금 · 최고', `SOL ${num(p.sol)} · SOL ${num(p.best)}`], ['본 결말', p.ends ? p.ends.split(',').map((k) => ENDINGS[k] ?? k).join(', ') : '없음'], ['최근 날짜별', p.days.slice(0, 7).map((d) => `${d.day.slice(5)} ${d.sol ? `SOL ${d.sol} ` : ''}${minutes(d.sec)}`).join(', ') || '없음']]}>
          <Card title="며칠째에 그만두었나" note="시작했다가 3일 넘게 오지 않은 사람이 마지막에 있던 날입니다."><Bars color={color} total={quit} items={log.quit.map((x) => [`SOL ${x.k}`, x.n])} /></Card>
          <Card title="본 결말" note="시작한 사람 가운데 그 결말을 본 비율입니다."><Bars color={color} total={log.tot.started} items={Object.entries(ENDINGS).map(([k, name]) => [name, log.ends[k] ?? 0])} /></Card>
        </Play>
      )}
    </>
  )
}

export function NormandyPage({ data, people }) {
  const color = serviceColor('normandy')
  const { normandy: log, hub, at } = data
  if (log.error) return <Failed what="플레이 기록" error={log.error} />
  const saves = hub.error ? null : hub.saves.find((s) => s.svc === 'normandy')
  const mode = Object.fromEntries(log.modes.map((m) => [m.k, m]))
  const total = (f) => log.modes.reduce((n, m) => n + m[f], 0)
  return (
    <>
      <Tiles items={[
        ['이용한 회원', people.filter((p) => p.uses.normandy).length], ['기록을 저장한 회원', saves?.n ?? 0],
        ['전체 판', total('starts')], ['승리', total('wins'), `${percent(total('wins'), total('starts'))}%`], ['패배', total('losses'), `${percent(total('losses'), total('starts'))}%`],
        ['끝까지 하지 않은 판', Math.max(0, total('starts') - total('wins') - total('losses'))],
        ['한 번이라도 이긴 사람', log.tot.won], ['다시 온 사람', log.tot.again, `${percent(log.tot.again, log.tot.players)}%`],
      ]} />
      <h2>로그인하지 않은 사람까지 (이름 없음)</h2>
      <Play log={log} color={color} at={at} detail={(p) => [['승리 · 패배', `${num(p.wins)}번 · ${num(p.losses)}번`]]}>
        <Card title="고른 나라"><Bars color={color} unit="판" total={total('starts')} items={Object.entries(NATIONS).map(([k, name]) => [name, mode[k]?.starts ?? 0])} /></Card>
        <Card title="나라별 승률" note="시작한 판 가운데 이긴 판의 비율입니다."><Bars color={color} unit="%" items={Object.entries(NATIONS).map(([k, name]) => [name, percent(mode[k]?.wins ?? 0, mode[k]?.starts ?? 0)])} /></Card>
      </Play>
    </>
  )
}
