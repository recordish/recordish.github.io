import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { chooseLanguage, chosenLanguage, lang, LANGUAGES, t } from '../i18n'
import { logActivity } from '../services/activityService'

// 국기 그림: src/assets/flags/{언어}.svg (country-flag-icons, MIT). 윈도우에서는 국기 이모지가 안 보여서 그림을 씁니다
const FLAGS = import.meta.glob('../assets/flags/*.svg', { eager: true, query: '?url', import: 'default' })

function Icon({ code }) {
  if (code) return <img className="language-flag" src={FLAGS[`../assets/flags/${code}.svg`]} alt="" />
  return (
    <svg className="language-flag globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  )
}

function LanguageLayer({ options, current, onClose }) {
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.querySelector('[aria-pressed="true"]')?.focus()
    const onKeyDown = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="dialog-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog-box language-layer" role="dialog" aria-modal="true" aria-labelledby="language-title">
        <h3 id="language-title">{t('화면 언어')}</h3>
        <div className="language-list" ref={listRef}>
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              lang={o.value || undefined}
              aria-pressed={o.value === current}
              onClick={() => {
                if (o.value === current) return onClose()
                logActivity('lang', { k: o.value || 'auto' }) // 화면을 새로 불러온 뒤 보내집니다
                chooseLanguage(o.value)
              }}
            >
              <Icon code={o.value} />
              <span>{o.label}</span>
              {o.value === current && <span className="language-check" aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
        <div className="dialog-actions">
          <button type="button" onClick={onClose}>{t('취소')}</button>
        </div>
      </div>
    </div>
  )
}

// 화면 언어 고르기 (마이페이지, 로그인 화면): 누르면 국기와 언어 이름이 있는 창이 뜹니다
// plain: 테두리 없이 지금 쓰는 언어의 국기와 이름 (로그인 화면의 그림 위)
export default function LanguageSelect({ plain = false }) {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)
  const options = [{ value: '', label: t('기기 언어 따르기') }, ...LANGUAGES]
  const current = options.find((o) => o.value === chosenLanguage())
  const label = plain ? LANGUAGES.find((l) => l.value === lang).label : current.label
  const [close] = useState(() => () => {
    setOpen(false)
    buttonRef.current?.focus()
  })

  return (
    <>
      <button
        type="button"
        className={`language-select${plain ? ' plain' : ''}`}
        ref={buttonRef}
        aria-haspopup="dialog"
        aria-label={`${t('화면 언어')}: ${label}`}
        onClick={() => setOpen(true)}
      >
        <Icon code={plain ? lang : current.value} />
        <span>{label}</span>
        <span className="language-arrow" aria-hidden="true">▾</span>
      </button>
      {/* 창은 body에 붙입니다. 게임 로그인 화면의 흰 글자색을 물려받으면 흰 바탕에서 안 보입니다 */}
      {open && createPortal(<LanguageLayer options={options} current={current.value} onClose={close} />, document.body)}
    </>
  )
}
