/* بيانات الموقع: التصنيفات، المنشوران السياسيان، الحكومة، الكورسات، الخلفيات، اللغات، الإعلانات */
window.AZ = window.AZ || {};

AZ.SITE = {
  nameAr: "عاشق زينب - النبيلة والبروفسورة",
  nameLat: "Achik Zineb - Noble & Professor",
  origin: "https://achikzineb.vercel.app",
  /* الصورة الشخصية العمودية الطويلة (تظهر إن وُجد ملف بهذا الاسم، ويمكن لصاحبة الموقع تغييرها من الواجهة) */
  portrait: "/images/portrait.jpg",
  /* صورة المرأة بالتاج في البنر العلوي (الطيف الجديد) */
  heroWoman: "/images/hero-woman.jpg",
  ownerCountry: "المغرب",
  seriesCutoff: "2027-01-14T23:59:00+01:00"
};

AZ.POLICY_HEADER =
  "سياسة: ركن الخبر الحر المستقل من داخل الموقع لرواد الموقع. هذا مقال شخصي، وليس خبرا رسميا مؤكدا عبر قنوات الإعلام.";

AZ.CATS = [
  { id: "nafs", name: "نفسية", hint: "توعية وآراء شخصية فقط، لا تشخيص ولا علاج ولا وعد بالشفاء، ولا تعوض الطبيب أو المعالج." },
  { id: "thiqa", name: "ثقة بالنفس", hint: "تمارين وعادات يومية لبناء الثقة." },
  { id: "mihan", name: "مهن", hint: "مسارات العمل والمهارات المهنية." },
  { id: "taghdiya", name: "تغذية", hint: "معلومات عامة عن الغذاء، ولا تعوض استشارة طبيب أو أخصائي." },
  { id: "lughat", name: "لغات", hint: "طرق تعلم اللغات." },
  { id: "thaqafa", name: "ثقافة", hint: "قراءات وآراء ثقافية." },
  { id: "din", name: "دين", hint: "مواد دينية عامة." },
  { id: "siyasa", name: "سياسة", hint: "ركن الخبر الحر المستقل: مقالات شخصية." },
  { id: "musalsalat", name: "مسلسلات", hint: "فيديوهات ومسلسلات الموقع." },
  { id: "suwar", name: "صور", hint: "صور الموقع (بعض الصور غير تعاقدية وبعض الصور معدلة)." }
];

/* قائمة الحكومة كما أُعطيت حرفيا: المنصب، السيمبول، الاسم، الصورة (أو null إذا لم ترفق صورة).
   الرموز: qe = علامة الاستفهام والتعجب، rainbow = قوس قزح، lantern = الفانوس السحري الأزرق، turntable = قارئ الأسطوانات. */
