// Firebase 초기화
// .env.local(또는 GitHub Secrets)에 VITE_FIREBASE_* 값이 모두 있으면 Firebase를 사용하고,
// 없으면 null 을 내보내서 앱이 로컬 모드(localStorage)로 동작합니다.
import { initializeApp } from 'firebase/app'
import { Capacitor } from '@capacitor/core'
import { browserLocalPersistence, connectAuthEmulator, getAuth, indexedDBLocalPersistence, initializeAuth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore/lite'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const isFirebaseConfigured = Object.values(firebaseConfig).every(Boolean)

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null

// 안드로이드 앱은 웹 팝업 로그인을 쓰지 않으므로, 인터넷이 필요한 팝업 준비 과정 없이 시작합니다
const makeAuth = () =>
  Capacitor.isNativePlatform() ? initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] }) : getAuth(app)

export const auth = app ? makeAuth() : null
export const db = app ? getFirestore(app) : null

// 개발용: VITE_USE_FIREBASE_EMULATOR=true 이면 로컬 에뮬레이터에 연결합니다.
if (app && import.meta.env.VITE_USE_FIREBASE_EMULATOR === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
  connectFirestoreEmulator(db, '127.0.0.1', 8080)
}
