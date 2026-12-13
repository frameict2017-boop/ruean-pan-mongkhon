export const FIREBASE_CONFIG = {
  apiKey: "AIzaSy...", // <--- ใส่ค่าจริงจาก Firebase Console
  authDomain: "ชื่อโปรเจกต์.firebaseapp.com",
  projectId: "ชื่อโปรเจกต์",
  storageBucket: "ชื่อโปรเจกต์.firebasestorage.app",
  messagingSenderId: "ตัวเลข...",
  appId: "1:ตัวเลข:web:..."
};

export const SITE_DOC_PATH = {
  collection: "panShopSite",
  docId: "main"
};

export const ALLOWED_ADMIN_EMAILS = [
  "frame.ict.2017@gmail.com"
];

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY"
  );
}