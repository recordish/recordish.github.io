// 화면 언어: 한국어(원문) · 영어 · 일본어 · 스페인어 · 포르투갈어(포르투갈) · 인도네시아어 · 독일어 · 이탈리아어 · 태국어 · 스웨덴어 · 프랑스어 · 베트남어
// - 코드에는 한국어 문구를 그대로 쓰고 t('문구') 로 감쌉니다. 번역은 messages.js 에 있고, 없으면 한국어가 그대로 나옵니다
// - 값 넣기: t('{0}개 있어요', 3) / 링크 등 화면 요소를 넣을 때: rich('{0}에 동의합니다', <a …/>)
// - 같은 한국어인데 번역이 달라야 하면 '##설명' 을 붙입니다 ('수정##저장 버튼'). 화면에는 ## 앞부분만 나옵니다
// - 언어 고르기: 마이페이지·로그인 화면에서 고른 값 → 기기 언어 → 영어. 바꾸면 화면을 새로 불러옵니다
import { Fragment, createElement } from 'react'
import { messages } from './messages'

// 차례: 전체 사용자 수(모국어 + 제2언어)가 많은 순서
export const LANGUAGES = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'pt', label: 'Português' },
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'de', label: 'Deutsch' },
  { value: 'ja', label: '日本語' },
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'ko', label: '한국어' },
  { value: 'th', label: 'ไทย' },
  { value: 'it', label: 'Italiano' },
  { value: 'sv', label: 'Svenska' },
]
const KEY = 'recordish:lang'
const supported = (code) => LANGUAGES.some((l) => l.value === code)

function savedLanguage() {
  try {
    const code = localStorage.getItem(KEY)
    return supported(code) ? code : null
  } catch {
    return null
  }
}

function deviceLanguage() {
  const list = navigator.languages?.length ? navigator.languages : [navigator.language || 'en']
  return list.map((code) => code.toLowerCase().split('-')[0]).find(supported) ?? 'en'
}

export const lang = savedLanguage() ?? deviceLanguage()
document.documentElement.lang = lang

const COLUMN = { en: 0, ja: 1, es: 2, pt: 3, id: 4, de: 5, it: 6, th: 7, sv: 8, fr: 9, vi: 10 }

function translate(key) {
  const korean = key.split('##')[0]
  if (lang === 'ko') return korean
  const found = messages[key]?.[COLUMN[lang]]
  if (!found && import.meta.env.DEV) console.warn('번역 없음:', key)
  return found ?? korean
}

export const t = (key, ...values) => translate(key).replace(/\{(\d)\}/g, (_, i) => values[i])

export const rich = (key, ...nodes) =>
  translate(key)
    .split(/\{(\d)\}/)
    .map((part, i) => createElement(Fragment, { key: i }, i % 2 ? nodes[part] : part))

// 이용약관·개인정보처리방침 주소 (terms | privacy)
export const legalUrl = (page) => (lang === 'ko' ? `/${page}.html` : `/${page}.${lang}.html`)

export const chosenLanguage = () => savedLanguage() ?? ''

// code 가 빈 값이면 기기 언어를 따릅니다
export function chooseLanguage(code) {
  try {
    if (code) localStorage.setItem(KEY, code)
    else localStorage.removeItem(KEY)
  } catch {
    // 저장소를 못 쓰면 바꿀 수 없습니다
  }
  location.reload()
}
