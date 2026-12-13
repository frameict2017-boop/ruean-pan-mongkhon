export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBeCGNEQVJG0fGjmKPRn6UIB_vcw_hK7FY",
  authDomain: "ruean-pan-mongkhon.firebaseapp.com",
  projectId: "ruean-pan-mongkhon",
  storageBucket: "ruean-pan-mongkhon.firebasestorage.app",
  messagingSenderId: "249882922365",
  appId: "1:249882922365:web:4a1ba96eaf1156358b9014",
  measurementId: "G-01NMTSQ7X6"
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
    String(FIREBASE_CONFIG.apiKey || "").trim().startsWith("AIza") &&
    String(FIREBASE_CONFIG.projectId || "").trim() !== ""
  );
}