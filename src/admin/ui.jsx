// 관리자 페이지의 숫자 칸, 막대, 추이 그래프, 목록
import { useEffect, useRef, useState } from 'react'
import { dayLabel, num, percent } from './labels'

export function Card({ title, note, children, wide = false }) {
  return (
    <section className={wide ? 'card wide' : 'card'}>
      {title && <h3>{title}</h3>}
      {children}
      {note && <p className="note">{note}</p>}
    </section>
  )
}

// items: [[이름, 값, 덧붙이는 말]]
export function Tiles({ items }) {
  return (
    <div className="tiles">
      {items.map(([label, value, sub]) => (
        <div className="tile" key={label}>
          <span>{label}</span>
          <strong>{typeof value === 'number' ? num(value) : value}</strong>
          {sub && <small>{sub}</small>}
        </div>
      ))}
    </div>
  )
}

// 가로 막대. items: [[이름, 값]] , total 을 주면 비율도 보여줍니다
export function Bars({ items, total, unit = '명', color = 'var(--s1)', empty = '아직 없습니다.' }) {
  const max = Math.max(1, ...items.map(([, v]) => v))
  if (!items.length) return <p className="note">{empty}</p>
  return (
    <ul className="bars">
      {items.map(([label, value, own]) => (
        <li key={label} title={`${label}: ${num(value)}${unit}`}>
          <span className="bar-label">{label}</span>
          <span className="bar-value">{num(value)}{unit}{total !== undefined && ` · ${percent(value, total)}%`}</span>
          <i><b style={{ width: `${(value / (total || max)) * 100}%`, background: own ?? color }} /></i>
        </li>
      ))}
    </ul>
  )
}

export const countBy = (list, key, name = (k) => k) => {
  const counts = new Map()
  for (const x of list) {
    const k = key(x)
    counts.set(k, (counts.get(k) ?? 0) + 1)
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([k, n]) => [name(k), n])
}

const H = 200
const PAD = { left: 34, right: 18, top: 12, bottom: 24 }

function niceMax(v) {
  if (v <= 4) return 4
  const step = 10 ** Math.floor(Math.log10(v))
  return [1, 2, 4, 5, 8, 10].map((m) => m * step).find((m) => m >= v)
}

// 날짜별 추이. series 가 하나면 세로 막대, 여럿이면 선. values 는 days 와 같은 길이
export function Trend({ days, series, unit = '명', label }) {
  const [at, setAt] = useState(null)
  // 그래프를 화면 너비 그대로 그려야 글자 크기가 휴대폰과 PC에서 같다
  const [W, setW] = useState(320)
  const plot = useRef(null)
  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setW(Math.max(200, Math.round(e.contentRect.width))))
    watch.observe(plot.current)
    return () => watch.disconnect()
  }, [])
  const max = niceMax(Math.max(0, ...series.flatMap((s) => s.values)))
  const inner = W - PAD.left - PAD.right
  const band = inner / days.length
  const x = (i) => PAD.left + band * (i + 0.5)
  const y = (v) => PAD.top + (H - PAD.top - PAD.bottom) * (1 - v / max)
  const single = series.length === 1
  const every = Math.ceil(days.length / Math.min(7, Math.floor(inner / 44)))
  const width = Math.max(1.5, Math.min(24, band - 2))

  const column = (v, i) => {
    if (!v) return null
    const top = y(v)
    const base = y(0)
    const r = Math.min(4, width / 2, base - top)
    const l = x(i) - width / 2
    return <path key={i} fill={series[0].color} opacity={at === null || at === i ? 1 : 0.45} d={`M${l} ${base}V${top + r}q0 ${-r} ${r} ${-r}h${width - 2 * r}q${r} 0 ${r} ${r}V${base}z`} />
  }
  const move = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const i = Math.floor((((e.clientX - box.left) / box.width) * W - PAD.left) / band)
    setAt(i >= 0 && i < days.length ? i : null)
  }
  const key = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    setAt((i) => Math.min(days.length - 1, Math.max(0, (i ?? days.length) + (e.key === 'ArrowLeft' ? -1 : 1))))
  }

  return (
    <div className="trend">
      {!single && <p className="legend">{series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}</span>)}</p>}
      <div className="plot" ref={plot}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} tabIndex={0} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)} onKeyDown={key} onBlur={() => setAt(null)}>
          {[0, 0.5, 1].map((f) => (
            <g key={f}>
              <line className="grid" x1={PAD.left} x2={W - PAD.right} y1={y(max * f)} y2={y(max * f)} />
              <text x={PAD.left - 6} y={y(max * f) + 4} textAnchor="end">{num(max * f)}</text>
            </g>
          ))}
          {days.map((d, i) => (days.length - 1 - i) % every === 0 && <text key={d} x={x(i)} y={H - 6} textAnchor="middle">{dayLabel(d)}</text>)}
          {!single && at !== null && <line className="cursor" x1={x(at)} x2={x(at)} y1={PAD.top} y2={y(0)} />}
          {single ? series[0].values.map(column) : series.map((s) => (
            <g key={s.name}>
              <polyline points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={s.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx={x(at ?? days.length - 1)} cy={y(s.values[at ?? days.length - 1])} r="4" fill={s.color} stroke="var(--card)" strokeWidth="2" />
            </g>
          ))}
        </svg>
        {at !== null && (
          <div className="tip" style={at > days.length / 2 ? { right: `${100 - (x(at) / W) * 100 + 2}%` } : { left: `${(x(at) / W) * 100 + 2}%` }}>
            <b>{dayLabel(days[at])}</b>
            {series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name} {num(s.values[at])}{unit}</span>)}
          </div>
        )}
      </div>
      <details>
        <summary>숫자로 보기</summary>
        <ul className="rows compact">
          {[...days.keys()].reverse().filter((i) => series.some((s) => s.values[i])).map((i) => (
            <li key={days[i]}><span>{dayLabel(days[i])}</span><span className="sub">{series.map((s) => `${single ? '' : `${s.name} `}${num(s.values[i])}${unit}`).join(' · ')}</span></li>
          ))}
        </ul>
      </details>
    </div>
  )
}

// 긴 목록: 처음에는 일부만 보여주고 더 보기
export function List({ items, render, step = 20, empty = '아직 없습니다.' }) {
  const [shown, setShown] = useState(step)
  if (!items.length) return <p className="note">{empty}</p>
  return (
    <>
      <ul className="rows">{items.slice(0, shown).map(render)}</ul>
      {items.length > shown && <button type="button" onClick={() => setShown((n) => n + step)}>더 보기 ({num(items.length - shown)}개 남음)</button>}
    </>
  )
}

export function Choice({ value, onChange, options, label }) {
  return (
    <div className="choice" role="group" aria-label={label}>
      {options.map(([v, name]) => <button type="button" key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{name}</button>)}
    </div>
  )
}

export function Failed({ what, error }) {
  return (
    <p className="failed" role="status">
      ⚠ {what} 자료를 불러오지 못했습니다. {error === 'rules' ? 'Firebase 콘솔에 최신 보안 규칙(firestore.rules)을 게시하면 보입니다.' : `(${error})`}
    </p>
  )
}
