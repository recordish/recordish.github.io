import { lang } from '../i18n'

// "방금 전", "3분 전", "2시간 전", "5일 전", 그보다 오래되면 날짜로 보여줍니다.
const MIN = 60 * 1000
const HOUR = 60 * MIN
const DAY = 24 * HOUR

// 한국어가 아닌 언어: "3 min. ago", "3分前", "hace 3 min"
const ago = (value, unit) => new Intl.RelativeTimeFormat(lang, { style: 'short' }).format(-value, unit)

export function relativeTime(ts, now = Date.now()) {
  const diff = now - ts
  const ko = lang === 'ko'
  if (diff < MIN) return ko ? '방금 전' : new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(0, 'second')
  if (diff < HOUR) return ko ? `${Math.floor(diff / MIN)}분 전` : ago(Math.floor(diff / MIN), 'minute')
  if (diff < DAY) return ko ? `${Math.floor(diff / HOUR)}시간 전` : ago(Math.floor(diff / HOUR), 'hour')
  if (diff < 7 * DAY) return ko ? `${Math.floor(diff / DAY)}일 전` : ago(Math.floor(diff / DAY), 'day')
  const d = new Date(ts)
  const year = d.getFullYear() === new Date(now).getFullYear() ? undefined : 'numeric'
  return d.toLocaleDateString(lang, { year, month: ko ? 'long' : 'short', day: 'numeric' })
}

// 마우스를 올리면 보여줄 전체 날짜/시각
export const fullDateTime = (ts) =>
  new Date(ts).toLocaleString(lang, { dateStyle: 'long', timeStyle: 'short' })
