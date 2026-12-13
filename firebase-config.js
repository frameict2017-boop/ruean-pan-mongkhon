export const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

export const SITE_DOC_PATH = {
  collection: "panShopSite",
  docId: "main"
};

// ระบุอีเมลแอดมินที่อนุญาตให้เข้าใช้งานหน้าจัดการ
export const ALLOWED_ADMIN_EMAILS = [
  "admin@example.com"
];

export function isFirebaseConfigured() {
  return Boolean(
    FIREBASE_CONFIG &&
    FIREBASE_CONFIG.apiKey &&
    FIREBASE_CONFIG.apiKey !== "YOUR_API_KEY"
  );
}