AZ.MEMBERS = [
  { pos: "وزير الداخلية المكلف بالأمن والحماية الوطنية", sym: ["qe"], name: "مهدي اليازيدي", photo: "/images/people/p-mahdi.jpg" },
  { pos: "وزير الشؤون الخارجية والعلاقات العالمية والشراكات والآفاق نحو المستقبل", sym: ["qe"], name: "إسحاق مدادر", photo: "/images/people/p-ishaq.jpg" },
  { pos: "وزير الشؤون والعلاقات الإسلامية", sym: ["lantern-1"], name: "معكوف عبد النبي", photo: "/images/people/p-maakouf.jpg" },
  { pos: "الأمينة العامة للحكومة والسياسة الداخلية", sym: ["qe"], name: "صبرية مختار", photo: "/images/people/p-sabria.jpg" },
  { pos: "وزير القانون والعدل والقضاء", sym: ["rainbow-0"], name: "محيي فاتح النابلسي", photo: "/images/people/p-mohyi.jpg" },
  { pos: "وزيرة الاقتصاد والمالية وإدارة الشؤون المالية الكبرى عبر الخارج", sym: ["rainbow-0"], name: "نزهة عويني", photo: "/images/people/p-nouzha.jpg" },
  { pos: "الوزيرة المنتدبة لدى وزارة المالية المكلف بالعلاقات والشؤون المالية الداخلية وتدبير الميزانية الوطنية", sym: ["qe"], name: "هبة جنات", photo: "/images/people/p-hiba.jpg" },
  { pos: "وزيرة التنمية الفلاحية والطاقة والمعادن والصيد البحري والثروات الوطنية", sym: ["qe"], name: "بشرى نافع", photo: "/images/people/p-bouchra.jpg" },
  { pos: "الوزير المنتدب لدى وزارة التنمية الفلاحية والطاقة والمعادن والصيد البحري والثروات الوطنية المكلفة بتنمية الوسط الحضري والقروي", sym: ["rainbow-0"], name: "الحسن أحرضون", photo: "/images/people/p-hassan.jpg" },
  { pos: "وزيرة الصناعة الداخلية والخارجية والتنمية الصناعية", sym: ["rainbow-0"], name: "ليلى غزال", photo: "/images/people/p-laila-ghazal.jpg" },
  { pos: "الوزيرة المنتدبة لدى وزير الصناعة الداخلية والخارجية والتنمية الصناعية المكلف بالاستثمارات الصناعية الكبرى والصناعات الحديثة", sym: ["qe"], name: "هنية بلقيس", photo: "/images/people/p-hania.jpg" },
  { pos: "وزيرة التجارة الداخلية والخارجية والخدمات", sym: ["rainbow-0"], name: "كوثر سفير", photo: "/images/people/p-kawthar.jpg" },
  { pos: "الوزير المنتدب لدى وزير التجارة الداخلية والخارجية والخدمات المكلف بالعلاقات التجارية الكبرى وتنمية الوسط التجاري والرأسمال التجاري", sym: ["lantern-1"], name: "صبعان أحمد", photo: "/images/people/p-sabaan.jpg" },
  { pos: "وزيرة الماء والكهرباء والطاقة والمعادن", sym: ["lantern-1"], name: "هدى الأزمي", photo: "/images/people/p-houda.jpg" },
  { pos: "الوزير المنتدب لدى وزيرة الماء والكهرباء والطاقة والمعادن المكلف بالطاقات المتجددة والثروات البيئية", sym: ["turntable-1"], name: "نوفل حجارو", photo: "/images/people/p-nawfal.jpg" },
  { pos: "وزيرة التجهيز والنقل والطرقات", sym: ["rainbow-0"], name: "ليلى بوضرار", photo: "/images/people/p-laila-bou.jpg" },
  { pos: "الوزير المنتدب لدى وزارة التجهيز والنقل والطرقات المكلفة بالتخطيطات الحديثة والبنية التحتية", sym: ["rainbow-0"], name: "مهدي أخشيشن", photo: null },
  { pos: "وزير السياحة", sym: ["qe"], name: "يعقوب مجادل", photo: null },
  { pos: "وزير الصناعة التقليدية والثروات المادية والفكرية", sym: ["turntable-1"], name: "مصطفى رونو", photo: null },
  { pos: "وزيرة التنمية الاقتصادية والاجتماعية وصندوق المعاشة والتكفل", sym: ["turntable-1"], name: "زينب آسر", photo: null },
  { pos: "وزير الشغل", sym: ["qe"], name: "شوقي محج", photo: "/images/people/p-shawqi.jpg" },
  { pos: "وزير الإدماج المهني والسوسيو اقتصادي وإدارة الكفاءات والتوظيف والإدارة", sym: ["rainbow-0"], name: "بهاء عزي", photo: null },
  { pos: "وزير التربية والتعليم والبحث الجامعي", sym: ["rainbow-0"], name: "نسيم منصور", photo: null },
  { pos: "وزيرة التعليم العالي والتنمية الفكرية والثقافية والبحث الأكاديمي", sym: ["rainbow-0"], name: "حسناء زيدوح", photo: null },
  { pos: "وزير الرياضة والدبلوماسية الرياضية والإدماج والتكافل المكلف بالتنمية الرياضية", sym: ["lantern-1"], name: "شرشبيل محمد", photo: null },
  { pos: "وزيرة الطاقة والبحث العلمي", sym: ["lantern-1"], name: "نوارة اليهداوي", photo: null },
  { pos: "وزير الثقافة والشباب", sym: ["turntable-1"], name: "نبيل أدمامو", photo: null },
  { pos: "وزيرة الإعلام والابتكار الرقمي والتواصل", sym: ["turntable-1"], name: "حياة أجندة", photo: null },
  { pos: "وزير المرأة والتضامن والأسرة والتكافل الاجتماعي", sym: ["lantern-1"], name: "المحجوب عماد", photo: null },
  { pos: "الوزيرة المنتدبة لدى وزارة المرأة والأسرة والتضامن والتكافل الاجتماعي المكلف بالتخطيط الأسري والديمغرافي", sym: ["qe"], name: "ياسمين بغداد", photo: null },
  { pos: "وزير الإسكان والتعمير والتخطيط الجهوي والمحلي واللوجستيك المكلف بسياسة المدينة والعالم القروي", sym: ["rainbow-0"], name: "حاتم معناد", photo: null },
  { pos: "الوزيرة المكلفة بإعداد التراب الوطني وتأهيل الاستثمارات ودمج المقاولات", sym: ["rainbow-0"], name: "بسمة توفيق", photo: null },
  { pos: "وزير الصحة والحماية الاجتماعية", sym: ["lantern-1"], name: "البقالي هدى", photo: null },
  { pos: "وزير التنمية المستدامة والانتقال الرقمي والاقتصادي والابتكار", sym: ["rainbow-0"], name: "ناصر الموساوي", photo: null },
  { pos: "وزير الميزانية والرأسمال المحلي والعلاقات نحو الخارج", sym: ["qe"], name: "المختار ثوبة", photo: null },
  { pos: "الوزير الناطق الرسمي باسم الحكومة المكلف بالحكامة العامة", sym: ["rainbow-0"], name: "بهار عز الدين", photo: null },
  { pos: "الوزير المكلف بالعلاقات مع البرلمان والسياسات العامة", sym: ["qe"], name: "مهند الجندي", photo: null },
  { pos: "وزير السياحة وتهيئة المدار الحضري والجيو استراتيجي", sym: ["lantern-1"], name: "فؤاد أمين متوكل", photo: null },
  { pos: "وزيرة المغاربة المقيمين بالخارج وشؤون الاستثمار بالخارج", sym: ["lantern-1"], name: "هند مرذوخ", photo: null },
  { pos: "وزيرة إدارة الدفاع الوطني والحماية الاجتماعية والهياكل الأمنية", sym: ["lantern-1"], name: "صابرين نعمة ولي الدين", photo: null },
  { pos: "وزير الرقمنة والخدمات العمومية", sym: ["rainbow-0"], name: "زيتون أحمد", photo: null },
  { pos: "الوزير المندوب المكلف بالموارد البشرية والتنمية الثقافية", sym: ["turntable-1"], name: "عفوي عبد الناصر الأمين العام", photo: null },
  { pos: "وزيرة البيئة والمياه والغابات", sym: ["lantern-1"], name: "ليالي جميلة", photo: null },
  { pos: "الوزير المنتدب المكلف بتقييم السياسات العمومية", sym: ["lantern-1", "turntable-1"], name: "جميل بركة الدين", photo: null },
  { pos: "رئيس الحكومة", sym: ["rainbow-0"], name: "حيدر أبو الفتوح", photo: "/images/people/p-haidar.jpg" },
  { pos: "الوزير المفوض السامي القانوني التابع لرئاسة الحكومة", sym: ["lantern-1", "turntable-1"], name: "سليم بوشتاوي", photo: null }
];

