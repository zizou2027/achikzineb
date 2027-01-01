// Generates public/firebase-config.js from Vercel Environment Variables.
// Firebase web config is public; security lives in firestore.rules and storage.rules.
// Ad network codes are read from env and shipped only as empty values until provided.
import { writeFile } from "node:fs/promises";

const env = process.env;
const pick = (...names) => {
  for (const n of names) if (env[n] && String(env[n]).trim()) return String(env[n]).trim();
  return "";
};

const cfg = {
  apiKey: pick("FIREBASE_API_KEY", "NEXT_PUBLIC_FIREBASE_API_KEY"),
  authDomain: pick("FIREBASE_AUTH_DOMAIN", "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN"),
  projectId: pick("FIREBASE_PROJECT_ID", "NEXT_PUBLIC_FIREBASE_PROJECT_ID"),
  storageBucket: pick("FIREBASE_STORAGE_BUCKET", "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET"),
  messagingSenderId: pick("FIREBASE_MESSAGING_SENDER_ID", "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID"),
  appId: pick("FIREBASE_APP_ID", "NEXT_PUBLIC_FIREBASE_APP_ID"),
  ownerEmail: pick("FIREBASE_OWNER_EMAIL", "NEXT_PUBLIC_FIREBASE_OWNER_EMAIL")
};

const ads = {
  monetag: pick("ADS_MONETAG"),
  adsterra: pick("ADS_ADSTERRA"),
  propellerads: pick("ADS_PROPELLERADS"),
  hilltopads: pick("ADS_HILLTOPADS")
};

const body =
  "/* ملف مولّد آليا من متغيرات بيئة Vercel. لا تحفظ فيه أي مفتاح سري. */\n" +
  "window.AZ_FIREBASE = " + JSON.stringify(Object.assign({}, cfg, { ads: ads }), null, 2) + ";\n";
await writeFile("public/firebase-config.js", body, "utf8");

const missing = Object.entries(cfg).filter(([, v]) => !v).map(([k]) => k);
if (missing.length) {
  console.log("Firebase config not set yet (placeholders will be used): " + missing.join(", "));
} else {
  console.log("Firebase config generated for project: " + cfg.projectId);
}
const missingAds = Object.entries(ads).filter(([, v]) => !v).map(([k]) => k);
if (missingAds.length) {
  console.log("Ad codes not set yet (empty slots will be shown): " + missingAds.join(", "));
}
