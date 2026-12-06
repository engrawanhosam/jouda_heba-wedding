// ملف الإعدادات المركزي — كل ما يخص الدعوة يُعدَّل من هنا فقط
export const invitation = {
  groom: { name: "جودة", title: "المحامي", initial: "J" },
  bride: { name: "هبة", title: "المهندسة", initial: "H" },

  opening: {
    line: "على ضوء الفرح، تبدأ حكاية جديدة...",
    label: "دعوة زفاف",
    closingLine: "وننتظر أن تكونوا جزءاً من أجمل فصولها.",
    button: "شاركونا لحظتنا",
    tagline: "A BEAUTIFUL BEGINNING, A GOLDEN MEMORY",
  },

  basmala: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  verse:
    "﴿وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنْفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ﴾",
  verseSource: "سورة الروم — الآية 21",

  // الترتيب إلزامي: والد العريس أولاً ثم والد العروس
  families: {
    groomFather: { label: "والد العريس", name: "أيمن عبد الرؤوف الشيخ" },
    brideFather: { label: "والد العروس", name: "خليل نصر الصالحي" },
  },
  inviteText: "يتشرف والدا العروسين بدعوتكم لحضور زفاف",

  memory: {
    image: "/images/memory-photo.jpg",
    alt: "صورة تذكارية للعروسين",
    caption: "من أجمل اللحظات تُولد الذكريات التي تبقى قريبة من القلب...",
    label: "A BEAUTIFUL MEMORY",
  },

  event: {
    // 19 ديسمبر 2026 — الساعة 5 مساءً بتوقيت غزة (الشتاء = +02:00). لتغيير الموعد عدّلوا هذا السطر فقط.
    weddingDateTime: "2026-12-19T17:00:00+02:00" as string | null,
    timeText: "الساعة الخامسة مساءً",
    timezone: "Asia/Gaza",
    phrase: "في القلب فرحة، وفي الأيام موعد، وبينهما شوقٌ لأن تكتمل اللحظة بوجودكم.",
    pendingText: "نترقب اليوم الذي يجمعنا بكم.",
    doneMessage: "جاء يوم فرحتنا... أهلاً بكم في أجمل لحظاتنا.",
  },

  venue: {
    name: "صالة عبد العال",
    // وصف الموقع المعتمد (لم يُؤكَّد بعد) — مثال: "شمال دوار أبو صرار"
    locationText: "شمال دوار أبو صرار" as string | null,
    // رابط Google Maps الدقيق إن توفر
    mapsUrl: null as string | null,
    image: "/images/venue-abdul-aal.jpg",
    imageAlt: "صالة عبد العال",
    heading: "هنا نلتقي، وهنا تبدأ أجمل ذكرياتنا.",
  },

  calendar: {
    title: "حفل زفاف المحامي جودة والمهندسة هبة",
    description: "نتشرف بحضوركم ومشاركتنا فرحتنا.",
  },

  // معلومات اختيارية: تظهر فقط إذا وُضع نص. مثال: "المواصلات مؤمّنة ذهاباً وإياباً."
  guestNotes: {
    transportationNotice: null as string | null,
    childrenNotice: null as string | null,
  },

  wishes: {
    title: "اتركوا لنا كلمةً تُزهر في ذاكرتنا",
    intro: "بعض الكلمات لا تنتهي بانتهاء اللحظة، بل تبقى ذكرى نعود إليها بابتسامة... اكتبوا لنا أجمل أمنياتكم.",
    nameLabel: "اسمك",
    namePlaceholder: "اكتب اسمك هنا",
    messageLabel: "كلمتك للعروسين",
    messagePlaceholder: "اكتب أجمل كلماتك لجودة وهبة...",
    button: "أرسلوا أمنياتكم ♡",
    success: "وصلتنا كلماتكم الجميلة، شكراً لأنكم أضفتم لفرحتنا لمسة من محبتكم.",
    wallTitle: "كلماتكم الجميلة",
    // false = تُراجع الرسائل قبل ظهورها للجميع (الافتراضي). true = تظهر فوراً (يجب ضبط قاعدة البيانات على نفس الوضع، انظر README)
    autoApprove: false,
    cooldownSeconds: 30,
  },

  music: { src: "/audio/wedding-song.mp3" },

  closing: {
    line: "قد تنتهي تفاصيل هذه الليلة... لكن أجمل ذكرياتها ستبقى في قلوبنا.",
    thanks: "شكراً لأنكم جزء من فرحتنا.",
    button: "عيشوا الحكاية من جديد",
  },

  // التمرير التلقائي: السرعة بالبكسل في الثانية، والتوقفات بالميلي ثانية ("stop" = يتوقف نهائياً حتى يضغط الضيف متابعة)
  autoScroll: {
    enabled: true,
    desktopSpeed: 35,
    mobileSpeed: 27,
    startDelayMs: 2200,
    pauses: { verse: 5000, hosts: 3500, invite: 4500, couple: 5000, memory: 4000, date: 4000, venue: 4500, details: 3500, wishes: "stop", closing: 3000 } as Record<string, number | "stop">,
  },

  meta: {
    title: "دعوة زفاف المحامي جودة والمهندسة هبة",
    description: "على ضوء الفرح، تبدأ حكاية جديدة... ندعوكم لمشاركة فرحة زفاف المحامي جودة والمهندسة هبة.",
  },
};
export type Invitation = typeof invitation;