AZ.PARTY_LEGEND =
  "الحزب التشاركي للتغير والتطوير والانفتاح ورمزه [[sym:rainbow-0]]، " +
  "والحزب الذي رمزه أدوات الاستفهام والتعجب ورمزه [[sym:qe]]، " +
  "والحزب الذي رمزه الفانوس السحري ورمزه [[sym:lantern-1]]، " +
  "والحزب الذي رمزه قارئ الأسطوانات ورمزه [[sym:turntable-1]].";

/* المنشوران السياسيان الأول والثاني فقط: مضبوطان بترتيب pin 1 ثم 2، وبلا أي منشور تجريبي أو مكرر. */
AZ.POSTS_SEED = [
  {
    id: "pol-1",
    cat: "siyasa",
    kind: "text",
    pin: 1,
    ts: Date.UTC(2026, 11, 31, 9, 0),
    header: AZ.POLICY_HEADER,
    title: "",
    body:
      "نحن جد سعداء بالانتصار المحقق الذي حققه حزبنا السابق وللمرة الثانية على التوالي: الحزب التشاركي للتغير والتطور والانفتاح، " +
      "والذي رمزه قوس المطر [[sym:rainbow-0]]، والذي كنا نحن على رأس ولايته وتأسيسه عام 2021 قبل أن نقرر مغادرته بعد انتهاء ولايتنا الحكومية لعام 2021، " +
      "والذي استحق به رئاسة حكومتنا الحالية، نتمنى له المزيد من النصر والنجاح والتوفيق [[sym:success]].",
    image: {
      src: "/images/government-group.jpg",
      alt: "الصورة الجماعية للحكومة المكونة",
      caption: "صورة غير تعاقدية، بعض الصور معدلة"
    }
  },
  {
    id: "pol-2",
    cat: "siyasa",
    kind: "gov",
    pin: 2,
    ts: Date.UTC(2026, 11, 31, 9, 5),
    header: AZ.POLICY_HEADER,
    title: "أسماء الوزراء والوزيرات المكونين للحكومة الحديثة 2027/2031"
  }
];

