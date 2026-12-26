import { chooseLanguage, chosenLanguage, LANGUAGES, t } from '../i18n'

// 화면 언어 고르기 (마이페이지, 로그인 화면)
export default function LanguageSelect() {
  return (
    <select className="language-select" aria-label={t('화면 언어')} value={chosenLanguage()} onChange={(e) => chooseLanguage(e.target.value)}>
      <option value="">{t('기기 언어 따르기')}</option>
      {LANGUAGES.map((l) => (
        <option key={l.value} value={l.value} lang={l.value}>{l.label}</option>
      ))}
    </select>
  )
}
