/* بيانات الموقع: التصنيفات، المنشوران السياسيان، الحكومة، الكورسات، الخلفيات، اللغات، الإعلانات */
window.AZ = window.AZ || {};

AZ.SITE = {
  nameAr: "عاشق زينب - النبيلة والبروفسورة",
  nameLat: "Achik Zineb - Noble & Professor",
  origin: "https://achikzineb.vercel.app",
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

/* قائمة الحكومة كما أُعطيت حرفيا: المنصب، السيمبول، الاسم، الصورة (أو null إذا لم ترفق صورة) */
AZ.MEMBERS = [
  { pos: "وزير الداخلية المكلف بالأمن والحماية الوطنية", sym: ["dove", "qe-1"], name: "مهدي اليازيدي", photo: "/images/people/p-mahdi.jpg" },
  { pos: "وزيرة الشؤون الخارجية والعلاقات العالمية والشراكات والآفاق نحو المستقبل", sym: ["qe-2"], name: "إسحاق مدادر", photo: "/images/people/p-ishaq.jpg" },
  { pos: "وزير الشؤون والعلاقات الإسلامية", sym: ["lantern-1"], name: "معكوف عبد النبي الأمين العام", photo: "/images/people/p-maakouf.jpg" },
  { pos: "الأمينة العامة للحكومة والسياسة الداخلية", sym: ["qe-3"], name: "صبرية مختار", photo: "/images/people/p-sabria.jpg" },
  { pos: "وزير القانون والعدل والقضاء", sym: ["rainbow-1"], name: "محيي فاتح النابلسي", photo: "/images/people/p-mohyi.jpg" },
  { pos: "وزيرة الاقتصاد والمالية وإدارة الشؤون المالية الكبرى عبر الخارج", sym: ["rainbow-2"], name: "نزهة عويني", photo: "/images/people/p-nouzha.jpg" },
  { pos: "الوزير المنتدب لدى وزارة المالية المكلف بالعلاقات والشؤون المالية الداخلية وتدبير الميزانية الوطنية", sym: ["qe-4"], name: "هبة جنات", photo: "/images/people/p-hiba.jpg" },
  { pos: "وزير التنمية الفلاحية والطاقة والمعادن والصيد البحري والثروات الوطنية", sym: ["qe-5"], name: "بشرى نافع", photo: "/images/people/p-bouchra.jpg" },
  { pos: "الوزيرة المنتدبة لدى وزارة التنمية الفلاحية والطاقة والمعادن والصيد البحري والثروات الوطنية المكلفة بتنمية الوسط الحضري والقروي", sym: ["rainbow-3"], name: "الحسن أحرضون", photo: "/images/people/p-hassan.jpg" },
  { pos: "وزير الصناعة الداخلية والخارجية والتنمية الصناعية", sym: ["rainbow-4"], name: "ليلى غزال", photo: "/images/people/p-laila-ghazal.jpg" },
  { pos: "الوزير المنتدب لدى وزير الصناعة الداخلية والخارجية والتنمية الصناعية المكلف بالاستثمارات الصناعية الكبرى والصناعات الحديثة", sym: ["qe"], name: "هنية بلقيس", photo: "/images/people/p-hania.jpg" },
  { pos: "وزير التجارة الداخلية والخارجية والخدمات", sym: ["rainbow-5"], name: "كوثر سفير", photo: "/images/people/p-kawthar.jpg" },
  { pos: "الوزير المنتدب لدى وزير التجارة الداخلية والخارجية والخدمات المكلف بالعلاقات التجارية الكبرى وتنمية الوسط التجاري والرأسمال التجاري", sym: ["lantern-2"], name: "صبعان أحمد", photo: "/images/people/p-sabaan.jpg" },
  { pos: "وزيرة الماء والكهرباء والطاقة والمعادن", sym: ["lantern-3"], name: "هدى الأزمي", photo: "/images/people/p-houda.jpg" },
  { pos: "الوزير المنتدب لدى وزيرة الماء والكهرباء والطاقة والمعادن المكلف بالطاقات المتجددة والثروات البيئية", sym: ["turntable-1"], name: "نوفل حجارو", photo: "/images/people/p-nawfal.jpg" },
  { pos: "وزير التجهيز والنقل والطرقات", sym: ["rainbow-6"], name: "ليلى بوضرار", photo: "/images/people/p-laila-bou.jpg" },
  { pos: "الوزيرة المنتدبة لدى وزير التجهيز والنقل والطرقات المكلفة بالتخطيطات الحديثة والبنية التحتية", sym: ["rainbow-7"], name: "مهدي أخشيشن", photo: "/images/people/p-mahdi-akh.jpg" },
  { pos: "وزير السياحة", sym: ["qe-7"], name: "يعقوب مجادل", photo: "/images/people/p-yaakoub.jpg" },
  { pos: "وزيرة الصناعة التقليدية والثروات المادية والفكرية", sym: ["turntable-2"], name: "مصطفى رونو", photo: "/images/people/p-mustafa-rono.jpg" },
  { pos: "وزير التنمية الاقتصادية والاجتماعية وصندوق المعاشة والتكفل", sym: ["turntable-3"], name: "زينب آسر", photo: "/images/people/p-zineb-asser.jpg" },
  { pos: "وزير الشغل", sym: ["qe-8"], name: "شوقي محج الأمين العام", photo: "/images/people/p-shawqi.jpg" },
  { pos: "وزيرة الإدماج المهني والسوسيو اقتصادي وإدارة الكفاءات والتوظيف والإدارة", sym: ["rainbow-8"], name: "بهاء عزي", photo: "/images/people/p-bahaa.jpg" },
  { pos: "وزيرة التربية والتعليم والبحث الجامعي", sym: ["rainbow-9"], name: "نسيم منصور", photo: "/images/people/p-nassim.jpg" },
  { pos: "وزير التعليم العالي والتنمية الفكرية والثقافية والبحث الأكاديمي", sym: ["rainbow-10"], name: "حسناء زيدوح", photo: "/images/people/p-hasnaa.jpg" },
  { pos: "وزير الرياضة والدبلوماسية الرياضية والإدماج والتكافل المكلف بالتنمية الرياضية", sym: ["lantern-4"], name: "شرشبيل محمد", photo: "/images/people/p-cherchbil.jpg" },
  { pos: "وزير الطاقة والبحث العلمي", sym: ["lantern-5"], name: "نوارة اليهداوي", photo: "/images/people/p-nawara.jpg" },
  { pos: "وزيرة الثقافة والشباب", sym: ["turntable-4"], name: "نبيل أدمامو", photo: "/images/people/p-nabil.jpg" },
  { pos: "وزيرة الإعلام والابتكار الرقمي والتواصل", sym: ["turntable-5"], name: "حياة أجندة", photo: "/images/people/p-hayat.jpg" },
  { pos: "وزيرة المرأة والتضامن والأسرة والتكافل الاجتماعي", sym: ["lantern-6"], name: "المحجوب عماد", photo: "/images/people/p-mahjoub.jpg" },
  { pos: "الوزير المنتدب لدى وزيرة المرأة والأسرة والتضامن والتكافل الاجتماعي المكلف بالتخطيط الأسري والديمغرافي", sym: ["qe-9"], name: "ياسمين بغداد", photo: "/images/people/p-yasmin.jpg" },
  { pos: "وزيرة الإسكان والتعمير والتخطيط الجهوي والمحلي واللوجستيك المكلفة بسياسة المدينة والعالم القروي", sym: ["rainbow-11"], name: "حاتم معناد", photo: "/images/people/p-hatem.jpg" },
  { pos: "الوزير المكلف بإعداد التراب الوطني وتأهيل الاستثمارات ودمج المقاولات", sym: ["rainbow-12"], name: "بسمة توفيق", photo: "/images/people/p-basma.jpg" },
  { pos: "وزير الصحة والحماية الاجتماعية", sym: ["lantern-7"], name: "البقالي هدى", photo: "/images/people/p-houda-bekkali.jpg" },
  { pos: "وزير التنمية المستدامة والانتقال الرقمي والاقتصادي والابتكار", sym: ["rainbow-13"], name: "ناصر الموساوي", photo: "/images/people/p-nasser.jpg" },
  { pos: "وزيرة الميزانية والرأسمال المحلي والعلاقات نحو الخارج", sym: ["qe-10"], name: "المختار ثوبة", photo: "/images/people/p-mokhtar.jpg" },
  { pos: "الوزير الناطق الرسمي باسم الحكومة المكلف بالحكامة العامة", sym: ["rainbow-14"], name: "بهار عز الدين", photo: "/images/people/p-bahar.jpg" },
  { pos: "الوزير .المكلف بالعلاقات مع البرلمان والسياسات العامة", sym: ["qe-11"], name: "مهند الجندي", photo: "/images/people/p-mohannad.jpg" },
  { pos: "وزير السياحة وتهيئة المدار الحضري والجيو استراتيجي", sym: ["lantern-8"], name: "فؤاد أمين متوكل", photo: "/images/people/p-fouad.jpg" },
  { pos: "وزيرة المغاربة المقيمين بالخارج وشؤون الاستثمار بالخارج", sym: ["lantern-9"], name: "هند مرذوخ", photo: "/images/people/p-hind.jpg" },
  { pos: "وزير إدارة الدفاع الوطني والحماية الاجتماعية والهياكل الأمنية", sym: ["lantern-10"], name: "صابرين نعمة ولي الدين", photo: "/images/people/p-sabrine.jpg" },
  { pos: "وزيرة الرقمنة والخدمات العمومية", sym: ["rainbow-15"], name: "زيتون أحمد", photo: "/images/people/p-zaitoun.jpg" },
  { pos: "الوزير المندوب المكلف بالموارد البشرية والتنمية الثقافية", sym: ["turntable-6"], name: "عفوي عبد الناصر الأمين العام", photo: "/images/people/p-afoui.jpg" },
  { pos: "وزيرة البيئة والمياه والغابات", sym: ["lantern-11"], name: "ليالي جميلة", photo: "/images/people/p-layali.jpg" },
  { pos: "الوزير المنتدب المكلف بتقييم السياسات العمومية", sym: ["combo-7"], name: "جميل بركة الدين", photo: "/images/people/p-jamil.jpg" },
  { pos: "رئيس الحكومة", sym: ["rainbow-16"], name: "حيدر أبو الفتوح الأمين العام", photo: "/images/people/p-haidar.jpg" },
  { pos: "الوزير المفوض السامي القانوني التابع لرئاسة الحكومة", sym: ["combo-8"], name: "سليم بوشتاوي", photo: "/images/people/p-salim.jpg" }
];

AZ.PARTY_LEGEND =
  "الحزب التشاركي للتغير والتطوير والانفتاح ورمزه سيمبول قوس قزح خاص بالموقع، " +
  "والحزب الذي رمزه أدوات الاستفهام والتعجب ورمزه سيمبول علامة الاستفهام والتعجب خاص بالموقع، " +
  "والحزب الذي رمزه الفانوس السحري ورمزه سيمبول فانوس باللون الأزرق السماوي مثل الفانوس السحري خاص بالموقع، " +
  "والحزب الذي رمزه قارئ الأسطوانات ورمزه سيمبول آلة التورنو ديسك الموسيقية باللون الأحمر والأسود خاص بالموقع.";

AZ.POSTS_SEED = [
  {
    id: "pol-1",
    cat: "siyasa",
    kind: "text",
    ts: Date.UTC(2026, 11, 28, 9, 0),
    header: AZ.POLICY_HEADER,
    title: "",
    body:
      "نحن جد سعداء بالانتصار المحقق الذي حققه حزبنا السابق وللمرة الثانية على التوالي: الحزب التشاركي للتغير والتطور والانفتاح، " +
      "والذي رمزه [[sym:rainbow-0]]، والذي كنا نحن على رأس ولايته وتأسيسه عام 2021 قبل أن نقرر مغادرته بعد انتهاء ولايتنا الحكومية لعام 2021، " +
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
    ts: Date.UTC(2026, 11, 28, 12, 30),
    header: AZ.POLICY_HEADER,
    title: "أسماء الوزراء والوزيرات المكونين للحكومة الحديثة 2027/2031",
    body: AZ.PARTY_LEGEND
  },
  {
    id: "noble-2027",
    cat: "musalsalat",
    kind: "series",
    ts: Date.UTC(2026, 11, 29, 20, 0),
    title: "ليلة النبلاء، بوابة 2027",
    body: "سلسلة فيديوهات الموقع: خمسة فيديوهات دون صوت، مدة كل واحد منها دقيقة واحدة بالضبط."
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
      title: "إطلالة على سماء 2027",
      desc:
        "الكاميرا من الخلف: تنزل الشابة من الدرج وتضع كلتا إصبعيها بلمسات خفيفة على الماسكات الموجودة على الدرج، ثم تتوجه صوب النافذة تطل سنة 2027 مع ألعاب نارية ملونة في السماء."
    },
    {
      n: 2,
      ord: "الثاني",
      id: "noble-2",
      title: "شكلاطة القصر",
      desc:
        "نفس المشهد: بدل الإطلالة من النافذة تتوجه صوب علبة شكلاطة وتتناول قطع الشكلاطة الفاخرة."
    },
    {
      n: 3,
      ord: "الثالث",
      id: "noble-3",
      title: "هدايا على الطاولة وشمعة الأمل",
      desc:
        "نفس المشهد والكاميرا عرضية: تنزل وتأخذ هدايا مغلفة بالذهبي وتضعها فوق الطاولة وتنظر شمعة متوهجة ثم تركض بسرعة نحو الأريكة وتجلس."
    },
    {
      n: 5,
      ord: "الخامس",
      id: "noble-5",
      title: "آلاف الهدايا ومفتاح السيارة",
      desc:
        "جالسة على أريكة تفتح آلاف الهدايا على مفاجآت العام 2027: هواتف ذكية متطورة وروبوت ذكي وعلبة عطر راقي وعلبة شكلاطة ودمية وجهاز لعب وقطع نقود وساعة يد باهظة ومجوهرات ثمينة، ثم مفتاح سيارة، وشعاع ساحر يرتفع نحو السماء، ثم المشهد نحو الخارج: سيارة فاخرة مدرعة باللون الأزرق مع حصان أبيض وعجلات تعمل بالميكانيك."
    },
    {
      n: 6,
      ord: "السادس",
      id: "noble-6",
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

AZ.LANGS = [
  { id: "ar", name: "العربية", dir: "rtl", ui: true },
  { id: "fr", name: "Français", dir: "ltr", ui: true },
  { id: "en", name: "English", dir: "ltr", ui: true },
  { id: "es", name: "Español", dir: "ltr", ui: false },
  { id: "de", name: "Deutsch", dir: "ltr", ui: false },
  { id: "tr", name: "Türkçe", dir: "ltr", ui: false },
  { id: "pt", name: "Português", dir: "ltr", ui: false },
  { id: "ru", name: "Русский", dir: "ltr", ui: false },
  { id: "id", name: "Bahasa Indonesia", dir: "ltr", ui: false },
  { id: "fa", name: "فارسی", dir: "rtl", ui: false },
  { id: "ur", name: "اردو", dir: "rtl", ui: false },
  { id: "zh", name: "中文", dir: "ltr", ui: false },
  { id: "hi", name: "हिन्दी", dir: "ltr", ui: false }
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
