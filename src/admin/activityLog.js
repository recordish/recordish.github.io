// 회원 활동 한 건 한 건을 모읍니다: 서버에 쌓인 기록(events) + 다른 자료에 이미 남아 있는 시각(가입, 로그인, 메모, 신고 등)
import { countryName, DEVICES, ENDINGS, LANGS, NATIONS, num, REASONS, SERVICE_NAME, SYSTEMS } from './labels'

export const KINDS = {
  visit: ['접속·로그인', ['join', 'login', 'logout', 'visit']],
  view: ['화면', ['view', 'more', 'reveal', 'copy']],
  memo: ['메모', ['memo_add', 'memo_edit', 'memo_pub', 'memo_priv', 'memo_del', 'limit']],
  game: ['게임', ['sol', 'save', 'clear']],
  account: ['계정·설정', ['name', 'lang', 'terms']],
  report: ['신고·제한', ['report', 'block', 'unblock', 'handled', 'banned']],
}
const NEAR = 2 * 60 * 1000 // 같은 일이 두 자료에 조금 다른 시각으로 남은 것을 하나로 봅니다

// 다른 자료에서 찾은 활동. events 에 같은 일이 있으면 뺍니다
export function pastActivity(data, people, events) {
  const out = []
  const add = (at, uid, svc, act, d = {}, more = {}) => at && uid && out.push({ id: `${act}-${uid}-${svc}-${at}-${d.id ?? ''}`, at, uid, svc, act, d, ...more })
  const seen = new Map()
  for (const e of events) {
    const k = `${e.uid}|${e.svc}|${e.act}`
    seen.set(k, [...(seen.get(k) ?? []), e])
  }
  const logged = (uid, svc, act, test) => (seen.get(`${uid}|${svc}|${act}`) ?? []).some(test)
  const near = (at) => (e) => Math.abs(e.at - at) < NEAR

  for (const p of people) {
    add(p.joinedAt, p.uid, p.from ?? 'recordish', 'join', { k: p.invited ? 'email' : 'google' })
    for (const u of Object.values(p.uses)) {
      if (u.first && u.first !== u.last && !logged(p.uid, u.svc, 'visit', near(u.first))) add(u.first, p.uid, u.svc, 'visit', { k: 'first' })
      if (u.last && !logged(p.uid, u.svc, 'visit', near(u.last))) add(u.last, p.uid, u.svc, 'visit', { k: 'last', n: u.visits })
    }
  }
  for (const l of data.hub.error ? [] : data.hub.logins) {
    if (!logged(l.uid, l.svc, 'login', near(l.at))) add(l.at, l.uid, l.svc, 'login', {}, { country: l.country, dev: l.dev, os: l.os })
  }
  for (const m of data.memos.error ? [] : data.memos.list) {
    const same = (e) => e.d.id === m.id
    const d = { pub: 1, n: m.content.length, id: m.id }
    if (!logged(m.uid, 'recordish', 'memo_add', same) && !logged(m.uid, 'recordish', 'memo_pub', same)) add(m.createdAt, m.uid, 'recordish', 'memo_add', d)
    const edited = (e) => same(e) && near(m.updatedAt)(e)
    if (m.updatedAt - m.createdAt > 60000 && !logged(m.uid, 'recordish', 'memo_edit', edited) && !logged(m.uid, 'recordish', 'memo_pub', edited)) add(m.updatedAt, m.uid, 'recordish', 'memo_edit', d)
  }
  for (const r of data.reports.error ? [] : data.reports) {
    if (!logged(r.reporterUid, 'recordish', 'report', (e) => e.d.id === r.memoId)) add(r.createdAt, r.reporterUid, 'recordish', 'report', { k: r.reason, id: r.memoId })
    add(r.handledAt, r.memoUid, 'recordish', 'handled', { k: r.result, id: r.memoId })
  }
  for (const b of data.banned.error ? [] : data.banned) if (typeof b.at === 'number') add(b.at, b.id, 'recordish', 'banned', { k: b.reason })
  return out
}

const SCREEN = { mine: '나만보기', feed: '공개메모 전체', public: '내가 쓴 공개메모', account: '마이페이지' }
const pub = (d) => (d.pub ? '공개' : '비공개')
const chars = (d) => (d.n === undefined ? '' : ` · ${num(d.n)}자`)
const clock = (sec) => `${Math.floor(sec / 60)}분 ${sec % 60}초`
const TEXT = {
  join: (d) => `가입 (${d.k === 'email' ? '이메일·초대 코드' : 'Google'})`,
  login: (d) => (d.k === 'new' ? '첫 로그인' : '로그인'),
  logout: () => '로그아웃 (모든 서비스)',
  visit: (d) => (d.k === 'first' ? '처음 접속' : d.k === 'last' ? `접속 (모두 ${num(d.n)}회 가운데 가장 최근)` : '접속'),
  view: (d) => `화면 열기: ${SCREEN[d.k] ?? '모름'}`,
  more: () => '공개메모 더 보기',
  reveal: () => '나만보기 목록 펼치기',
  copy: () => '메모 복사',
  memo_add: (d) => `${pub(d)} 메모 작성${chars(d)}`,
  memo_edit: (d) => `${pub(d)} 메모 수정${d.was === undefined ? chars(d) : ` · ${num(d.was)}자 → ${num(d.n)}자`}`,
  memo_pub: (d) => `비공개 메모를 공개로 바꿈${chars(d)}`,
  memo_priv: (d) => `공개 메모를 비공개로 바꿈${chars(d)}`,
  memo_del: (d) => `${pub(d)} 메모 삭제`,
  limit: (d) => (d.k === 'pubs' ? '하루 공개 한도에 막힘' : '하루 글자 한도에 막힘'),
  name: (d) => (d.k === 'reset' ? '이름을 기본값으로 되돌림' : '이름 바꿈'),
  lang: (d) => `화면 언어 바꿈: ${LANGS[d.k] ?? '기기 언어'}`,
  terms: () => '커뮤니티 규칙 동의',
  report: (d) => `메모 신고 (${REASONS[d.k] ?? '기타'})`,
  block: () => '다른 사용자 차단',
  unblock: () => '차단 해제',
  handled: (d) => (d.k === 'deleted' ? '신고된 메모를 운영자가 삭제' : '신고된 메모를 운영자가 문제없음으로 처리'),
  banned: (d) => `이용 제한됨${d.k ? ` (${d.k})` : ''}`,
  sol: (d) => `진행 저장${d.n ? `: SOL ${num(d.n)}` : ''}${d.ends?.length ? ` · 본 결말 ${d.ends.map((k) => ENDINGS[k] ?? k).join(', ')}` : ''}`,
  save: (d) => (d.best ? `최고 기록: ${Object.entries(d.best).map(([k, v]) => `${NATIONS[k] ?? k} ${clock(v)}`).join(', ')}` : '게임 저장'),
  clear: () => '게임 저장 기록 지움',
}
export const activityText = (e) => TEXT[e.act]?.(e.d) ?? e.act
export const activityWhere = (e) =>
  [SERVICE_NAME[e.svc] ?? e.svc, e.country && countryName(e.country), LANGS[e.lang], DEVICES[e.dev], SYSTEMS[e.os]].filter(Boolean).join(' · ')
