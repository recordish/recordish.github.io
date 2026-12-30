// 관리자 페이지에서 쓰는 이름표와 숫자·시각 표시
import { SERVICES } from '../services/ssoService'

export const DAY = 864e5
export const SERVICE_NAME = Object.fromEntries(SERVICES.map((s) => [s.id, s.name]))
// 서비스마다 색을 고정합니다 (admin.css 의 --s1, --s2 …). 순서가 바뀌면 색도 바뀌므로 새 서비스는 SERVICES 맨 뒤에 더합니다
export const serviceColor = (id) => `var(--s${SERVICES.findIndex((s) => s.id === id) + 1 || 8})`

export const LANGS = { ko: '한국어', en: '영어', ja: '일본어', es: '스페인어', pt: '포르투갈어', id: '인도네시아어', de: '독일어', it: '이탈리아어', th: '태국어', sv: '스웨덴어', fr: '프랑스어', vi: '베트남어' }
export const DEVICES = { phone: '휴대폰', tablet: '태블릿', pc: 'PC' }
export const SYSTEMS = { android: '안드로이드', ios: '아이폰·아이패드', windows: '윈도우', mac: '맥', linux: '리눅스', other: '기타' }
export const ENDINGS = { home: '집으로', call: '응답', five: '다섯 장의 기록', stay: '불을 켜 두는 사람', o2: '얇은 숨 (산소)', water: '마른 땅 (물)', food: '빈 그릇 (식량)' }
export const NATIONS = { US: '미국', GB: '영국', FR: '프랑스', DE: '독일' }
export const REASONS = { spam: '스팸·광고', abuse: '욕설·혐오·괴롭힘', sexual: '성적인 내용', privacy: '개인정보 노출', other: '기타' }

let regions = null
try {
  regions = new Intl.DisplayNames('ko', { type: 'region' })
} catch {
  // 나라 이름을 못 바꾸는 브라우저에서는 두 글자 코드를 그대로 보여줍니다
}
export const countryName = (code) => {
  if (!code) return '모름'
  try {
    return regions?.of(code) ?? code
  } catch {
    return code
  }
}

export const num = (v) => (Number(v) || 0).toLocaleString('ko-KR')
export const percent = (a, b) => (b ? Math.round((a / b) * 100) : 0)
export const minutes = (sec) => {
  const m = Math.round(sec / 60)
  if (sec > 0 && m < 1) return '1분 미만'
  return m < 60 ? `${m}분` : `${num(Math.floor(m / 60))}시간 ${m % 60}분`
}
const KST = { timeZone: 'Asia/Seoul' }
export const dateTime = (ts) => (ts ? new Date(ts).toLocaleString('ko-KR', { ...KST, year: '2-digit', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }) : '-')
export const dayKey = (ts) => new Date(ts + 324e5).toISOString().slice(0, 10)
export const dayLabel = (key) => `${Number(key.slice(5, 7))}/${Number(key.slice(8))}`
// 오늘까지 n일의 날짜 (한국 시간, 오래된 날부터)
export const lastDays = (n, now = Date.now()) => Array.from({ length: n }, (_, i) => dayKey(now - (n - 1 - i) * DAY))
