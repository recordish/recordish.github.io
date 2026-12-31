import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { friendlySaveError } from '../utils/updateCheck'
import { useAuth } from '../contexts/AuthContext'
import * as memoService from '../services/memoService'
import { loadOffline, withPending } from '../services/offlineMemos'
import * as safety from '../services/safetyService'
import { logActivity } from '../services/activityService'
import { t } from '../i18n'

// 화면별 메모 목록
// mode: 'all'    → 나와 다른 사람의 공개 메모 (공개메모 전체, /feed)    — 20개씩 "더 보기"
//       'mine'   → 내가 쓴 비공개 메모 (나만보기, /mine)  — 20개씩, 끝까지 내리면 이어서
//       'public' → 내가 쓴 공개 메모 (내가 쓴 공개메모, /public)  — 20개씩, 끝까지 내리면 이어서
export function useFeed(mode) {
  const { user } = useAuth()
  const isFeed = mode === 'all'

  const [publicMemos, setPublicMemos] = useState([])
  const [privateMemos, setPrivateMemos] = useState([])
  const [next, setNext] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  // 이어 불러오기에 실패했으면 true (저절로 다시 시도하지 않고 '더 보기' 버튼으로만)
  const [moreFailed, setMoreFailed] = useState(false)
  // 지금까지 서버에서 받은 내 메모 (올리지 못한 변경을 겹치기 전)
  const mine = useRef([])
  // 마지막 불러오기가 실패해 mine 이 옛 목록일 수 있으면 true
  const stale = useRef(false)
  const [error, setError] = useState('')
  // 서버 목록을 아직 한 번도 못 받았고 이 기기에 저장된 것도 없으면 true ('메모가 없습니다'라고 하지 않기 위해)
  const [unknown, setUnknown] = useState(false)
  // 전체 화면에서 숨길 것: 내가 차단한 사용자의 메모, 내가 신고한 메모
  const [filter, setFilter] = useState({ blockedUids: new Set(), reportedIds: new Set() })

  // 첫 페이지 불러오기 (화면 진입, 로그인/로그아웃, 작성·수정·삭제 후)
  const fetchFirst = useCallback(
    (size) =>
      Promise.all([
        isFeed ? memoService.getPublicMemos(user) : { memos: [], next: null },
        isFeed ? null : memoService.getMyMemos(user, mode === 'public', { size }),
        // 차단·신고 목록을 못 불러와도 목록은 보여줍니다
        isFeed ? safety.getFeedFilter(user).catch(() => null) : null,
      ]),
    [user, isFeed, mode],
  )
  const showMine = (memos) => {
    mine.current = memos
    setPrivateMemos(mode === 'mine' && user ? withPending(user.uid, memos) : memos)
  }
  const apply = ([page, myPage, nextFilter]) => {
    if (nextFilter) setFilter(nextFilter)
    setPublicMemos(page.memos)
    setNext(isFeed ? page.next : myPage.next)
    if (myPage) showMine(myPage.memos)
    stale.current = false
    setMoreFailed(false)
    setError('')
    setUnknown(false)
  }
  // 이 기기에 저장된 목록을 바로 보여줍니다 (인터넷이 없어도 앱이 그대로 열리도록). 없으면 false
  // count: 최신순으로 몇 개까지 (생략하면 전부. 서버에 닿지 못할 때는 전부 보여줍니다)
  const showSaved = (count = Infinity) => {
    const list = mode === 'mine' ? user && loadOffline(user.uid)?.memos : memoService.getSavedPublic(user, mode)
    if (!list) return false
    const created = (m) => m.createdAt ?? m.updatedAt ?? 0
    const saved = [...list].sort((a, b) => created(b) - created(a)).slice(0, count)
    ;(isFeed ? setPublicMemos : setPrivateMemos)(saved)
    setLoading(false)
    return true
  }
  const failed = (e) => {
    stale.current = true
    setMoreFailed(true)
    // 서버에 닿지 못한 것은 오류로 보여주지 않습니다. 저장된 목록을 그대로 두고, 연결되면 저절로 바뀝니다
    if (!memoService.isNetworkError(e)) return setError(e.message)
    setError('')
    if (!showSaved()) setUnknown(true)
  }

  // 가장 나중에 시작한 불러오기 결과만 화면에 씁니다 (먼저 시작한 것이 늦게 끝나 옛 목록으로 덮는 것 방지)
  const latest = useRef(0)
  // more: 지금 보이는 것보다 몇 개 더. 작성·수정·삭제 뒤에도 내려 본 만큼은 그대로 보이게 합니다
  const load = async (more = 0) => {
    const turn = ++latest.current
    const size = Math.max(memoService.PAGE_SIZE, mine.current.length + more)
    if (turn === 1 || mode === 'mine') showSaved(navigator.onLine ? size : Infinity)
    try {
      const data = await fetchFirst(size)
      if (turn === latest.current) apply(data)
    } catch (e) {
      if (turn === latest.current) failed(e)
    } finally {
      if (turn === latest.current) setLoading(false)
    }
  }
  const loadRef = useRef(load)
  useEffect(() => {
    loadRef.current = load
  })

  useEffect(() => {
    const turns = latest
    mine.current = [] // 다른 화면·다른 계정에서 내려 본 만큼은 이어받지 않습니다
    const refresh = () => loadRef.current()
    refresh()
    // 인터넷이 다시 연결되거나, 오프라인 변경을 서버에 올린 뒤에는 최신 목록으로 바꿉니다
    window.addEventListener('online', refresh)
    window.addEventListener('recordish:synced', refresh)
    return () => {
      turns.current++ // 화면을 떠나면 진행 중인 결과는 버립니다
      window.removeEventListener('online', refresh)
      window.removeEventListener('recordish:synced', refresh)
    }
  }, [fetchFirst])

  const loadMore = useCallback(async () => {
    if (!next || loadingMore) return
    setLoadingMore(true)
    setMoreFailed(false)
    const turn = latest.current
    try {
      if (!isFeed) {
        if (stale.current) return await loadRef.current(memoService.PAGE_SIZE)
        const page = await memoService.getMyMemos(user, mode === 'public', { cursor: next })
        if (turn !== latest.current) return // 그사이 목록을 새로 불러왔으면 버립니다
        const seen = new Set(page.memos.map((m) => m.id))
        const memos = page.all ? page.memos : [...mine.current.filter((m) => !seen.has(m.id)), ...page.memos]
        mine.current = memos
        setPrivateMemos(mode === 'mine' ? withPending(user.uid, memos) : memos)
        setNext(page.next)
        logActivity('more')
        return
      }
      const page = await memoService.getPublicMemos(user, next)
      // 그사이 수정되어 순서가 바뀐 메모가 두 번 나오지 않도록 걸러냅니다.
      setPublicMemos((prev) => {
        const seen = new Set(prev.map((m) => m.id))
        return [...prev, ...page.memos.filter((m) => !seen.has(m.id))]
      })
      setNext(page.next)
      logActivity('more')
    } catch (e) {
      setMoreFailed(true)
      if (!memoService.isNetworkError(e)) setError(e.message)
    } finally {
      setLoadingMore(false)
    }
  }, [user, isFeed, mode, next, loadingMore])

  const memos = useMemo(() => {
    // 전체 화면은 공개 메모 목록, 나머지는 내 메모 목록 (둘 중 하나만 채워집니다)
    // 작성 시각 기준 최신순 (수정해도 순서가 바뀌지 않음)
    const created = (m) => m.createdAt ?? m.updatedAt ?? 0
    const shown = publicMemos.filter((m) => !filter.blockedUids.has(m.uid) && !filter.reportedIds.has(m.id))
    return [...shown, ...privateMemos].sort((a, b) => created(b) - created(a))
  }, [publicMemos, privateMemos, filter])

  // 저장 공간 초과, 내부 제한, 네트워크 오류 등으로 실패하면 알리고 false 를 돌려줍니다.
  const run = async (action) => {
    try {
      await action()
    } catch (e) {
      alert(t('저장하지 못했습니다.\n{0}', friendlySaveError(e)))
      return false
    }
    // 저장은 끝났으므로, 목록을 새로 못 받아도 실패로 알리지 않습니다
    // 나만보기는 이 기기의 목록이 바로 바뀌므로 서버를 기다리지 않습니다
    const loaded = load(1)
    if (mode !== 'mine') await loaded
    return true
  }

  return {
    memos,
    loading,
    loadingMore,
    error,
    unknown,
    hasMore: Boolean(next),
    // 끝까지 내리면 저절로 이어 불러올지 (내 메모 목록만)
    autoMore: !isFeed && Boolean(next) && !loadingMore && !moreFailed,
    loadMore,
    addMemo: (data) => run(() => memoService.createMemo(user, data)),
    editMemo: (id, data) => run(() => memoService.updateMemo(user, id, data)),
    removeMemo: (id) => run(() => memoService.deleteMemo(user, id)),
    // 신고하면 내 화면에서 그 메모를 바로 숨깁니다
    reportMemo: async (memo, reason) => {
      await safety.reportMemo(user, memo, reason)
      setFilter((f) => ({ ...f, reportedIds: new Set([...f.reportedIds, memo.id]) }))
    },
    // 차단하면 그 사람의 공개 메모를 모두 숨깁니다
    blockUser: async (memo) => {
      await safety.blockUser(user, { uid: memo.uid, name: memo.authorName })
      setFilter((f) => ({ ...f, blockedUids: new Set([...f.blockedUids, memo.uid]) }))
    },
  }
}
