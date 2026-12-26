import {
  EmployeePersona,
  EmployeeRoleId,
  ExtractedProjectIntent,
  ProjectDomainCategory,
  RoomEnvironmentDecor,
  StartupCategoryId,
  TokenMetrics,
} from '../types/petros';

const SPORTS_HERO_IMG = '/src/assets/images/sports_hero_athlete_1794237485615.jpg';
const SPORTS_GEAR_IMG = '/src/assets/images/sports_gear_shoe_1794237487122.jpg';
const BEAUTY_HERO_IMG = '/src/assets/images/beauty_hero_skincare_1794237487247.jpg';
const BEAUTY_SERUM_IMG = '/src/assets/images/beauty_serum_bottle_1794237488174.jpg';

/**
 * Distinct human personas for the 4 studio specialists.
 * Each specialist has their own individual desk position and an outside lounge position
 * where they wait before walking into the room when needed.
 */
export const STUDIO_EMPLOYEES: EmployeePersona[] = [
  {
    id: 'laya',
    nameFa: 'لایا',
    roleFa: 'سرپرست ارشد استودیو و معمار ارکستراسیون (پاسخگوی مستقیم شما)',
    personalityTraitFa: 'کاریزماتیک، مسلط به تمام ماژول‌ها و هماهنگ‌کننده تاکتیکی اتاق',
    gender: 'female',
    skinHex: 0xf1c6a7,
    hairHex: 0x1f1412,
    hairStyle: 'bun',
    jacketHex: 0x091428,
    shirtHex: 0x00f0ff,
    accentHex: 0x00f0ff,
    workStyle: 'director',
    deskPosition: [0, 0, 1.45], // Front command console closest to user
    deskRotationY: 0,
    outsidePosition: [0, 0, 1.45],
  },
  {
    id: 'petros',
    nameFa: 'پتروس',
    roleFa: 'معمار ارشد زیرساخت، کدنویسی و هسته محاسباتی',
    personalityTraitFa: 'بسیار متمرکز، سرعت تایپ بالا، مسلط به معماری داده و کدهای پیچیده',
    gender: 'male',
    skinHex: 0xe5b895,
    hairHex: 0x18181b,
    hairStyle: 'textured_short',
    jacketHex: 0x111c2e,
    shirtHex: 0x38bdf8,
    accentHex: 0x38bdf8,
    workStyle: 'coder',
    deskPosition: [0, 0, -1.15], // Rear central computing station
    deskRotationY: 0,
    outsidePosition: [0, 0, -3.75],
  },
  {
    id: 'aria',
    nameFa: 'آریا',
    roleFa: 'معمار رابط کاربری، هویت بصری و تجربه فضایی',
    personalityTraitFa: 'خلاق، کمال‌گرا در نور و هارمونی، تعامل پیوسته با پنل‌های هولوگرافیک',
    gender: 'female',
    skinHex: 0xd9a17c,
    hairHex: 0x4a1818,
    hairStyle: 'bob',
    jacketHex: 0x30122e,
    shirtHex: 0xf43f5e,
    accentHex: 0xf43f5e,
    workStyle: 'designer',
    deskPosition: [-2.25, 0, -0.55], // Rear left UI/UX command station
    deskRotationY: 0.22,
    outsidePosition: [-0.28, 0, -3.65],
  },
  {
    id: 'kian',
    nameFa: 'کیان',
    roleFa: 'استراتژیست ارشد رشد، مارکتینگ و تحلیل داده‌های کلان',
    personalityTraitFa: 'تحلیلی و محاسبه‌گر، پایش پیوسته نمودارهای زنده و مدل‌های تبدیل',
    gender: 'male',
    skinHex: 0xc68e68,
    hairHex: 0x090d16,
    hairStyle: 'side_part',
    jacketHex: 0x0d241d,
    shirtHex: 0x10b981,
    accentHex: 0x10b981,
    workStyle: 'strategist',
    deskPosition: [2.25, 0, -0.55], // Rear right Strategic command station
    deskRotationY: -0.22,
    outsidePosition: [0.28, 0, -3.65],
  },
];

/**
 * Returns the 3D room decoration and workspace prop blueprint matching the user's chat topic.
 */
