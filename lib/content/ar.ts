/** الرسالة الأساسية — تظهر بقوة في story.resolution وecosystem */
export const coreMessage =
  "صولديوم منظومة نمو متكاملة داخل تيليجرام، وليست مجرد لوحة SMM أو وسيط خدمات." as const;

export const site = {
  name: "صولديوم",
  nameEn: "Soldium",
  tagline: "شريكك لنمو حساباتك — منظومة متكاملة داخل تيليجرام",
  cta: "افتح بوت صولديوم",
  ctaShort: "افتح البوت",
} as const;

/** توضيح أن الأمثلة المعروضة ليست حد الكتalog */
export const catalogBreadth = {
  short: "أمثلة من الكتalog — والمزيد داخل البوت",
  platforms: "هذه أبرز المنصات — الكتalog داخل البوت أوسع ويُحدَّث باستمرار",
  services:
    "أمثلة لخدمات شائعة — تصفّح الكتalog الكامل من «الخدمات والأسعار»",
} as const;

/** Conversion — friction reduction & action path */
export const conversion = {
  /** CTA الأساسي الوحيد — يظهر بقوة في Final CTA (Hero مجمد في هذه المرحلة) */
  primaryCta: site.cta,
  ease: "بدون تثبيت · تيليجرام فقط · ابدأ في أقل من دقيقة",
  firstStep:
    "الخطوة الأولى بسيطة: ادخل المنظومة وتصفّح الخدمات والأسعار — الشحن يأتي حين تكون جاهزاً.",
  sticky: {
    label: "افتح البوت",
    ease: "متاح الآن · بدون تثبيت",
  },
} as const;

/** Narrative chapter navigation — follows the visitor journey */
export const nav = {
  inside: "من الداخل",
  story: "المشكلة",
  ecosystem: "كيف يعمل",
  difference: "لماذا صولديوم",
  journey: "ابدأ الآن",
  trust: "الأسئلة",
} as const;

/** Q1 — What is Soldium? (Discovery) */
export const hero = {
  headlineEn: "Soldium",
  headlineAr: "صولديوم",
  subtitle: "شريكك لنمو حساباتك على منصات التواصل",
  description:
    "أسعار جملة حقيقية، تنفيذ آلي على مدار الساعة، وكل شيء بين يديك داخل تيليجرام: طلب، رصيد، متابعة، أرباح إحالة، وسحب.",
  ctaPrimary: "🚀 افتح البوت على تيليجرام",
  ctaSecondary: "اكتشف كيف يعمل",
} as const;

/** Q2 + Q3 — Why is it hard? What problem does Soldium solve? (Understanding) */
export const story = {
  id: "story",
  phase: "understanding",
  chapter: "01",
  title: "المشكلة ليست في رغبتك بالنمو",
  subtitle:
    "تبني حضورك على منصات التواصل — لكن السوق التقليدي يجعل الشراء مكلفاً ومبهمّاً. قارن ما تعيشه اليوم بما يغيّره صولديوم.",
  comparison: {
    columns: {
      traditional: "السوق التقليدي",
      soldium: "صولديوم",
    },
    rows: [
      {
        traditional: "أسعار أعلى بسبب سلسلة الوسطاء.",
        soldium: "أسعار الجملة والمصدر مباشرة.",
      },
      {
        traditional: "لا رؤية بعد الدفع — لا تعرف ماذا يحدث لطلبك.",
        soldium: "حالة الطلب والتتبع واضحة.",
      },
      {
        traditional: "أدوات متعددة ومسارات عمل منفصلة.",
        soldium: "منظومة واحدة متصلة.",
      },
      {
        traditional: "مرتبط بأشخاص وردود وساعات عمل.",
        soldium: "تنفيذ آلي على مدار الساعة.",
      },
    ],
  },
  momentum: {
    bridge:
      "إذا كان هذا يصف تجربتك اليوم — القسم التالي يشرح كيف تحلّه صولديوم من الداخل.",
    next: { href: "#ecosystem", label: "اكتشف المنظومة" },
  },
} as const;