/* سلسلة ليلة النبلاء، بوابة 2027 — الترقيم كما ورد: 1، 2، 3، 5، 6 (لا يوجد فيديو رابع) */
AZ.SERIES = {
  title: "ليلة النبلاء، بوابة 2027",
  cutoff: "2027-01-14T23:59:00+01:00",
  look:
    "ديكور قصر فاخر بالأحمر القرمزي الغامق والذهبي مع مزيج من الأزرق السلطاني، شابة بفستان ملكي أحمر قرمزي غامق، " +
    "شعر بني مجموع نحو الخلف بكرة، وتاج من الألماس. نفس الشابة ونفس القصر في كل الفيديوهات، دون صوت، ومدة كل فيديو دقيقة واحدة بالضبط.",
  items: [
    {
      n: 1,
      ord: "الأول",
      id: "noble-1",
      /* رابط الفيديو: اتركه فارغا إلى أن يصل الملف (مثلا "/videos/noble-1.mp4") */
      video: "",
      title: "إطلالة على سماء 2027",
      desc:
        "الكاميرا من الخلف: تنزل الشابة من الدرج وتضع كلتا إصبعيها بلمسات خفيفة على الماسكات الموجودة على الدرج، ثم تتوجه صوب النافذة تطل سنة 2027 مع ألعاب نارية ملونة في السماء."
    },
    {
      n: 2,
      ord: "الثاني",
      id: "noble-2",
      video: "",
      title: "شكلاطة القصر",
      desc:
        "نفس المشهد: بدل الإطلالة من النافذة تتوجه صوب علبة شكلاطة وتتناول قطع الشكلاطة الفاخرة."
    },
    {
      n: 3,
      ord: "الثالث",
      id: "noble-3",
      video: "",
      title: "هدايا على الطاولة وشمعة الأمل",
      desc:
        "نفس المشهد والكاميرا عرضية: تنزل وتأخذ هدايا مغلفة بالذهبي وتضعها فوق الطاولة وتنظر شمعة متوهجة ثم تركض بسرعة نحو الأريكة وتجلس."
    },
    {
      n: 5,
      ord: "الخامس",
      id: "noble-5",
      video: "",
      title: "آلاف الهدايا ومفتاح السيارة",
      desc:
        "جالسة على أريكة تفتح آلاف الهدايا على مفاجآت العام 2027: هواتف ذكية متطورة وروبوت ذكي وعلبة عطر راقي وعلبة شكلاطة ودمية وجهاز لعب وقطع نقود وساعة يد باهظة ومجوهرات ثمينة، ثم مفتاح سيارة، وشعاع ساحر يرتفع نحو السماء، ثم المشهد نحو الخارج: سيارة فاخرة مدرعة باللون الأزرق مع حصان أبيض وعجلات تعمل بالميكانيك."
    },
    {
      n: 6,
      ord: "السادس",
      id: "noble-6",
      video: "",
      title: "دفتر اليوميات وباب الأمل والطموح",
      desc:
        "جالسة على أريكة تمسك دفتر يوميات تقرؤه صفحة بصفحة، ثم تحمل قلما وتدون يومية جديدة يخرج منها شعاع ساحر مع جنيات يفتحون باب الأمل والطموح على 1 يناير، وتبتسم الشابة."
    }
  ]
};