export function buildRoomEnvironmentDecor(
  category: ProjectDomainCategory,
  topicTitle: string
): RoomEnvironmentDecor {
  switch (category) {
    case 'sports':
      return {
        category: 'sports',
        environmentNameFa: `استودیوی تخصصی طراحی ${topicTitle} (مجهز به تجهیزات باشگاهی و بیومتریک)`,
        ambientAccentHex: 0x0ea5e9,
        secondaryAccentHex: 0x22c55e,
        wallArtStyle: 'athletic_rings',
        propsListFa: [
          'استند دمبل‌های کروم و هالتر المپیکی',
          'تردمیل هوشمند و دوچرخه ثابت مسابقه‌ای',
          'ویترین کفش دویدن کربنی و سنسورهای بیومتریک',
          'نورپردازی نئون آبی-سبز انرژی‌بخش باشگاهی',
        ],
      };
    case 'beauty':
      return {
        category: 'beauty',
        environmentNameFa: `آتلیه لوکس طراحی ${topicTitle} (مجهز به استند سرم‌های گیاهی و آینه ونتی)`,
        ambientAccentHex: 0xf59e0b,
        secondaryAccentHex: 0xfb7185,
        wallArtStyle: 'botanical_arch',
        propsListFa: [
          'پدستال‌های سنگ تراورتن با فلاکون‌های سرم طلایی و عطر',
          'آینه قدی هالیوودی با لامپ‌های گرم شامپاینی',
          'آوندهای گیاهی ارگانیک و شاخه‌های اسطوخودوس',
          'نورپردازی رزگلد و کهربایی ملایم بوتیک زیبایی',
        ],
      };
    case 'realestate':
      return {
        category: 'realestate',
        environmentNameFa: `دفتر مهندسی و ماکت‌سازی ${topicTitle}`,
        ambientAccentHex: 0xd97706,
        secondaryAccentHex: 0x38bdf8,
        wallArtStyle: 'skyline_grid',
        propsListFa: [
          'ماکت سه‌بعدی برج‌های مدرن و ویلاهای لوکس',
          'میز نور نقشه‌کشی معماری و سازه',
          'نورپردازی گرم برنزی و تیتانیومی',
        ],
      };
    case 'crypto':
      return {
        category: 'crypto',
        environmentNameFa: `اتاق فرماندهی فین‌تک و بلاکچین (${topicTitle})`,
        ambientAccentHex: 0x10b981,
        secondaryAccentHex: 0x3b82f6,
        wallArtStyle: 'quantum_nodes',
        propsListFa: [
          'توتم‌های پردازش نودهای بلاکچین و رمزنگاری',
          'تندیس سه‌بعدی توکن‌های طلایی و نمودارهای حجم بازار',
          'نورپردازی زمردی و سایبری فین‌تک',
        ],
      };
    case 'cafe':
      return {
        category: 'cafe',
        environmentNameFa: `استودیوی طراحی کافه و هنرهای آشپزی (${topicTitle})`,
        ambientAccentHex: 0xd97706,
        secondaryAccentHex: 0xfde68a,
        wallArtStyle: 'roastery_crest',
        propsListFa: [
          'ماشین اسپرسوساز حرفه‌ای مسی و آسیاب قهوه تخصصی',
          'بار چوبی روستیک با آویزهای نوری گرم کافه',
          'استند دمنوش‌ها و ظروف سرامیکی دست‌ساز',
        ],
      };
    case 'medical':
      return {
        category: 'medical',
        environmentNameFa: `لابراتوار دیجیتال سلامت و کلینیک (${topicTitle})`,
        ambientAccentHex: 0x06b6d4,
        secondaryAccentHex: 0x34d399,
        wallArtStyle: 'helix_pulse',
        propsListFa: [
          'مجسمه سه‌بعدی مارپیچ DNA و اسکنر بیومتریک',
          'پدستال تجهیزات کلینیکی و مانیتورینگ سلامت',
          'نورپردازی استریل فیروزه‌ای و سفید آزمایشگاهی',
        ],
      };
    default:
      return {
        category,
        environmentNameFa: `آتلیه اختصاصی طراحی و مهندسی ${topicTitle}`,
        ambientAccentHex: 0x38bdf8,
        secondaryAccentHex: 0x818cf8,
        wallArtStyle: 'atelier_halo',
        propsListFa: [
          'پدستال‌های نمایش پروتوتایپ سه‌بعدی محصول',
          'توتم‌های تعاملی طراحی تجربه کاربری',
          'نورپردازی سینمایی استودیوی پتروس',
        ],
      };
  }
}

/**
 * Strips any accidental code blocks, import statements, JSX tags, or technical syntax
 * so Laya's chat output remains 100% warm, conversational, and free of raw code.
 */