/** Q4 + Q5 — How does Soldium work internally? (system flow, not competitive positioning) */
export const ecosystem = {
  id: "ecosystem",
  phase: "confidence",
  chapter: "02",
  leadIn: "كيف يعمل صولديوم من الداخل؟",
  title: "منظومة نمو متصلة",
  subtitle: "سبع قدرات مترابطة — من الشحن إلى الإحالة في مسار واحد.",
  thesis:
    "رصيد → دفع → طلب → تنفيذ → متابعة → إحالة — كل خطوة تغذّي التالية داخل واجهة حية واحدة.",
  map: {
    hubLabel: "نواة النظام",
    selectHint: "اضغط على أي قدرة لرؤية كيف تتصل بالمنظومة",
    flowLabel: "مسار التدفق",
    integratesWith: "يتكامل مع",
  },
  capabilities: [
    {
      id: "telegram",
      title: "واجهة تيليجرام الحية",
      role: "مركز التجربة",
      description:
        "Living UI — رصيدك، طلباتك، إحالتك، وكل المسارات في محادثة واحدة. البيانات محفوظة حتى لو حذفت المحادثة.",
      connects: ["payments", "wholesale", "tracking", "referral"],
    },
    {
      id: "wholesale",
      title: "أسعار الجملة",
      role: "أساس التكلفة",
      description:
        "كتalog الخدمات يُغذّى مباشرة من أنظمة مزوّدين احترافية — أوسع مما يُعرض هنا. السعر الذي تراه يُحسب قبل التأكيد ويُخصم من رصيدك عند الطلب.",
      connects: ["telegram", "geo", "execution"],
    },
    {
      id: "geo",
      title: "استهداف جغرافي",
      role: "دقة الجمهور",
      description:
        "مغرب، جزائر، السعودية، أمريكا، أوروبا — حسب الخدمة. تختار الدولة أو المنطقة عند الطلب ليتوافق التنفيذ مع جمهورك.",
      connects: ["wholesale", "execution"],
    },
    {
      id: "execution",
      title: "تنفيذ آلي 24/7",
      role: "محرك التنفيذ",
      description:
        "بعد التأكيد يُرسَل الطلب آلياً إلى المزوّد — مسار تنفيذ مستمر على مدار الساعة دون خطوة يدوية في الوسط.",
      connects: ["wholesale", "geo", "tracking"],
    },
    {
      id: "tracking",
      title: "متابعة الطلبات",
      role: "الشفافية",
      description:
        "حالة بالعربية، بحث برقم الطلب أو الرابط، رقم مرجع، والعدد عند البدء. فشل تقني؟ يُعاد المبلغ لرصيدك.",
      connects: ["execution", "telegram"],
    },
    {
      id: "payments",
      title: "مدفوعات مرنة",
      role: "تغذية الرصيد",
      description:
        "بنوك مغربية، CashPlus، Wafacash، بطاقات تعبئة، USDT، PayPal. شحن وسحب من نفس المنظومة.",
      connects: ["telegram", "wholesale", "referral"],
    },
    {
      id: "referral",
      title: "أرباح الإحالة",
      role: "حلقة النمو",
      description:
        "من 10% إلى 25% عمولة. شارك رابطك، تابع مدعويك، انقل أرباحك للرصيد أو اسحبها — حد أدنى 20 درهم.",
      connects: ["telegram", "payments"],
    },
  ],
  flowSequence: [
    "payments",
    "telegram",
    "wholesale",
    "geo",
    "execution",
    "tracking",
    "referral",
  ] as const,
  platforms: [
    { name: "إنستغرام", services: "متابعين، مشاهدات مستهدفة، لايكات، تفاعل" },
    { name: "فيسبوك", services: "متابعين، أعضاء، لايكات، مشاهدات، بث مباشر" },
    { name: "تيك توك", services: "متابعين، مشاهدات ولايكات مع استهداف دول" },
    { name: "تيليجرام", services: "أعضاء قنوات، مشاهدات، مشاركات، تفاعلات" },
    { name: "X", services: "متابعين، لايكات، مشاهدات، بث، منشن، سبيس" },
    { name: "يوتيوب", services: "ساعات مشاهدة، مشتركين، تفاعل، بث مباشر" },
  ],
  bridge: "المنظومة متكاملة — الخطوة التالية: لماذا تختارها على البدائل التقليدية؟",
  momentum: {
    bridge: "فهمت كيف تعمل المنظومة — لماذا تختار صولديوم على السوق التقليدي؟",
    next: { href: "#difference", label: "لماذا صولديوم؟" },
  },
  platformsHeading: "أبرز المنصات في الكتalog",
  visualLabel: "خريطة المنظومة — قدرات متصلة",
} as const;

