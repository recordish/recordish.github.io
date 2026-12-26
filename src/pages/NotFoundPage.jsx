import { Link } from 'react-router-dom'
import { t } from '../i18n'

export default function NotFoundPage() {
  return (
    <div className="empty">
      <p>{t('페이지를 찾을 수 없습니다.')}</p>
      <Link to="/">{t('홈으로')}</Link>
    </div>
  )
}
