# عاشق زينب - النبيلة & البروفسورة / Achik Zineb - Noble & Professore

الموقع الشخصي للبروفسورة عاشق زينب من الدار البيضاء، المغرب. موقع ثابت خفيف (HTML + CSS + JavaScript فقط، بلا مكتبات خارجية وبلا خطوط خارجية)، يعمل على الهاتف والحاسوب وحتى شاشة 240px، ويفتح دون إنترنت بعد أول زيارة.

> «النبيلة» و«البروفسورة» اسمان وصفيان فقط، لا يعنيان أي اعتماد رسمي من الدولة. المشروع شخص ذاتي.

## التشغيل

```bash
npm install      # لا توجد اعتماديات، اختياري
npm run dev      # خادم محلي على http://localhost:3000 يخدم مجلد public/
npm run build    # يولّد firebase-config.js من متغيرات البيئة ثم يتحقق: الملفات، الترجمات، البيانات، المنشوران السياسيان، الصور المرفقة، 100 موقع، 100 سيمبول، وزن الصفحة الأولى
```

النشر على Vercel تلقائي من GitHub: `buildCommand: npm run build`، `outputDirectory: public`، والرؤوس الأمنية في `vercel.json`.

## البنية

```
public/
  index.html            الصفحة الوحيدة (بنر جانبي، بنر الوسط، الرئيسية، الأرشيف، الكورسات، حول)
  legal.html            ستة مستندات قانونية (إشعار، خصوصية، شروط، إخلاء، كورسات، تعليق)
  privacy.html terms.html   تحويلان إلى legal.html
  styles.css            كل التنسيقات: 5 سمات لونية، 11 مجموعة خلفيات، حتى 240px
  data.js               بيانات الموقع: 10 تصنيفات، 46 وزيرا ووزيرة، المنشوران، السلسلة، الكورسات، السمات، الخلفيات، اللغات، الإعلانات، سقف 500 درهم
  i18n.js               نصوص الواجهة: العربية، الفرنسية، الإنجليزية
  firebase-config.js    مولّد آليا من Environment Variables أثناء البناء (لا تحفظ فيه أسرارا)
  config.js             يقرأ firebase-config.js + أكواد الإعلانات، ويعرض «ضع ... هنا» عند غياب القيم
  app.js                منطق الواجهة + Firebase Auth/Firestore/Storage عبر REST + طابور دون إنترنت
  admin.js              لوحة المديرة (تُحمّل عند فتحها فقط)
  sites.js              أيقونات SVG مرسومة بالكود للمئة موقع (تُحمّل عند الحاجة)
  symbols.js            لوحة السيمبول: 100 سيمبول في 25 مجموعة (تُحمّل عند الحاجة)
  images/people/        صور الوزراء والوزيرات المرفقة فقط (18 صورة، 220×274 مضغوطة)؛ الباقي مربعات فارغة
  images/government-group.jpg   الصورة الجماعية للحكومة
  sw.js manifest.webmanifest icon.svg robots.txt sitemap.xml
firestore.rules         قواعد أمان Firestore
storage.rules           قواعد أمان Firebase Storage
firebase.json           ربط القواعد بالنشر عبر Firebase CLI
firestore.indexes.json  فهارس الاستعلامات المركبة
scripts/gen-firebase-config.mjs   توليد public/firebase-config.js من متغيرات البيئة
scripts/build.mjs       التحقق من البناء
scripts/serve.mjs       خادم محلي
```

## Firebase (Auth + Firestore + Storage)

إعداد Firebase يأتي من متغيرات بيئة Vercel وقت البناء، وليس من مفاتيح مكتوبة في المستودع. إن كانت المتغيرات ناقصة يبقى الموقع يعمل بالمنشورين السياسيين المحليين، وتُظهر لوحة المديرة رسالة واضحة بأسماء المتغيرات الناقصة.

### متغيرات البيئة في Vercel
Vercel → Project → Settings → Environment Variables (ثم Redeploy):