/** Q6 — Why choose Soldium over traditional alternatives? (comparison, not internal mechanics) */
export const difference = {
  id: "difference",
  phase: "excitement",
  chapter: "03",
  leadIn:
    "السؤال ليس «هل الخدمة موجودة؟» — بل هل تريد وسيطاً مجزّأً أم منظومة واحدة بشفافية؟",
  title: "لماذا المنظومة وليس الوسيط؟",
  subtitle: "وسطاء، تشتت، انتظار، وغموض — مقابل مسار واحد واضح.",
  paths: {
    broker: "مسار الوسيط",
    ecosystem: "مسار المنظومة",
  },
  contrasts: [
    {
      id: "chain",
      ordinary: "وسيط بعد وسيط — كل طبقة ترفع السعر بلا قيمة مضافة لك",
      soldium: "مسار واحد داخل تيليجرام — بلا سلسلة وسطاء بينك وبين التنفيذ",
    },
    {
      id: "hours",
      ordinary: "طلبك يعلق على موظف يرد «لاحقاً» أو في ساعات العمل فقط",
      soldium: "لا تعيش على وعود «سنرد» — مسار واضح من التأكيد حتى النتيجة",
    },
    {
      id: "visibility",
      ordinary: "بعد الدفع: سكوت، ردود مبهمة، ولا تعرف ماذا حدث لطلبك",
      soldium: "شفافية في الحالة والمرجع — تعرف أين وقف طلبك دون مطاردة",
    },
    {
      id: "tools",
      ordinary: "أدوات متفرقة: شحن هنا، طلب هناك، متابعة في مكان ثالث",
      soldium: "تجربة متماسكة — رصيد، خدمات، طلبات، وإحالة في منظومة واحدة",
    },
  ],
  guide: {
    title: "شفافية قبل الشراء — مقابل قواعد مكتومة",
    body: "في السوق التقليدي تكتشف القيود بعد الخسارة. في صولديوم القواعد واضحة مسبقاً — من يلتزم يحصل على أفضل نتيجة.",
  },
  bridge: "فهمت الفرق — ماذا تفعل عملياً؟",
  momentum: {
    bridge: "الفرق واضح — لمحة سريعة ثم البدء.",
    next: { href: "#why-choose", label: "لمحة سريعة" },
  },
} as const;

/** Q7 — What happens after I start? (Excitement → Action) */
export const journey = {
  id: "journey",
  phase: "excitement",
  chapter: "04",
  leadIn: "أربع خطوات — بدون تثبيت.",
  title: "ابدأ في أربع خطوات",
  subtitle: "من الدخول إلى متابعة الطلب.",
  stages: [
    {
      title: "ادخل المنظومة",
      body: "على تيليجرام — رصيدك وبياناتك محفوظان إن عدت لاحقاً.",
    },
    {
      title: "أضف رصيد",
      body: "«إضافة رصيد»: بنك مغربي، CashPlus، Wafacash، بطاقة تعبئة، USDT، أو PayPal.",
    },
    {
      title: "اختر الخدمة",
      body: "من «الخدمات والأسعار» → تأكيد. الطلب يُرسَل للتنفيذ آلياً.",
    },
    {
      title: "تابع الطلب",
      body: "من «حسابي وطلباتي» — حالة بالعربية ورقم مرجع.",
    },
  ],
  bridge: "تعرف كيف تبدأ — لكن ماذا عن أموالك وطلباتك؟",
  momentum: {
    bridge: "المسار بسيط — الأسئلة قبل أن تشحن.",
    next: { href: "#trust", label: "أسئلة قبل البدء" },
    offerCta: true,
    ctaHint: "أو افتح البوت الآن — تصفّح دون التزام حتى تشحن.",
  },
  inlineCta: "الخطوة الأولى: ادخل المنظومة على تيليجرام",
  visualLabel: "مسار البداية — من الرصيد إلى الطلب",
} as const;

