import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import LanguageSelect from '../components/LanguageSelect'
import { useAuth } from '../contexts/AuthContext'
import { checkAdmin } from '../services/adminService'
import { deleteAccount, isEmailUser, logout } from '../services/authService'
import { defaultName, NAME_MAX, updateName, validateName } from '../services/profileService'
import { flushQueue } from '../services/memoService'
import { loadQueue } from '../services/offlineMemos'
import { getBlocked, unblockUser } from '../services/safetyService'
import { loadMyServices, SERVICES } from '../services/ssoService'
import { fullDateTime } from '../utils/relativeTime'
import { legalUrl, t } from '../i18n'

const formatDate = (value) => (value ? fullDateTime(new Date(value).getTime()) : '-')

// 마이페이지: 내 정보, 이름(공개 메모 작성자) 확인·수정, 가입일·마지막 접속·접속 횟수, 차단한 사용자, 로그아웃, 계정 삭제
export default function AccountPage() {
  const { user, profile, setProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [nameError, setNameError] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)
  // 차단한 사용자 (null = 불러오는 중)
  const [blocked, setBlocked] = useState(null)
  useEffect(() => {
    if (!user) return
    getBlocked(user)
      .then(setBlocked)
      .catch(() => setBlocked([]))
  }, [user])

  // 통합 계정으로 써 본 서비스의 마지막 이용 시각 (불러오지 못하면 비워 둠)
  const [uses, setUses] = useState([])
  useEffect(() => {
    if (!user?.getIdToken) return
    let alive = true
    loadMyServices(user).then((list) => alive && setUses(list), () => {})
    return () => {
      alive = false
    }
  }, [user])

  // 운영자 계정이면 관리자 페이지 링크를 보여줍니다
  const [admin, setAdmin] = useState(false)
  useEffect(() => {
    let alive = true
    checkAdmin(user).then((ok) => alive && setAdmin(ok))
    return () => {
      alive = false
    }
  }, [user])

  const handleUnblock = async (b) => {
    if (!confirm(t('{0} 님의 차단을 해제할까요?', b.name || t('이 사용자')))) return
    try {
      setBlocked(await unblockUser(user, b.uid))
    } catch (e) {
      alert(t('해제하지 못했습니다.\n{0}', e.message))
    }
  }

  if (!user) return <p className="empty">{t('로컬 모드에서는 마이페이지가 없습니다.')}</p>

  const fallback = defaultName(user)
  const currentName = profile?.name || fallback

  const startEdit = () => {
    setDraft(currentName)
    setNameError('')
    setEditing(true)
  }

  const saveName = async (name) => {
    setSaving(true)
    try {
      setProfile(await updateName(user, name))
      setEditing(false)
    } catch (e) {
      setNameError(t('저장하지 못했습니다: {0}', e.message))
    } finally {
      setSaving(false)
    }
  }

  const handleSave = (e) => {
    e.preventDefault()
    const { name, error } = validateName(draft)
    if (error) return setNameError(error)
    // 기본값(가입 일시 숫자)과 같으면 따로 저장하지 않고 기본값으로 둡니다
    saveName(name === fallback ? null : name)
  }

  const handleLogout = async () => {
    // 아직 올리지 못한 오프라인 변경은 로그아웃하면 사라지므로, 먼저 올려 보고 남으면 물어봅니다
    await flushQueue(user)
    const left = loadQueue(user.uid).length
    if (left > 0 && !confirm(t('아직 서버에 올리지 못한 메모 변경이 {0}개 있어요.\n지금 로그아웃하면 사라집니다. 그래도 로그아웃할까요?', left))) return
    await logout()
    navigate('/', { replace: true })
  }

  const handleDelete = async () => {
    const ok = confirm(t('정말 계정을 삭제할까요?\n\n메모와 게임 저장 기록을 포함해 모든 서비스의 데이터가 바로 삭제되며 되돌릴 수 없습니다.'))
    if (!ok) return
    setDeleting(true)
    try {
      await deleteAccount()
      alert(t('계정이 삭제되었습니다. 그동안 이용해 주셔서 감사합니다.'))
      navigate('/', { replace: true })
    } catch (e) {
      alert(t('계정을 삭제하지 못했습니다.\n{0}', e.message))
      setDeleting(false)
    }
  }

  return (
    <div className="mypage">
      <h2 className="page-title">{t('마이페이지')}</h2>

      <section className="card">
        <h3>{t('내 정보')}</h3>
        <dl className="info-list">
          <dt>{t('로그인 계정')}</dt>
          <dd>{user.email}</dd>
          <dt>{t('로그인 방법')}</dt>
          <dd>{isEmailUser(user) ? t('이메일 (초대 코드 가입)') : 'Google'}</dd>
        </dl>
      </section>

      <section className="card">
        <h3>{t('함께 쓰는 서비스')}</h3>
        <p className="hint">{t('이 계정 하나로 아래 서비스를 모두 쓸 수 있어요. 한 곳에서 로그인하거나 로그아웃하면 모두 함께 바뀝니다.')}</p>
        <ul className="service-list">
          {SERVICES.map((s) => {
            const last = uses.find((u) => u.svc === s.id)?.last
            return (
              <li key={s.id}>
                <a href={s.url}>{s.name}</a>
                <span className="hint">{last ? t('마지막 이용 {0}', formatDate(last)) : ''}</span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="card">
        <h3>{t('이름')}</h3>
        <p className="hint">{t('공개 메모에 작성자로 표시됩니다. 기본값은 자동으로 정해진 영어 이름이에요 (예: Running Wolf).')}</p>
        {editing ? (
          <form className="name-form" onSubmit={handleSave}>
            <input
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                setNameError('')
              }}
              maxLength={NAME_MAX + 10}
              aria-label={t('새 이름')}
              aria-invalid={Boolean(nameError)}
              aria-describedby="name-help"
              autoFocus
            />
            <div className="actions">
              <button type="button" onClick={() => setEditing(false)} disabled={saving}>{t('취소')}</button>
              <button type="submit" className="primary" disabled={saving}>{saving ? t('저장 중…') : t('저장')}</button>
            </div>
            <p id="name-help" className={nameError ? 'error' : 'hint'}>
              {nameError || t('{0} / {1}자', draft.trim().length, NAME_MAX)}
            </p>
          </form>
        ) : (
          <div className="name-row">
            <strong className="name-value">{currentName}</strong>
            {!profile?.name && <span className="hint">{t('(기본값)')}</span>}
            <span className="name-actions">
              <button type="button" onClick={startEdit} disabled={!profile}>{t('수정')}</button>
              {profile?.name && (
                <button type="button" onClick={() => saveName(null)} disabled={saving}>{t('기본값으로')}</button>
              )}
            </span>
          </div>
        )}
        {!profile && <p className="hint">{t('프로필을 불러오는 중이에요…')}</p>}
      </section>

      <section className="card">
        <h3>{t('이용 기록')}</h3>
        <dl className="info-list">
          <dt>{t('가입일')}</dt>
          <dd>{formatDate(user.metadata.creationTime)}</dd>
          <dt>{t('마지막 접속')}</dt>
          <dd>{profile ? (profile.prevVisitAt ? formatDate(profile.prevVisitAt) : t('이번이 첫 접속이에요')) : '-'}</dd>
          <dt>{t('접속 횟수')}</dt>
          <dd>{profile ? t('{0}회', (profile.visitCount ?? 0).toLocaleString()) : '-'}</dd>
        </dl>
      </section>

      <section className="card">
        <h3>{t('화면 언어')}</h3>
        <LanguageSelect />
      </section>

      <section className="card">
        <h3>{t('차단한 사용자')}</h3>
        {blocked === null ? (
          <p className="hint">{t('불러오는 중…')}</p>
        ) : blocked.length === 0 ? (
          <p className="hint">{t('차단한 사용자가 없어요. 공개 메모의 ⋮ 메뉴에서 차단할 수 있어요.')}</p>
        ) : (
          <ul className="blocked-list">
            {blocked.map((b) => (
              <li key={b.uid}>
                <span>{b.name || t('이름 없음')}</span>
                <button type="button" onClick={() => handleUnblock(b)}>{t('해제')}</button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {admin && <a href="https://recordish.com/admin/">관리자 페이지 (모든 서비스)</a>}

      <button type="button" onClick={handleLogout}>{t('로그아웃')}</button>

      {/* 계정 삭제는 눈에 띄지 않게 하단 링크 옆에 둡니다 (누르면 확인창이 한 번 더 뜸) */}
      <p className="links footer-links">
        <a href={legalUrl('terms')}>{t('이용약관')}</a>
        <span aria-hidden="true">·</span>
        <a href={legalUrl('privacy')}>{t('개인정보처리방침')}</a>
        <span aria-hidden="true">·</span>
        <button type="button" className="link-button" onClick={handleDelete} disabled={deleting}>
          {deleting ? t('계정 삭제 중…') : t('계정 삭제')}
        </button>
      </p>
    </div>
  )
}