| المتغير | قيمته من Firebase Console |
| --- | --- |
| `FIREBASE_API_KEY` | `apiKey` |
| `FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `FIREBASE_PROJECT_ID` | `projectId` |
| `FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `FIREBASE_APP_ID` | `appId` |
| `FIREBASE_OWNER_EMAIL` | بريد حساب صاحبة الموقع في Firebase Auth |

(تُقبل أيضا الأسماء المسبوقة بـ `NEXT_PUBLIC_` كبديل احتياطي.)

### الخطوات في Firebase Console
1. **Authentication → Sign-in method → Email/Password** ثم أنشئ حساب صاحبة الموقع وحدها.
2. أنشئ **Firestore Database** و**Storage**.
3. انشر القواعد من المستودع:
   ```bash
   npx firebase-tools deploy --only firestore:rules,firestore:indexes,storage --project PROJECT_ID
   ```
   أو الصق محتوى `firestore.rules` و`storage.rules` يدويا في لوحة Firebase.
4. من Authentication انسخ **UID** حساب صاحبة الموقع، وأنشئ في Firestore الوثيقة `admins/UID` وفيها الحقل `email`. قواعد الأمان تمنع أي كتابة على `admins` من الموقع، وهي السلطة الوحيدة للصلاحيات (لا يوجد `isAdmin` في المتصفح).
5. الحماية: القراءة العامة للمنشورات المنشورة والتعليقات الموافق عليها وعدادات التفاعل فقط؛ الكتابة والحذف والإدارة لحساب المديرة الموثق؛ الزائر يرسل تعليقا `pending` أو تبليغا أو تفاعلا فقط؛ صور ووسائط المديرة تحت `site/**` في Storage.

## ما يبقى فارغا إلى أن توفره صاحبة الموقع

- Environment Variables: مفاتيح Firebase السبعة أعلاه، وأكواد إعلانات Monetag و Adsterra و PropellerAds و HilltopAds.
- `public/legal.html`: الاسم الكامل، العنوان، البريد الرسمي، رقم التصريح لدى CNDP.
- الكورسات: أرقام الثمن والشروط ورابط الدعم الخارجي (حالياً «ضع رابط الدعم الخارجي هنا»).
- سلسلة «ليلة النبلاء، بوابة 2027»: ملفات الفيديو الخمسة لم تُرفق بعد.
- الصورة الشخصية العمودية في البنر الجانبي: مكان فارغ.
- صور 28 وزيرا ووزيرة لم تصل بعد: كل واحد منهم له مربع فارغ بعلامة واضحة في بطاقته، ولا تُخترع له صورة.
- ترجمة المحتوى الآلية: الواجهة مترجمة ar/fr/en؛ اللغات الأخرى تحتاج مزود ترجمة آلية.

## ملاحظات

- الصور مضغوطة وتُحمّل عند الاقتراب من مجال الرؤية فقط (IntersectionObserver). وزن الصفحة الأولى (HTML + CSS + JS فوري) نحو 154 كيلوبايت، وكل ما يُحمّل بالتأخير نحو 66 كيلوبايت.
- المنشوران السياسيان الأول والثاني مضبوطان في `data.js` بهذا الترتيب (pin 1 ثم 2) فوق المنشورات الأخرى، ومعهما الصورة الجماعية والرموز المرسومة SVG. المنشورات التجريبية القديمة مستبعدة من العرض، ويمكن للمديرة حذف أي نسخة مكررة أو تجريبية من تبويب الأرشيف.
- لا يرفع الزائر أي ملف أو منشور؛ النشر والرفع لصاحبة الموقع من لوحة المديرة. التعليقات لا تظهر قبل الموافقة.
- الإعلانات موسومة بكلمة «إعلان» ولا تُحمَّل قبل الموافقة، وتتوقف كلها مع البيع عند بلوغ سقف 500 درهم في الشهر إلى بداية الشهر المقبل.