/** Questions before you start — trust assurances + practical onboarding (single Q&A section) */
export const trust = {
  id: "trust",
  phase: "confidence",
  chapter: "05",
  leadIn: "قبل أن تبدأ، لديك أسئلة — وهذا طبيعي.",
  title: "أسئلة قبل أن تبدأ",
  subtitle:
    "إجابات على أكثر الأسئلة شيوعاً قبل استخدام صولديوم.",
  thesis:
    "ثقة في الطلبات والدفع، ووضوح في الاستخدام — كل إجابة مبنية على مسارات فعلية داخل المنظومة.",
  groups: [
    {
      id: "trust-orders",
      title: "الثقة والطلبات",
      assuranceIds: ["execution", "refunds", "transparency", "tracking"],
    },
    {
      id: "payments-balance",
      title: "الدفع والرصيد",
      assuranceIds: [
        "payments",
        "withdrawal",
        "referral",
        "persistence",
        "min-recharge",
        "recharge-time",
      ],
    },
    {
      id: "usage-support",
      title: "الاستخدام والدعم",
      assuranceIds: ["install", "mobile", "support", "support-contact"],
    },
  ],
  labels: {
    concern: "اختر سؤالاً",
    safeguard: "ما يفعله النظام",
    fact: "حقيقة من النظام",
    botPath: "أين تجده",
    selectHint: "اختر أي نقطة — وسترى كيف يردّ النظام عليها",
    reinforcedBy: "مدعوم أيضاً بـ",
  },
  assurances: [
    {
      id: "execution",
      concern: "هل طلبي سيُنفَّذ فعلاً؟",
      safeguard:
        "عند التأكيد، يُرسَل الطلب آلياً إلى أنظمة مزوّدين احترافية — دون انتظار موظف.",
      fact: "تنفيذ آلي 24/7 — مع تحديثات عند تغيّر حالة الطلب.",
      botPath: "الخدمات والأسعار → اختيار الخدمة → تأكيد الطلب",
      connects: ["tracking", "transparency"],
    },
    {
      id: "payments",
      concern: "هل الدفع آمن؟ وهل رصيدي محفوظ؟",
      safeguard:
        "تشحن عبر قنوات واضحة — بنوك مغربية، CashPlus، Wafacash، بطاقات تعبئة، USDT، PayPal. الرصيد يُسجَّل في حسابك داخل النظام.",
      fact: "CIH، التجاري وفا، البريد بنك، القرض الفلاحي، البنك الشعبي — CashPlus، Wafacash — Orange، Inwi، IAM — Binance Pay، TRC20، BEP20، PayPal.",
      botPath: "إضافة رصيد → اختيار طريقة الدفع",
      connects: ["persistence", "referral", "withdrawal"],
    },
    {
      id: "withdrawal",
      concern: "هل يمكنني سحب المبلغ بعد دفعه؟",
      safeguard:
        "الرصيد الذي تشحنه يبقى في حسابك — تستخدمه للطلبات متى شئت، ولا يضيع. أرباح الإحالة يمكن سحبها مباشرة أو تحويلها إلى رصيدك الرئيسي، عبر نفس وسائل الدفع التي شحنْت بها.",
      fact: "حد أدنى للسحب 20 درهم — بنوك مغربية، CashPlus، Wafacash، USDT، PayPal.",
      botPath: "إربح المال → سحب الأرباح (أو تحويل للرصيد الرئيسي)",
      connects: ["payments", "referral", "persistence"],
    },
    {
      id: "refunds",
      concern: "ماذا لو فشل الطلب تقنياً؟",
      safeguard:
        "عند فشل تقني، يُعاد المبلغ إلى رصيدك داخل المنظومة وفق آلية الاسترداد المعتمدة. لا تدفع على فراغ.",
      fact: "استرداد تلقائي للرصيد — ليس وعداً شفهياً، بل آلية مدمجة.",
      botPath: "يظهر في رصيدك — دون خطوات إضافية منك",
      connects: ["tracking", "execution"],
    },
    {
      id: "transparency",
      concern: "هل هناك قواعد مخفية؟",
      safeguard:
        "قسم «اقرأ قبل الشراء» يوضح القواعد بصدق قبل الطلب: الحساب العام حيث يلزم، لا طلبين متداخلين، لا إلغاء بعد الإرسال.",
      fact: "شفافية قبل الشراء — من يقرأ ويلتزم يحصل على أفضل نتيجة.",
      botPath: "اقرأ قبل الشراء — قبل تأكيد أي طلب",
      connects: ["execution", "support"],
    },
    {
      id: "tracking",
      concern: "كيف أتابع طلبي؟",
      safeguard:
        "من «حسابي وطلباتي»: آخر طلباتك أو كل طلباتك، بحث برقم الطلب أو بالرابط، حالة بالعربية، ورقم مرجع للتنفيذ.",
      fact: "يظهر العدد عند البدء عندما يوفّره النظام — لتتابع التقدّم بعينك.",
      botPath: "حسابي وطلباتي → بحث أو قائمة الطلبات",
      connects: ["execution", "support", "refunds"],
    },
    {
      id: "referral",
      concern: "هل أرباح الإحالة حقيقية؟ وكيف أسحبها؟",
      safeguard:
        "أرباح واضحة: من 10% للناشر إلى 25% للشريك. تتابع مدعويك وأرباحك المعلّقة، تنقلها لرصيدك أو تسحبها.",
      fact: "حد أدنى للسحب 20 درهم — بنفس وسائل الدفع: بنوك، كاش، كريبتو.",
      botPath: "إربح المال → رابط الإحالة → متابعة الأرباح → سحب",
      connects: ["payments", "persistence", "withdrawal"],
    },
    {
      id: "persistence",
      concern: "ماذا لو حذفت المحادثة؟",
      safeguard:
        "رصيدك وبياناتك محفوظان في النظام — حتى لو حذفت المحادثة أو أعدت تثبيت تيليجرام، طالما تستخدم نفس حسابك.",
      fact: "Living UI — الواجهة تُحدَّث، لكن بياناتك لا تضيع.",
      botPath: "ادخل المنظومة من نفس حساب تيليجرام — يستأنف من حيث توقفت",
      connects: ["payments", "referral", "withdrawal"],
    },
    {
      id: "support",
      concern: "ماذا لو احتجت مساعدة؟",
      safeguard:
        "كل طلب له رقم مرجع للتنفيذ — يمكنك متابعته مع الدعم بمعلومات واضحة، لا «انتظر وسنرد» بدون سياق.",
      fact: "الشفافية في الطلب = دعم أسرع — لأن المشكلة محددة برقم ومرجع.",
      botPath: "حسابي وطلباتي → رقم الطلب + رقم مرجع التنفيذ",
      connects: ["tracking", "transparency"],
    },
    {
      id: "min-recharge",
      concern: "ما الحد الأدنى لشحن الرصيد؟",
      safeguard:
        "يظهر الحد الأدنى لكل طريقة دفع داخل «إضافة رصيد» — اختر الوسيلة المناسبة وسترى المبلغ المطلوب قبل التأكيد.",
      fact: "لا مفاجآت بعد الدفع — المبلغ واضح قبل أن تلتزم.",
      botPath: "إضافة رصيد → اختيار طريقة الدفع",
      connects: ["payments", "recharge-time"],
    },
    {
      id: "recharge-time",
      concern: "كم يستغرق وصول الرصيد بعد الشحن؟",
      safeguard:
        "بطاقات التعبئة والكريبتو غالباً خلال دقائق بعد التأكيد. التحويل البنكي وCashPlus وWafacash يعتمد على تأكيد العملية.",
      fact: "يُسجَّل الرصيد في حسابك فور اعتماد الدفع — دون خطوات إضافية منك.",
      botPath: "إضافة رصيد → متابعة حالة الشحن في نفس المسار",
      connects: ["payments", "min-recharge"],
    },
    {
      id: "install",
      concern: "هل أحتاج تثبيت تطبيق؟",
      safeguard:
        "لا — صولديوم يعمل داخل تيليجرام فقط. افتح البوت من هاتفك أو حاسوبك وابدأ دون تنزيل برنامج إضافي.",
      fact: "بدون تثبيت · تيليجرام فقط · ابدأ في أقل من دقيقة.",
      botPath: "رابط البوت على تيليجرام — ادخل المنظومة مباشرة",
      connects: ["mobile"],
    },
    {
      id: "mobile",
      concern: "هل يمكنني استخدام صولديوم من هاتفي فقط؟",
      safeguard:
        "نعم — كل المسارات (شحن، طلب، متابعة، إحالة) متاحة من تطبيق تيليجرام على الهاتف.",
      fact: "لا تحتاج حاسوباً — نفس المنظومة الكاملة من الجيب.",
      botPath: "نفس البوت على تيليجرام — من الهاتف أو الحاسوب",
      connects: ["install", "persistence"],
    },
    {
      id: "support-contact",
      concern: "كيف أتواصل مع الدعم؟",
      safeguard:
        "من البوت: «مساعدة ودعم». جهّز رقم طلبك ورقم مرجع التنفيذ من «حسابي وطلباتي».",
      fact: "معلومات واضحة = رد أسرع — أقل تكرار وانتظار.",
      botPath: "مساعدة ودعم ← مع رقم الطلب ومرجع التنفيذ",
      connects: ["support", "tracking"],
    },
  ],
  foundation: {
    title: "لماذا هذا ليس مجرد وعد",
    body: "كل ما قرأته يصف مسارات حقيقية داخل المنظومة — بقواعد واضحة قبل كل عملية.",
    pillars: [
      "منظومة حقيقية — واجهة تيليجرام حية",
      "مسارات واضحة: رصيد، خدمات، طلبات، إحالة",
      "أموال محمية — رصيد مسجّل، استرداد عند الفشل التقني",
      "شفافية كاملة — حالة الطلب، مرجع، وقواعد قبل الشراء",
    ],
  },
  bridge: "إجاباتك واضحة — الخطوة الأخيرة بين يديك.",
  momentum: {
    bridge: "جاهز؟ حان وقت التجربة.",
    next: { href: "#launch", label: "ابدأ الآن" },
  },
  presence: {
    eyebrow: "حضور رسمي",
    title: "صولديوم علامة ظاهرة — ليست صفحة مجهولة",
    body: "تحقق من القنوات الرسمية قبل البدء: البوت هو مدخل المنظومة، وإنستغرام وفيسبوك وواتساب للتواصل والتحقق من نشاط العلامة.",
    primaryAction: "افتح بوت تيليجرام",
    secondaryLabel: "قنوات التحقق",
  },
} as const;

/** Q8 — Final action (Action) */
export const finalCta = {
  id: "launch",
  phase: "action",
  chapter: "06",
  title: "ابدأ الآن — داخل تيليجرام",
  subtitle: "فهمت المنظومة وأجوبة أسئلتك. حان وقت التجربة.",
  steps: ["افتح البوت", "أضف رصيد", "اطلب الخدمة"] as const,
  body: "تصفّح الأسعار أولاً إن أردت — اشحن عندما تكون جاهزاً.",
  ctaLabel: site.cta,
  trust: "بدون تثبيت · ابدأ في أقل من دقيقة",
  reassurances: [
    "رصيد محفوظ في حسابك",
    "متابعة الطلبات بالعربية",
    "سحب من 20 درهم",
  ],
  presenceHint: "تريد التأكد أولاً؟ تابع القنوات الرسمية ثم ادخل البوت.",
} as const;

export const footer = {
  tagline: site.tagline,
  rights: "© صولديوم — جميع الحقوق محفوظة",
  channelsTitle: "القنوات الرسمية",
} as const;