AZ.COURSES = [
  {
    id: "c-nafs",
    cat: "nafs",
    title: "المنهج الأساسي في التوعية النفسية",
    desc: "توعية وآراء شخصية فقط: تلقين المنهج الأساسي والدعوة إلى إتمام الكورس. لا تشخيص ولا علاج ولا وعد بالشفاء، ولا تعوض الطبيب أو المعالج.",
    lessons: 8,
    price: "",
    link: ""
  },
  {
    id: "c-thiqa",
    cat: "thiqa",
    title: "بناء الثقة بالنفس",
    desc: "تمارين يومية قصيرة لبناء الثقة بالنفس وتقدير الذات.",
    lessons: 6,
    price: "",
    link: ""
  },
  {
    id: "c-mihan",
    cat: "mihan",
    title: "المهارات المهنية الأساسية",
    desc: "مسارات العمل والمهارات المهنية المطلوبة في سوق الشغل.",
    lessons: 7,
    price: "",
    link: ""
  },
  {
    id: "c-lughat",
    cat: "lughat",
    title: "تعلم اللغات خطوة بخطوة",
    desc: "طرق عملية لحفظ المفردات وتقوية المحادثة.",
    lessons: 5,
    price: "",
    link: ""
  },
  {
    id: "c-taghdiya",
    cat: "taghdiya",
    title: "أساسيات التغذية اليومية",
    desc: "معلومات عامة عن الغذاء الصحي. لا تعوض استشارة طبيب أو أخصائي تغذية.",
    lessons: 5,
    price: "",
    link: ""
  }
];

AZ.THEMES = [
  { id: "sultani", name: "أزرق سلطاني", nameLat: "Sultani Blue" },
  { id: "zomorrod", name: "أخضر زمردي", nameLat: "Emerald" },
  { id: "malaki", name: "قرمزي ملكي", nameLat: "Royal Crimson" },
  { id: "dhahabi", name: "ذهبي داكن", nameLat: "Dark Gold" },
  { id: "layli", name: "ليلي داكن", nameLat: "Night" }
];

AZ.BGS = [
  { id: "political", name: "سياسية", types: ["أشرطة العلم", "نجمة وميدان", "قبة برلمانية", "خطاب مسائي"] },
  { id: "psych", name: "نفسية", types: ["موجات هادئة", "تنفس", "ليل ساكن", "نور داخلي"] },
  { id: "food", name: "تغذية", types: ["فواكه", "خضار", "مائدة", "عسل"] },
  { id: "cinema", name: "أفلام ومسلسلات", types: ["شريط سينمائي", "كواليس", "ستارة", "بروجيكتور"] },
  { id: "places", name: "أماكن مختلفة", types: ["صحراء", "جبال", "بحر", "مدينة", "غابة"] },
  { id: "religion", name: "دينية", types: ["زخرفة إسلامية", "قبة", "نجوم الليل", "محراب"] },
  { id: "culture", name: "ثقافية", types: ["زليج", "خط عربي", "رف كتب", "فسيفساء"] },
  { id: "growth", name: "تنمية وتطوير", types: ["سلالم", "شروق", "طريق", "بذرة"] },
  { id: "career", name: "مهنية", types: ["شبكة", "مكتب", "مخطط", "أعمدة"] },
  { id: "science", name: "علوم", types: ["مجرة", "ذرة", "مختبر", "شبكة عصبية"] },
  { id: "phone", name: "من هاتفك", types: ["صورة من هاتفك"] }
];

