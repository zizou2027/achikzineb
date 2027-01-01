/* إعدادات عامة. قيم Firebase تأتي من Vercel Environment Variables أثناء البناء
   ويولّدها scripts/gen-firebase-config.mjs إلى public/firebase-config.js.
   قيم Firebase العامة للويب ليست سرا؛ الحماية الحقيقية في firestore.rules و storage.rules. */
(function () {
  var f = window.AZ_FIREBASE || {};
  function v(x, envName) { return (typeof x === "string" && x.trim()) ? x.trim() : ("ضع " + envName + " هنا"); }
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
    /* كود إعلان كل شبكة: ضع هنا ما تعطيه الشبكة (سطر script أو ما يعادله). لا شيء يُشحن ما لم توافق على ملفات تعريف الارتباط. */
    ads: {
      monetag: "",
      adsterra: "",
      propellerads: "",
      hilltopads: ""
    }
  };
})();
