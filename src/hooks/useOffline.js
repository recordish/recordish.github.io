import { useSyncExternalStore } from 'react'

const subscribe = (onChange) => {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

// 기기의 인터넷 연결이 끊겼는지. 끊기거나 다시 연결되면 화면이 저절로 바뀝니다
export const useOffline = () => useSyncExternalStore(subscribe, () => !navigator.onLine)