export function sanitizeLayaResponse(text: string): string {
  if (!text) return '';

  let cleaned = text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]+`/g, '')
    .replace(/^\s*(import|export|const|let|var|function|interface|type|return|class)\b.*$/gm, '')
    .replace(/<\/?[a-zA-Z][^>]*>/g, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  if (!cleaned) {
    return 'پروژه شما با موفقیت در استودیوی پتروس طراحی و آماده پیش‌نمایش شد.';
  }

  return cleaned;
}

/**
 * Cleans conversational Persian/English prefixes and command verbs from a user prompt
 * to isolate the exact target project topic (e.g. "یه سایت ورزشی بزن" -> "سایت ورزشی").
 */
export function extractCleanTopicPhrase(rawInput: string): string {
  const normalized = rawInput
    .replace(/[؟?!.،,;«»"']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!normalized) return 'پروژه اختصاصی';

  let phrase = normalized;

  const prefixPatterns = [
    /^(سلام|درود|خسته نباشید|وقت بخیر|لایا جان|لایا|پتروس)\s+/i,
    /^(لطفا|لطفاً|میشه|می‌شه|میتونی|می‌تونی|بی‌زحمت|بی زحمت)\s+/i,
    /^(برای من|برام|واسم|واسه‌ی من|جهت)\s+/i,
    /^(یه دونه|یک دونه|یه|یک)\s+/i,
    /^(طراحی و ساخت|طراحی|ساخت|پیاده‌سازی|پیاده سازی|ایجاد|تولید|راه‌اندازی|راه اندازی)\s+/i,
    /^(یه|یک)\s+/i,
    /^(please|can you|could you|help me|i want to|i need a|i want a|build me a|create a|make a|design a)\s+/i,
  ];

  let changed = true;
  while (changed) {
    changed = false;
    for (const pattern of prefixPatterns) {
      const next = phrase.replace(pattern, '').trim();
      if (next && next !== phrase) {
        phrase = next;
        changed = true;
      }
    }
  }

  const suffixPatterns = [
    /\s+(برام|واسم|برای من)$/i,
    /\s+(بزنید|بزن|بسازید|بساز|طراحی کن|طراحی کنید|درست کن|درست کنید|آماده کن|ایجاد کن|راه بنداز|بنویس|پیاده‌سازی کن|پیاده سازی کن)$/i,
    /\s+(میخوام|می‌خوام|میخواهم|می‌خواهم|لازم دارم|نیاز دارم|مد نظرمه|مدنظرمه)$/i,
    /\s+(لطفا|لطفاً|ممنون|مرسی)$/i,
    /\s+(please|for me|right now|now)$/i,
  ];

  changed = true;
  while (changed) {
    changed = false;
    for (const pattern of suffixPatterns) {
      const next = phrase.replace(pattern, '').trim();
      if (next && next !== phrase) {
        phrase = next;
        changed = true;
      }
    }
  }

  for (const pattern of prefixPatterns) {
    const next = phrase.replace(pattern, '').trim();
    if (next && next.length >= 2) {
      phrase = next;
    }
  }

  if (!phrase || phrase.length < 2) {
    return normalized;
  }

  const bareTopics = ['ورزشی', 'آرایشی', 'پزشکی', 'املاک', 'فروشگاهی', 'خبری', 'آموزشی', 'رستوران', 'کافه'];
  if (bareTopics.includes(phrase)) {
    return `سایت ${phrase}`;
  }

  return phrase;
}

/**
 * Classifies the topic into a rich domain category for tailored interactive preview & 3D room decor.
 */
export function detectDomainCategory(text: string): ProjectDomainCategory {
  const lower = text.toLowerCase();

  if (/(ورزش|باشگاه|فیتنس|بدنسازی|تناسب اندام|دویدن|کتونی|کفش ورزشی|sport|fitness|gym|athletic|workout)/i.test(lower)) {
    return 'sports';
  }
  if (/(آرایش|ارایش|پوست|مو|زیبایی|عطر|ادکلن|لوازم آرایشی|مراقبت پوست|سرم|رژ|beauty|cosmetic|skincare|makeup|salon)/i.test(lower)) {
    return 'beauty';
  }
  if (/(املاک|ملک|مسکن|ویلا|معماری|ساختمان|خانه|آپارتمان|real estate|property|architecture|villa)/i.test(lower)) {
    return 'realestate';
  }
  if (/(رمزارز|ارز دیجیتال|صرافی|بیت کوین|بلاکچین|مالی|سرمایه|ترید|بانک|crypto|fintech|wallet|exchange|trading)/i.test(lower)) {
    return 'crypto';
  }
  if (/(کافه|قهوه|رستوران|غذا|منو|شیرینی|cafe|coffee|restaurant|food|bistro)/i.test(lower)) {
    return 'cafe';
  }
  if (/(پزشک|درمان|کلینیک|بیمارستان|نوبت|دارو|سلامت|دندانپزشک|medical|clinic|health|doctor)/i.test(lower)) {
    return 'medical';
  }
  if (/(فروشگاه|شاپ|خرید|مارکت|محصول|shop|store|ecommerce|market)/i.test(lower)) {
    return 'ecommerce';
  }
  return 'custom';
}

/**
 * Maps any user prompt to one of the 12 official Petros Startup Categories.
 */
export function detectStartupCategory(prompt: string): StartupCategoryId {
  const lower = prompt.toLowerCase();
  if (/(پزشک|درمان|کلینیک|بیمارستان|سلامت|دارو|دندان|medical|health|clinic|doctor|hospital)/i.test(lower)) {
    return 'medical';
  }
  if (/(ربات|هوش مصنوعی|اتوماسیون|یادگیری ماشین|robot|ai|autonomous|neural)/i.test(lower)) {
    return 'robotics';
  }
  if (/(بیوتکنولوژی|ژن|آزمایشگاه|میکروسکوپ|زیست|داروسازی|biotech|biology|science|lab|dna)/i.test(lower)) {
    return 'biotech';
  }
  if (/(صنعت|کارخانه|تولید|خط تولید|مهندسی صنایع|industrial|manufacturing|factory)/i.test(lower)) {
    return 'industrial';
  }
  if (/(رسانه|سرگرمی|بازی|گیم|ویدیو|فیلم|انیمیشن|استودیو|entertainment|media|game|cinema|music)/i.test(lower)) {
    return 'entertainment';
  }
  if (/(کشاورزی|غذا|گلخانه|مزرعه|ارگانیک|کافه|رستوران|agriculture|food|farm|greenhouse|cafe)/i.test(lower)) {
    return 'agriculture';
  }
  if (/(انرژی|خورشیدی|محیط زیست|برق|تجدیدپذیر|اقلیم|energy|solar|environment|grid|clean)/i.test(lower)) {
    return 'energy';
  }
  if (/(رمزارز|بلاکچین|صرافی|مالی|فین‌تک|بانک|سرمایه|ترید|finance|blockchain|crypto|fintech|defi)/i.test(lower)) {
    return 'finance';
  }
  if (/(ساختمان|معماری|عمران|املاک|ملک|برج|سازه|ویلا|construction|engineering|architecture|real estate)/i.test(lower)) {
    return 'construction';
  }
  if (/(فروشگاه|تجارت|لجستیک|انبار|حمل و نقل|خرید|مارکت|ورزش|آرایش|commerce|logistics|ecommerce|retail|store|sports|beauty)/i.test(lower)) {
    return 'commerce';
  }
  if (/(آموزش|دانشگاه|مدرسه|یادگیری|دوره|آکادمی|education|training|learning|academy)/i.test(lower)) {
    return 'education';
  }
  return 'software';
}

/**
 * Intelligently analyzes whether the prompt is general conversation,
 * a specific single-specialist task, or a full project requiring the full team.
 * Employees do NOT enter the room unless genuinely needed!
 */
export function detectRequiredRoles(userPrompt: string): {
  isGeneralConversation: boolean;
  requiredRoleIds: EmployeeRoleId[];
  customReply?: string;
  detectedSpecialistFa?: string;
} {
  const lower = userPrompt.toLowerCase().trim();

  // If user requests to dismiss agents or leave only Laya
  if (/(مرخص|برو بیرون|برن بیرون|خلوت کن|فقط لایا|تنها باش|بقیه برن)/i.test(lower)) {
    return {
      isGeneralConversation: true,
      requiredRoleIds: ['laya'],
      customReply:
        'همکارانم به بخش خارج از اتاق منتقل شدند و سیستم‌های کاری آن‌ها در حالت آماده‌باش قرار گرفت. در حال حاضر فقط من در میز فرماندهی پاسخگوی شما هستم.',
    };
  }

  // Pure casual chat / greetings / questions about identity or room
  const isGreeting =
    /^(سلام|درود|خسته نباشید|صبح بخیر|شب بخیر|چطوری|حالت چطوره|خوبی|شما کی هستید|اینجا کجاست|چیکار میکنید|راهنمایی کن|توضیح بده|قوانین|کارتون چیه)/i.test(
      lower
    ) &&
    !/(بساز|بزن|طراحی کن|کد|سایت|برنامه|پروژه|فروشگاه|سیستم|مارکتینگ|کمپین)/i.test(
      lower
    );

  if (isGreeting) {
    return {
      isGeneralConversation: true,
      requiredRoleIds: ['laya'],
      customReply:
        'درود! من لایا هستم، ارکستراتور و مدیر این اتاق فرماندهی سایبری. طبق پروتکل استودیو، برای حفظ تمرکز و منابع پردازشی، متخصصین تیم (پتروس برای مهندسی و کدنویسی، آریا برای طراحی رابط کاربری و کیان برای مارکتینگ) تنها زمانی که دقیقاً به تخصصشان نیاز باشد از درِ اتاق وارد می‌شوند. هر پروژه یا تسک مشخصی دارید بفرمایید تا ایجنت مربوطه را به میزش فرابخوانم.',
    };
  }

  const needsCoding =
    /(کد|پایتون|ری‌اکت|جاوااسکریپت|الگوریتم|بک‌اند|بک اند|سرور|دیتابیس|پایگاه داده|ای‌پی‌آی|api|باگ|لاگین|مهندسی سیستم|فرانت|اسکریپت)/i.test(
      lower
    );
  const needsDesign =
    /(طراحی رابط|رابط کاربری|ui|ux|گرافیک|رنگ|پالت|لوگو|ظاهر|استایل|تایپوگرافی|جلوه بصری|قالب|طرح)/i.test(
      lower
    );
  const needsMarketing =
    /(مارکتینگ|بازاریابی|سئو|تبلیغات|فروش|استراتژی|کمپین|قیف فروش|تحلیل بازار|جذب مشتری|رشد)/i.test(
      lower
    );

  // If ONLY coding requested:
  if (needsCoding && !needsDesign && !needsMarketing) {
    return {
      isGeneralConversation: false,
      requiredRoleIds: ['laya', 'petros'],
      detectedSpecialistFa: 'پتروس (معمار زیرساخت و کدنویسی)',
      customReply:
        'درخواست مهندسی کدنویسی شما دریافت شد. پتروس (معمار زیرساخت و کدنویسی) از درِ اتاق وارد شد، مانیتورهای دوگانه و کنسول کاری‌اش روشن شدند و پردازش تسک را آغاز کرد.',
    };
  }

  // If ONLY design requested:
  if (needsDesign && !needsCoding && !needsMarketing) {
    return {
      isGeneralConversation: false,
      requiredRoleIds: ['laya', 'aria'],
      detectedSpecialistFa: 'آریا (طراح ارشد رابط کاربری و بصری)',
      customReply:
        'درخواست طراحی بصری شما ثبت شد. آریا (طراح ارشد UI/UX) وارد اتاق شد؛ سیستم کاری و پنل‌های هولوگرافیک وی روشن شده و طراحی تجربه کاربری را شروع کرد.',
    };
  }

  // If ONLY marketing requested:
  if (needsMarketing && !needsCoding && !needsDesign) {
    return {
      isGeneralConversation: false,
      requiredRoleIds: ['laya', 'kian'],
      detectedSpecialistFa: 'کیان (استراتژیست ارشد مارکتینگ و رشد)',
      customReply:
        'درخواست استراتژی و تحلیل بازار ثبت شد. کیان (استراتژیست رشد و داده) وارد اتاق شد و مانیتورهای پایش بازار و تلمتری او فعال گشتند.',
    };
  }

  // Full Project build (e.g. "یه سایت ورزشی بساز", "سایت املاک", "پلتفرم فروشگاهی")
  return {
    isGeneralConversation: false,
    requiredRoleIds: ['laya', 'petros', 'aria', 'kian'],
  };
}

/**
 * Builds the complete, domain-authentic ExtractedProjectIntent for any user prompt.
 */
export function extractProjectIntent(userPrompt: string): ExtractedProjectIntent {
  const roleDecision = detectRequiredRoles(userPrompt);
  const topicTitle = extractCleanTopicPhrase(userPrompt);
  const category = detectDomainCategory(`${userPrompt} ${topicTitle}`);
  const previewButtonLabel = `✨ مشاهده زنده ${topicTitle}`;
  const roomDecor = buildRoomEnvironmentDecor(category, topicTitle);

  if (roleDecision.isGeneralConversation) {
    return {
      rawPrompt: userPrompt,
      topicTitle,
      category: 'custom',
      previewButtonLabel: '✨ مشاهده دمو سامانه',
      layaFriendlyReply: sanitizeLayaResponse(
        roleDecision.customReply ||
          'من لایا هستم و در میز فرماندهی آماده دریافت درخواست شما می‌باشم.'
      ),
      brandName: 'PETROS COMMAND',
      tagline: 'اتاق فرماندهی سایبری پتروس',
      heroTitle: 'مدیریت و ارکستراسیون هوشمند پتروس',
      heroSubtitle:
        'سیستم یکپارچه پاسخگویی و هدایت ایجنت‌های تخصصی کدنویسی، طراحی و مارکتینگ.',
      primaryCta: 'ثبت پروژه جدید',
      secondaryCta: 'بررسی راهنما',
      heroImage: SPORTS_HERO_IMG,
      secondaryImage: SPORTS_GEAR_IMG,
      accentHex: '#00f0ff',
      roomDecor,
      stats: [
        { label: 'وضعیت اتاق', value: 'آماده‌باش فعال' },
        { label: 'ایجنت‌های در دسترس', value: '۳ متخصص' },
        { label: 'تأخیر پاسخگویی', value: '۱۱ میلی‌ثانیه' },
      ],
      products: [],
      programs: [],
      isGeneralConversation: true,
      requiredRoleIds: ['laya'],
    };
  }

  if (roleDecision.customReply) {
    const isSingleSpecialist = roleDecision.requiredRoleIds.length === 2;
    return {
      rawPrompt: userPrompt,
      topicTitle,
      category,
      previewButtonLabel,
      layaFriendlyReply: sanitizeLayaResponse(roleDecision.customReply),
      brandName: 'PETROS INTELLIGENCE',
      tagline: `ماژول تخصصی ${topicTitle}`,
      heroTitle: `پیاده‌سازی ماژول تخصصی ${topicTitle}`,
      heroSubtitle: `تسک با موفقیت توسط ${roleDecision.detectedSpecialistFa || 'تیم'} در حال اجراست.`,
      primaryCta: 'مشاهده خروجی ماژول',
      secondaryCta: 'پایش تلمتری',
      heroImage: SPORTS_HERO_IMG,
      secondaryImage: SPORTS_GEAR_IMG,
      accentHex: '#00f0ff',
      roomDecor,
      stats: [
        { label: 'وضعیت ماژول', value: 'درحال اجرا' },
        { label: 'تخصیص هسته', value: '۱۰۰٪ اختصاصی' },
        { label: 'نرخ خروجی', value: 'بی‌درنگ' },
      ],
      products: [],
      programs: [],
      isGeneralConversation: false,
      requiredRoleIds: roleDecision.requiredRoleIds,
    };
  }

  if (category === 'sports') {
    const layaFriendlyReply = sanitizeLayaResponse(
      `با کمال میل! همکارانم (پتروس، آریا و کیان) بر اساس نیاز پروژه «${topicTitle}» وارد اتاق شدند و پشت مانیتورهای ایستگاه کاری خود مستقر گشتند. فضای سایبری استودیو با تلمتری و تجهیزات ورزشی فعال شد و پیش‌نمایش زنده آماده است.`
    );
    return {
      rawPrompt: userPrompt,
      topicTitle,
      category: 'sports',
      previewButtonLabel,
      layaFriendlyReply,
      requiredRoleIds: roleDecision.requiredRoleIds,
      brandName: 'VELOCITY ATHLETIC',
      tagline: `پلتفرم جامع و هوشمند ${topicTitle}`,
      heroTitle: `قدرت، سرعت و مهندسی بدن در ${topicTitle}`,
      heroSubtitle:
        'طراحی‌شده برای ورزشکاران حرفه‌ای؛ ترکیب برنامه‌های تمرینی هوشمند، تحلیل بیومتریک زنده و تجهیزات ورزشی تیتانیومی.',
      primaryCta: 'شروع برنامه تمرینی',
      secondaryCta: 'کاوش تجهیزات باشگاهی',
      heroImage: SPORTS_HERO_IMG,
      secondaryImage: SPORTS_GEAR_IMG,
      accentHex: '#38bdf8',
      roomDecor,
      stats: [
        { label: 'ورزشکاران فعال', value: '۱۲,۴۰۰+' },
        { label: 'برنامه‌های تخصصی', value: '۸۵ رشته' },
        { label: 'بازدهی کالری‌سوزی', value: '+۳۴٪ در ماه' },
      ],
      products: [
        {
          id: 'sp-1',
          title: 'کفش دویدن کربنی Neo-Flux Pro',
          subtitle: 'کفی فیبر کربن با جذب ضربه فوق‌سبک',
          price: '۸,۹۰۰,۰۰۰ تومان',
          numericPrice: 8900000,
          tag: 'پرفروش‌ترین',
          metrics: 'وزن: ۱۸۵ گرم · بازگشت انرژی ۹۲٪',
          image: SPORTS_GEAR_IMG,
        },
        {
          id: 'sp-2',
          title: 'ساعت هوشمند بیومتریک Titan Pulse',
          subtitle: 'پایش دقیق ضربان قلب، VO2 Max و ریکاوری عضلات',
          price: '۱۴,۵۰۰,۰۰۰ تومان',
          numericPrice: 14500000,
          tag: 'نسخه تیتانیوم',
          metrics: 'عمر باتری: ۱۴ روز · ضدآب ۱۰۰ متر',
          image: SPORTS_HERO_IMG,
        },
        {
          id: 'sp-3',
          title: 'پکیج اشتراک VIP باشگاه و مربی هوشمند',
          subtitle: 'دسترسی نامحدود به استودیو و برنامه تغذیه اختصاصی',
          price: '۳,۲۰۰,۰۰۰ تومان',
          numericPrice: 3200000,
          tag: 'اشتراک ماهانه',
          metrics: '۲۴ جلسه حضوری · آنالیز سه‌بعدی بدن',
          image: SPORTS_HERO_IMG,
        },
      ],
      programs: [
        {
          id: 'prg-1',
          title: 'تمرینات تناوبی قدرتی (HIIT Titanium)',
          instructorOrSpec: 'مربی ارشد: آریا راد',
          timeSlot: 'شنبه و دوشنبه · ۱۸:۰۰ تا ۱۹:۳۰',
          capacity: 'ظرفیت باقی‌مانده: ۴ نفر',
          intensity: 'شدت بالا · ۷۵۰ کیلوکالری',
        },
        {
          id: 'prg-2',
          title: 'استقامت قلبی و دویدن حرفه‌ای (Endurance Lab)',
          instructorOrSpec: 'مربی ارشد: سارا نیک‌پی',
          timeSlot: 'یکشنبه و سه‌شنبه · ۱۷:۰۰ تا ۱۸:۳۰',
          capacity: 'ظرفیت باقی‌مانده: ۶ نفر',
          intensity: 'شدت متوسط · ۶۰۰ کیلوکالری',
        },
        {
          id: 'prg-3',
          title: 'ریکاوری عصبی-عضلانی و موبیلیتی',
          instructorOrSpec: 'مربی ارشد: کیان تهرانی',
          timeSlot: 'چهارشنبه · ۱۹:۰۰ تا ۲۰:۱۵',
          capacity: 'ظرفیت باقی‌مانده: ۸ نفر',
          intensity: 'فرم‌دهی و تعادل · ۳۸۰ کیلوکالری',
        },
      ],
    };
  }

  if (category === 'beauty') {
    const layaFriendlyReply = sanitizeLayaResponse(
      `چشم! اعضای تیم وارد استودیو شدند و پشت میزهای اختصاصی خود قرار گرفتند. دکوراسیون اتاق به آتلیه لوکس «${topicTitle}» تغییر یافت و نسخه زنده پروژه آماده مشاهده است.`
    );
    return {
      rawPrompt: userPrompt,
      topicTitle,
      category: 'beauty',
      previewButtonLabel,
      layaFriendlyReply,
      brandName: 'AURA BOTANIQUE',
      tagline: `بوتیک تخصصی و لوکس ${topicTitle}`,
      heroTitle: `درخشش طبیعی و اصالت در ${topicTitle}`,
      heroSubtitle:
        'فرمولاسیون گیاهی خالص و سرم‌های دست‌ساز فرانسوی برای طراوت، جوان‌سازی و درخشش ابریشمی پوست شما.',
      primaryCta: 'دریافت روتین پوستی',
      secondaryCta: 'مشاهده کالکشن سرم‌ها',
      heroImage: BEAUTY_HERO_IMG,
      secondaryImage: BEAUTY_SERUM_IMG,
      accentHex: '#f59e0b',
      roomDecor,
      stats: [
        { label: 'ترکیبات ارگانیک', value: '۱۰۰٪ خالص' },
        { label: 'رضایت مشتریان', value: '۴.۹ از ۵' },
        { label: 'آبرسانی عمیق', value: '۷۲ ساعت' },
      ],
      products: [
        {
          id: 'bt-1',
          title: 'سرم طلایی بازسازی‌کننده Aura Botanical',
          subtitle: 'حاوی عصاره گل رز وحشی، نیاسینامید و هیالورونیک اسید',
          price: '۲,۸۵۰,۰۰۰ تومان',
          numericPrice: 2850000,
          tag: 'انتخاب سردبیر',
          metrics: 'حجم: ۳۰ میلی‌لیتر · مناسب انواع پوست',
          image: BEAUTY_SERUM_IMG,
        },
        {
          id: 'bt-2',
          title: 'کرم روز آبرسان و روشن‌کننده Luminosity',
          subtitle: 'بافت ابریشمی سبک با محافظت آنتی‌اکسیدانی',
          price: '۲,۱۰۰,۰۰۰ تومان',
          numericPrice: 2100000,
          tag: 'ارگانیک',
          metrics: 'حجم: ۵۰ میلی‌لیتر · بدون پارابن',
          image: BEAUTY_HERO_IMG,
        },
        {
          id: 'bt-3',
          title: 'تونر طراوت‌بخش Verdant Essence',
          subtitle: 'تنظیم‌کننده pH پوست با عصاره اسطوخودوس و چای سبز',
          price: '۱,۶۵۰,۰۰۰ تومان',
          numericPrice: 1650000,
          tag: 'کالکشن جدید',
          metrics: 'حجم: ۱۰۰ میلی‌لیتر · طراوت فوری',
          image: BEAUTY_HERO_IMG,
        },
      ],
      programs: [
        {
          id: 'bprg-1',
          title: 'روتین صبحگاهی: آبرسانی و محافظت سلولی',
          instructorOrSpec: 'تونر Verdant + سرم Aura + ضدآفتاب مینرال',
          timeSlot: 'مدت اجرا: ۳ دقیقه هر صبح',
          capacity: 'مناسب پوست‌های نرمال تا خشک',
          intensity: 'شادابی روزانه · جذب فوری',
        },
        {
          id: 'bprg-2',
          title: 'روتین شبانه: بازسازی عمیق و کلاژن‌سازی',
          instructorOrSpec: 'سرم طلایی Aura + بالم ترمیم‌کننده شب',
          timeSlot: 'مدت اجرا: ۴ دقیقه پیش از خواب',
          capacity: 'مناسب کاهش خطوط ظریف',
          intensity: 'ترمیم سلولی در طول شب',
        },
        {
          id: 'bprg-3',
          title: 'مشاوره اختصاصی آنالیز پوست آنلاین',
          instructorOrSpec: 'متخصص درماتولوژی استودیو اورا',
          timeSlot: 'نوبت‌دهی فوری · ویدئوکل اختصاصی',
          capacity: 'همراه با ارسال نمونه رایگان',
          intensity: 'برنامه کاملاً شخصی‌سازی‌شده',
        },
      ],
    };
  }

  const layaFriendlyReply = sanitizeLayaResponse(
    `با افتخار! متخصصین تیم وارد اتاق شدند و پشت میزهای مجزای خود مستقر گشتند. محیط کاری استودیو متناسب با «${topicTitle}» چیده شد و اکنون می‌توانید پیش‌نمایش زنده محصول را مشاهده کنید.`
  );

  const isLightLuxury = category === 'cafe' || category === 'realestate' || category === 'medical';

  return {
    rawPrompt: userPrompt,
    topicTitle,
    category,
    previewButtonLabel,
    layaFriendlyReply,
    brandName: 'PETROS EDITION',
    tagline: `سامانه هوشمند و اختصاصی ${topicTitle}`,
    heroTitle: `تجربه‌ای نوین و یکپارچه در ${topicTitle}`,
    heroSubtitle: `طراحی‌شده با استانداردهای روز جهانی برای ارائه خدمات سریع، هوشمند و تعاملی در حوزه ${topicTitle}.`,
    primaryCta: `شروع کار با ${topicTitle}`,
    secondaryCta: 'مشاهده امکانات و تعرفه‌ها',
    heroImage: isLightLuxury ? BEAUTY_HERO_IMG : SPORTS_HERO_IMG,
    secondaryImage: isLightLuxury ? BEAUTY_SERUM_IMG : SPORTS_GEAR_IMG,
    accentHex: isLightLuxury ? '#f59e0b' : '#38bdf8',
    roomDecor,
    stats: [
      { label: 'سرعت بارگذاری', value: '۰.۴ ثانیه' },
      { label: 'رضایت کاربران', value: '۹۹.۲٪' },
      { label: 'پشتیبانی هوشمند', value: '۲۴/۷ آنلاین' },
    ],
    products: [
      {
        id: 'cu-1',
        title: `پکیج حرفه‌ای ${topicTitle}`,
        subtitle: 'دسترسی کامل به تمامی ماژول‌های تعاملی، داشبورد مدیریت و گزارش‌گیری آنی',
        price: '۴,۵۰۰,۰۰۰ تومان',
        numericPrice: 4500000,
        tag: 'پیشنهاد ویژه',
        metrics: 'تحویل آنی · پشتیبانی اختصاصی',
        image: isLightLuxury ? BEAUTY_SERUM_IMG : SPORTS_GEAR_IMG,
      },
      {
        id: 'cu-2',
        title: `نسخه سازمانی و VIP ${topicTitle}`,
        subtitle: 'امکانات سفارشی‌سازی پیشرفته، اتصال به درگاه پرداخت و پنل اختصاصی مشتریان',
        price: '۸,۲۰۰,۰۰۰ تومان',
        numericPrice: 8200000,
        tag: 'سازمانی',
        metrics: 'مقیاس‌پذیری نامحدود · امنیت ابری',
        image: isLightLuxury ? BEAUTY_HERO_IMG : SPORTS_HERO_IMG,
      },
      {
        id: 'cu-3',
        title: `اشتراک پایه ${topicTitle}`,
        subtitle: 'مناسب شروع سریع با تمامی ابزارهای ضروری و رابط کاربری واکنش‌گرا',
        price: '۱,۹۰۰,۰۰۰ تومان',
        numericPrice: 1900000,
        tag: 'اقتصادی',
        metrics: 'راه‌اندازی در ۵ دقیقه · به‌روزرسانی رایگان',
        image: isLightLuxury ? BEAUTY_HERO_IMG : SPORTS_HERO_IMG,
      },
    ],
    programs: [
      {
        id: 'cprg-1',
        title: `بخش اول: مدیریت هوشمند ${topicTitle}`,
        instructorOrSpec: 'هسته پردازشی خودکار پتروس',
        timeSlot: 'دسترسی آنی و لحظه‌ای',
        capacity: 'وضعیت: فعال و آماده بهره‌برداری',
        intensity: 'پاسخگویی در کمتر از ۱۰۰ میلی‌ثانیه',
      },
      {
        id: 'cprg-2',
        title: 'بخش دوم: پنل تعاملی کاربران و رزرواسیون',
        instructorOrSpec: 'رابط کاربری بهینه‌شده برای موبایل و دسکتاپ',
        timeSlot: 'پشتیبانی ۲۴ ساعته',
        capacity: 'ظرفیت نامحدود کاربران همزمان',
        intensity: 'تجربه کاربری روان و بدون وقفه',
      },
    ],
  };
}

/**
 * Updates token telemetry deterministically after each prompt execution.
 */
export function calculateNextTokenMetrics(
  prompt: string,
  current: TokenMetrics
): TokenMetrics {
  const wordCount = prompt.trim().split(/\s+/).filter(Boolean).length;
  const addedTokens = Math.max(420, wordCount * 95 + 380);
  const nextUsed = Math.min(current.tokenBudget, current.sessionTokensUsed + addedTokens);

  return {
    ...current,
    sessionTokensUsed: nextUsed,
    buildsCompleted: current.buildsCompleted + 1,
    cacheHitRatio: Math.min(98.4, Number((current.cacheHitRatio + 0.3).toFixed(1))),
    agentDistribution: {
      layaArchitect: current.agentDistribution.layaArchitect + Math.round(addedTokens * 0.25),
      petrosCore: current.agentDistribution.petrosCore + Math.round(addedTokens * 0.4),
      ariaDesign: current.agentDistribution.ariaDesign + Math.round(addedTokens * 0.2),
      kianSystems: current.agentDistribution.kianSystems + Math.round(addedTokens * 0.15),
    },
  };
}
