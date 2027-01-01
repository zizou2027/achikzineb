/* إعدادات عامة. قيم Firebase وأكواد الإعلانات تأتي من Vercel Environment Variables أثناء البناء
   ويولّدها scripts/gen-firebase-config.mjs إلى public/firebase-config.js.
   قيم Firebase العامة للويب ليست سرا؛ الحماية الحقيقية في firestore.rules و storage.rules. */
(function () {
  var f = window.AZ_FIREBASE || {};
  function v(x, envName) { return (typeof x === "string" && x.trim()) ? x.trim() : ("ضع " + envName + " هنا"); }
  var a = f.ads || {};
  window.AZ_CONFIG = {
    firebase: {
      apiKey: v(f.apiKey, "FIREBASE_API_KEY"),
      authDomain: v(f.authDomain, "FIREBASE_AUTH_DOMAIN"),
      projectId: v(f.projectId, "FIREBASE_PROJECT_ID"),
      storageBucket: v(f.storageBucket, "FIREBASE_STORAGE_BUCKET"),
      messagingSenderId: v(f.messagingSenderId, "FIREBASE_MESSAGING_SENDER_ID"),
      appId: v(f.appId, "FIREBASE_APP_ID"),
      endpoints: f.endpoints || null
    },
    /* بريد حساب صاحبة الموقع في Firebase Auth: تحقق إضافي في الواجهة فقط.
       السلطة الحقيقية هي وثيقة admins/{UID} في Firestore وقواعد الأمان. */
    ownerEmail: v(f.ownerEmail, "FIREBASE_OWNER_EMAIL"),
    /* كود إعلان كل شبكة: يأتي من متغيرات ADS_MONETAG و ADS_ADSTERRA و ADS_PROPELLERADS و ADS_HILLTOPADS.
       يبقى فارغا حتى توفره الشبكة. لا شيء يُشحن ما لم توافق على ملفات تعريف الارتباط. */
    ads: {
      monetag: (typeof a.monetag === "string" && a.monetag.trim()) ? a.monetag.trim() : "",
      adsterra: (typeof a.adsterra === "string" && a.adsterra.trim()) ? a.adsterra.trim() : "",
      propellerads: (typeof a.propellerads === "string" && a.propellerads.trim()) ? a.propellerads.trim() : "",
      hilltopads: (typeof a.hilltopads === "string" && a.hilltopads.trim()) ? a.hilltopads.trim() : ""
    }
  };
})();