/* لغات العالم المتاحة في زر تغيير اللغة. ar/fr/en لها نصوص واجهة محلية، والباقي يُترجم آليا. */
AZ.LANGS = [
  { id: "ar", name: "العربية", dir: "rtl", ui: true },
  { id: "fr", name: "Français", dir: "ltr", ui: true },
  { id: "en", name: "English", dir: "ltr", ui: true },
  { id: "es", name: "Español", dir: "ltr", auto: true },
  { id: "de", name: "Deutsch", dir: "ltr", auto: true },
  { id: "tr", name: "Türkçe", dir: "ltr", auto: true },
  { id: "pt", name: "Português", dir: "ltr", auto: true },
  { id: "ru", name: "Русский", dir: "ltr", auto: true },
  { id: "id", name: "Bahasa Indonesia", dir: "ltr", auto: true },
  { id: "fa", name: "فارسی", dir: "rtl", auto: true },
  { id: "ur", name: "اردو", dir: "rtl", auto: true },
  { id: "zh-CN", name: "中文 (简体)", dir: "ltr", auto: true },
  { id: "hi", name: "हिन्दी", dir: "ltr", auto: true },
  { id: "bn", name: "বাংলা", dir: "ltr", auto: true },
  { id: "he", name: "עברית", dir: "rtl", auto: true },
  { id: "it", name: "Italiano", dir: "ltr", auto: true },
  { id: "nl", name: "Nederlands", dir: "ltr", auto: true },
  { id: "pl", name: "Polski", dir: "ltr", auto: true },
  { id: "uk", name: "Українська", dir: "ltr", auto: true },
  { id: "ro", name: "Română", dir: "ltr", auto: true },
  { id: "sv", name: "Svenska", dir: "ltr", auto: true },
  { id: "no", name: "Norsk", dir: "ltr", auto: true },
  { id: "da", name: "Dansk", dir: "ltr", auto: true },
  { id: "fi", name: "Suomi", dir: "ltr", auto: true },
  { id: "cs", name: "Čeština", dir: "ltr", auto: true },
  { id: "hu", name: "Magyar", dir: "ltr", auto: true },
  { id: "el", name: "Ελληνικά", dir: "ltr", auto: true },
  { id: "th", name: "ไทย", dir: "ltr", auto: true },
  { id: "vi", name: "Tiếng Việt", dir: "ltr", auto: true },
  { id: "ko", name: "한국어", dir: "ltr", auto: true },
  { id: "ja", name: "日本語", dir: "ltr", auto: true },
  { id: "ms", name: "Bahasa Melayu", dir: "ltr", auto: true },
  { id: "sw", name: "Kiswahili", dir: "ltr", auto: true },
  { id: "ha", name: "Hausa", dir: "ltr", auto: true },
  { id: "am", name: "አማርኛ", dir: "ltr", auto: true },
  { id: "az", name: "Azərbaycan", dir: "ltr", auto: true },
  { id: "sr", name: "Српски", dir: "ltr", auto: true },
  { id: "bg", name: "Български", dir: "ltr", auto: true },
  { id: "hr", name: "Hrvatski", dir: "ltr", auto: true },
  { id: "sk", name: "Slovenčina", dir: "ltr", auto: true }
];

/* شبكات الإعلان: الأسماء والألوان الأصلية، مع أماكن الأكواد */
AZ.NETS = [
  { id: "monetag", name: "Monetag", color: "#1f6feb", color2: "#0b3fa8", fg: "#ffffff" },
  { id: "adsterra", name: "Adsterra", color: "#f26a2e", color2: "#c9481a", fg: "#ffffff" },
  { id: "propellerads", name: "PropellerAds", color: "#12a594", color2: "#0a6f66", fg: "#ffffff" },
  { id: "hilltopads", name: "HilltopAds", color: "#6d3ff0", color2: "#4020a8", fg: "#ffffff" }
];

AZ.AD_SLOTS = [
  { id: "ad-top", net: "monetag", size: "728x90", where: "أعلى الصفحة الرئيسية", placeholder: "ضع كود Monetag هنا" },
  { id: "ad-middle", net: "monetag", size: "300x250", where: "وسط التغذية", placeholder: "ضع كود Monetag هنا" },
  { id: "ad-bottom", net: "adsterra", size: "728x90", where: "أسفل الصفحة", placeholder: "ضع كود Adsterra هنا" },
  { id: "ad-side", net: "adsterra", size: "300x250 / 300x600", where: "المربع الفارغ أسفل مربع المئة موقع", placeholder: "ضع كود Adsterra هنا" },
  { id: "ad-popup", net: "propellerads", size: "Pop-under", where: "دون إزعاج ودون مخالفة لشروط الشبكة", placeholder: "ضع كود PropellerAds هنا" },
  { id: "ad-before-video", net: "hilltopads", size: "Video", where: "قبل فيديوهات ليلة النبلاء", placeholder: "ضع كود HilltopAds هنا" }
];

AZ.LIMITS = {
  capMonth: 500,
  capYear: 48000,
  capGeneralMonth: 4000,
  warn: 450,
  defaultRate: 10.0,
  thresholdNote: "تذكير قابل للتعديل: Monetag و Adsterra و PropellerAds: حد السحب الأدنى غالبا 5 دولارات (تحقق من لوحة كل شبكة). HilltopAds غالبا 50 دولارا. هذه أرقام للتذكير وليست وعدا."
};

AZ.PRIVACY = {
  retentionComments: "تحتفظ التعليقات المنشورة حتى تحذفها صاحبة الموقع أو يطلب صاحبها الحذف.",
  retentionLikes: "تحتفظ الإعجابات والنجوم والمشاركات كعدّادات مجهولة دون أسماء.",
  retentionVisits: "تحتفظ إحصاءات الزيارة المجهولة 90 يوما.",
  retentionReports: "تحتفظ التبليغات 180 يوما."
};
