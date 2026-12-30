import { Link } from 'react-router-dom'
import { t } from '../i18n'

// 오프라인에서 공개메모 화면을 열었을 때의 안내. canReadMine: 비공개메모로 가는 버튼을 보일지 (로그인한 사람만)
export default function OfflineNotice({ canReadMine }) {
  return (
    <div className="offline-notice" role="status">
      <svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3zM3 3l18 18" />
      </svg>
      <p>{t('오프라인에서는 사용할 수 없습니다')}</p>
      {canReadMine && <Link to="/mine" className="offline-button">{t('비공개메모 보기')}</Link>}
    </div>
  )
}
