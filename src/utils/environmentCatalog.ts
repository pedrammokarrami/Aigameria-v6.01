import {
  PaidToolApprovalItem,
  StartupCategoryId,
  StartupEnvironmentPackage,
  WalletTransaction,
} from '../types/petros';

const ENV_CACHE_STORAGE_KEY = 'petros_cached_environments_v2';

export const STARTUP_CATEGORY_LIST: StartupCategoryId[] = [
  'software',
  'medical',
  'industrial',
  'entertainment',
  'biotech',
  'agriculture',
  'energy',
  'finance',
  'construction',
  'commerce',
  'education',
  'robotics',
];

export const STARTUP_ENVIRONMENT_PACKAGES: Record<
  StartupCategoryId,
  StartupEnvironmentPackage
> = {
  software: {
    id: 'software',
    indexNumber: 1,
    shortTitleFa: '۱. اتاق نرم‌افزار',
    roomRoutePath: '#/room/software',
    toolsSummaryFa: [
      'کلاستر هولوگرافیک میکروسرویس',
      'واحد پردازش اپتیکی کوانتومی',
      'ترمینال نوری مانیتورینگ سرور',
      'ایستگاه‌های کامپایلر دوگانه',
    ],
    titleFa: 'نرم‌افزار و فناوری (آزمایشگاه تحقیق و توسعه)',
    titleEn: 'Software & Technology — R&D Laboratory',
    subtitleFa: 'معماری ابری، توسعه فول‌استک، تست کیفیت (QA) و زیرساخت مقیاس‌پذیر',
    descriptionFa:
      'محیط مرجع مهندسی نرم‌افزار شامل کنسول سرپرست تیم، ایستگاه‌های توسعه بک‌اند و فرانت‌اند، نمایشگر معماری میکروسرویس و بخش تضمین کیفیت.',
    version: 'v2.4.0',
    packageSizeMb: 42.8,
    accentHex: 0x38bdf8,
    secondaryHex: 0x0ea5e9,
    floorHex: 0x080f1e,
    wallHex: 0x0c1526,
    screenHeaderEn: 'SOFTWARE R&D LABORATORY // DISTRIBUTED CLOUD ARCHITECTURE',
    screenSubEn: 'MICROSERVICES · CI/CD PIPELINE · QA TELEMETRY · ZERO-TRUST SECURITY',
    architectureHighlightsFa: [
      'میز فرماندهی لایا در ورودی آزمایشگاه',
      'ایستگاه‌های مجزای مهندسی کدنویسی، طراحی رابط کاربری و تحلیل رشد',
      'نمایشگر عریض معماری نرم‌افزار و پایپ‌لاین CI/CD روی دیوار پشتی',
      'ترمینال‌های تضمین کیفیت (QA) و امنیت شبکه در دیواره‌های جانبی',
    ],
    freeToolsFa: [
      'Gemini 2.0 Flash (Free 15 RPM / 1M Context)',
      'GitHub REST API (5,000 req/hr Free)',
      'Transformers.js (Client-Side ONNX)',
      'WebLLM WebGPU In-Browser Engine',
    ],
    openSourceModelsFa: [
      'Qwen 2.5 Coder 0.5B (Edge Browser)',
      'Llama-3.2-1B-Instruct-q4f32_1 (800MB VRAM)',
      'DeepSeek-R1-Distill-Qwen-7B (Local WebGPU)',
    ],
    freeSourcesFa: [
      { name: 'Server Rack & Workstations', source: 'Poly Pizza', license: 'CC0 / CC-BY', url: 'https://polypizza.com' },
      { name: 'Humanoid Avatars & Attire', source: 'Ready Player Me & Mixamo', license: 'Free Tier', url: 'https://readyplayer.me' },
      { name: 'Mechanical Keyboards & Laptops', source: 'Kenney 3D', license: 'CC0 Public Domain', url: 'https://kenney.nl' },
    ],
    equipmentProps: [
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.95,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'واحد پردازش اپتیکی و هسته شبکه',
      },
      {
        url: '/models/IridescenceLamp.glb',
        height: 0.78,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'ترمینال نوری مانیتورینگ سرور',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'معمار ارشد نرم‌افزار و سرپرست آزمایشگاه (Lead Foreman)',
        roleTitleEn: 'Principal Software Architect & Team Lead',
        currentTaskFa: 'هماهنگی معماری سیستم، بررسی نیازمندی‌های محصول و هدایت تیم فنی',
        spokenExplanationFa:
          'من لایا هستم؛ در آزمایشگاه تحقیق و توسعه نرم‌افزار وظیفه من دریافت ایده شما، تبدیل آن به معماری دقیق فنی و تقسیم تسک‌ها بین مهندس بک‌اند، طراح رابط کاربری و تحلیلگر محصول است.',
        deliverablesFa: [
          'سند معماری سیستم و میکروسرویس‌ها (RFC)',
          'نقشه راه اسپرینت‌ها و تخصیص منابع',
          'کنترل کیفیت نهایی و تایید نسخه انتشار',
        ],
        artifacts: [
          { name: 'system-architecture-v2.pdf', type: 'Architecture Doc', status: 'completed' },
          { name: 'api-contract-openapi.yaml', type: 'OpenAPI Spec', status: 'completed' },
        ],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس ارشد بک‌اند، دیتابیس و زیرساخت ابری',
        roleTitleEn: 'Senior Backend & Cloud Infrastructure Engineer',
        currentTaskFa: 'پیاده‌سازی APIهای بلادرنگ، اسکیمای پایگاه داده و بهینه‌سازی کوئری‌ها',
        spokenExplanationFa:
          'من پتروس هستم؛ در حال حاضر مشغول کدنویسی هسته بک‌اند، تنظیم اتصال امن پایگاه داده و نوشتن تست‌های واحد برای تضمین پایداری سرورها هستم.',
        deliverablesFa: [
          'سرویس‌های REST / GraphQL و WebSocket',
          'مدل‌های دیتابیس و مهاجرت‌ها (Migrations)',
          'پیکربندی Docker و پایپ‌لاین استقرار خودکار',
        ],
        artifacts: [
          { name: 'server-core-cluster.ts', type: 'TypeScript Module', status: 'completed' },
          { name: 'schema-migrations.sql', type: 'SQL Schema', status: 'in_progress' },
        ],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح ارشد رابط کاربری (UI/UX) و سیستم دیزاین',
        roleTitleEn: 'Lead Product Designer & Frontend Architect',
        currentTaskFa: 'طراحی رابط کاربری Liquid Glass، کامپوننت‌های واکنش‌گرا و تجربه کاربری',
        spokenExplanationFa:
          'من آریا هستم؛ روی طراحی بصری محصول، تایپوگرافی تمیز، کامپوننت‌های شیشه‌ای و تجربه کاربری روان برای موبایل و دسکتاپ کار می‌کنم.',
        deliverablesFa: [
          'سیستم طراحی (Design Tokens & UI Kit)',
          'صفحات واکنش‌گرا برای iPhone و دسکتاپ',
          'پروتوتایپ تعاملی و انیمیشن‌های استاندارد',
        ],
        artifacts: [
          { name: 'liquid-glass-design-system.fig', type: 'Design System', status: 'completed' },
          { name: 'responsive-views.tsx', type: 'React Components', status: 'completed' },
        ],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'مهندس تضمین کیفیت (QA)، امنیت و تحلیلگر رشد محصول',
        roleTitleEn: 'QA Automation, Security & Product Growth Lead',
        currentTaskFa: 'اجرای تست‌های بارگذاری، ممیزی امنیتی و تحلیل شاخص‌های کلیدی عملکرد (KPI)',
        spokenExplanationFa:
          'من کیان هستم؛ وظیفه من بررسی سلامت عملکردی محصول، تست نفوذپذیری و تحلیل داده‌های جذب کاربر و مدل درآمدی استارتاپ شماست.',
        deliverablesFa: [
          'گزارش تست‌های End-to-End و عملکرد',
          'ممیزی امنیتی و استانداردهای حریم خصوصی',
          'تحلیل قیف جذب کاربر و استراتژی ورود به بازار',
        ],
        artifacts: [
          { name: 'qa-benchmark-report.json', type: 'QA Telemetry', status: 'completed' },
          { name: 'go-to-market-metrics.csv', type: 'Growth Model', status: 'in_progress' },
        ],
      },
    },
  },

  medical: {
    id: 'medical',
    indexNumber: 2,
    shortTitleFa: '۲. اتاق پزشکی',
    roomRoutePath: '#/room/medical',
    toolsSummaryFa: [
      'حلقه اسکنر MRI و تخت بالینی',
      'مدل سه‌بعدی شبکه عصبی و مغز',
      'سنسور اپتیکی تشخیص بیومارکر',
      'میکروسکوپ و سانتریفیوژ روی میزها',
    ],
    titleFa: 'پزشکی و سلامت (آزمایشگاه بالینی و سلامت دیجیتال)',
    titleEn: 'Medical & Healthcare — Clinical Research Lab',
    subtitleFa: 'تله‌مدیسین، تشخیص هوشمند، تجهیزات بالینی و پرونده الکترونیک سلامت',
    descriptionFa:
      'محیط تخصصی تحقیقات پزشکی و سلامت دیجیتال با حضور سرپرست پزشک، ایستگاه‌های آنالیز بیومتریک و مدل‌های عصبی-بالینی.',
    version: 'v2.1.0',
    packageSizeMb: 46.2,
    accentHex: 0x06b6d4,
    secondaryHex: 0x10b981,
    floorHex: 0x07131e,
    wallHex: 0x0b1c2c,
    screenHeaderEn: 'CLINICAL RESEARCH & TELEMEDICINE LAB // BIO-DIAGNOSTICS',
    screenSubEn: 'HIPAA COMPLIANT · NEURAL IMAGING · PATIENT TELEMETRY · CLINICAL AI',
    architectureHighlightsFa: [
      'کنسول سرپرست بالینی (پزشک ارشد) در ورودی مرکز',
      'مدل سه‌بعدی ساقه مغز و اسکنرهای اپتیکی پزشکی',
      'ایستگاه‌های تحلیل داده‌های سلامت و پرونده الکترونیک',
      'نورپردازی استریل آبی-فیروزه‌ای آزمایشگاهی',
    ],
    freeToolsFa: [
      'OpenFDA API (Free Generous Epidemiological Access)',
      'ClinicalTrials.gov REST API (~1,000 req/day Free)',
      'Gemini 2.0 Flash Medical Synthesis',
      'Transformers.js (Clinical NER & Extraction)',
    ],
    openSourceModelsFa: [
      'BioBERT-ONNX (Local Extraction)',
      'Llama-3.2-1B-Instruct (Edge Triage)',
    ],
    freeSourcesFa: [
      { name: 'Anatomical & Brain Models', source: 'NIH 3D Print Exchange', license: 'Public Domain / CC0', url: 'https://3dprint.nih.gov' },
      { name: 'Centrifuge & Lab Equipment', source: 'NIH 3D / Sketchfab', license: 'CC0 / CC-BY', url: 'https://3dprint.nih.gov' },
      { name: 'Doctors & Scrubs Avatars', source: 'Ready Player Me & Mixamo', license: 'Free Tier', url: 'https://readyplayer.me' },
    ],
    equipmentProps: [
      {
        url: '/models/research/neural-brain-stem.glb',
        height: 1.05,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.35,
        labelFa: 'مدل هولوگرافیک شبکه عصبی و بالینی',
      },
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.92,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'سنسور اپتیکی تشخیص بیومارکر',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'پزشک ارشد و مدیر تحقیقات بالینی (Clinical Lead)',
        roleTitleEn: 'Chief Medical Officer & Clinical Lead',
        currentTaskFa: 'نظارت بر پروتکل‌های بالینی، استانداردهای سلامت و هماهنگی تیم پزشکی',
        spokenExplanationFa:
          'من دکتر لایا هستم؛ در آزمایشگاه سلامت دیجیتال، دقت علمی، امنیت داده‌های بیماران و طراحی صحیح فرآیندهای تشخیصی و نوبت‌دهی را هدایت می‌کنم.',
        deliverablesFa: [
          'پروتکل بالینی و جریان سفر بیمار',
          'تاییدیه استانداردهای حریم خصوصی سلامت',
          'معماری سامانه نوبت‌دهی و مشاوره آنلاین',
        ],
        artifacts: [
          { name: 'clinical-workflow-protocol.pdf', type: 'Medical Protocol', status: 'completed' },
        ],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس سیستم‌های بیوانفورماتیک و پرونده سلامت (EHR)',
        roleTitleEn: 'Bioinformatics & EHR Systems Engineer',
        currentTaskFa: 'پیاده‌سازی هسته رمزنگاری‌شده پرونده الکترونیک و پردازش سیگنال‌های حیاتی',
        spokenExplanationFa:
          'من پتروس هستم؛ مشغول توسعه زیرساخت امن ذخیره‌سازی سوابق پزشکی و پایپ‌لاین تحلیل داده‌های آزمایشگاهی هستم.',
        deliverablesFa: ['هسته EHR منطبق با استاندارد HL7/FHIR', 'وب‌سرویس امن تله‌مدیسین'],
        artifacts: [{ name: 'fhir-patient-service.ts', type: 'FHIR Engine', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح تجربه کاربری بیمار و داشبورد پزشکان',
        roleTitleEn: 'Healthcare UX & Clinical Interface Designer',
        currentTaskFa: 'طراحی رابط کاربری آرامش‌بخش و دسترس‌پذیر برای بیماران و پنل تشخیصی پزشک',
        spokenExplanationFa:
          'من آریا هستم؛ رابط کاربری کلینیک و اپلیکیشن بیمار را با کنتراست بالا و دسترسی‌پذیری آسان برای تمام سنین طراحی می‌کنم.',
        deliverablesFa: ['پنل نوبت‌دهی و ویدئوچت پزشک', 'داشبورد نمودارهای علائم حیاتی'],
        artifacts: [{ name: 'patient-portal-ui.tsx', type: 'Clinical UI', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'تحلیلگر اقتصاد سلامت و عملیات کلینیک',
        roleTitleEn: 'Healthcare Analytics & Operations Specialist',
        currentTaskFa: 'تحلیل بهره‌وری نوبت‌ها، پوشش بیمه‌ای و توسعه شبکه کلینیک‌ها',
        spokenExplanationFa:
          'من کیان هستم؛ شاخص‌های بهره‌وری کلینیک، کاهش زمان انتظار بیماران و مدل مالی خدمات سلامت را تحلیل و بهینه‌سازی می‌کنم.',
        deliverablesFa: ['مدل درآمدی کلینیک دیجیتال', 'گزارش بهینه‌سازی ظرفیت پذیرش'],
        artifacts: [{ name: 'clinic-utilization-model.csv', type: 'Health Analytics', status: 'completed' }],
      },
    },
  },

  industrial: {
    id: 'industrial',
    indexNumber: 3,
    shortTitleFa: '۳. اتاق صنعتی',
    roomRoutePath: '#/room/industrial',
    toolsSummaryFa: [
      'بازوی رباتیک صنعتی ۶ محوره',
      'نوار نقاله خط مونتاژ هوشمند',
      'پروتوتایپ مهندسی خودرو (Ferrari)',
      'واحد استاندارد بسته‌بندی صنعتی',
    ],
    titleFa: 'صنعت و تولید (مرکز مهندسی و خط تولید هوشمند)',
    titleEn: 'Industrial & Manufacturing — Smart Production Facility',
    subtitleFa: 'مهندسی ساخت، اتوماسیون صنعتی، دیجیتال توئین و کنترل کیفیت خط تولید',
    descriptionFa:
      'محیط مهندسی صنایع و تولید پیشرفته شامل ایستگاه‌های طراحی صنعتی، شبیه‌سازی خط تولید، مانیتورینگ لجستیک و کنترل کیفیت.',
    version: 'v2.0.4',
    packageSizeMb: 51.4,
    accentHex: 0xf59e0b,
    secondaryHex: 0x38bdf8,
    floorHex: 0x0b0f17,
    wallHex: 0x111827,
    screenHeaderEn: 'SMART INDUSTRIAL MANUFACTURING // DIGITAL TWIN TELEMETRY',
    screenSubEn: 'CNC AUTOMATION · SUPPLY CHAIN PLC · PREDICTIVE MAINTENANCE · ISO-9001',
    architectureHighlightsFa: [
      'ایستگاه سرپرست مهندسی تولید در ورودی کارخانه هوشمند',
      'نمونه‌های اولیه مهندسی مکانیک و خودرو در صحنه',
      'نمایشگرهای پایش سنسورهای صنعتی (IIoT) و راندمان خط تولید (OEE)',
    ],
    equipmentProps: [
      {
        url: '/models/ferrari.glb',
        height: 0.68,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'پروتوتایپ مهندسی بدنه و آیرودینامیک',
      },
      {
        url: '/models/commerce/shipping-crate.glb',
        height: 0.72,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'واحد استاندارد بسته‌بندی صنعتی',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مدیر ارشد مهندسی تولید و عملیات کارخانه',
        roleTitleEn: 'Chief Production & Industrial Operations Lead',
        currentTaskFa: 'مدیریت زمان‌بندی تولید، هماهنگی ایستگاه‌های مهندسی و کنترل بهای تمام‌شده',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز مهندسی و تولید، فرآیند تبدیل طرح صنعتی به خط تولید مقیاس‌پذیر و کم‌هزینه را هدایت می‌کنم.',
        deliverablesFa: ['برنامه جامع تولید (MPS)', 'درخت محصول (BOM) و استانداردهای مونتاژ'],
        artifacts: [{ name: 'bill-of-materials-bom.xlsx', type: 'Industrial BOM', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس اتوماسیون، PLC و اینترنت اشیاء صنعتی (IIoT)',
        roleTitleEn: 'Industrial Automation & IIoT Systems Engineer',
        currentTaskFa: 'برنامه‌نویسی سیستم‌های مانیتورینگ سنسورها و تعمیر و نگهداری پیش‌بینانه',
        spokenExplanationFa:
          'من پتروس هستم؛ کدهای ارتباطی سنسورهای خط تولید و داشبورد دیجیتال توئین کارخانه را پیاده‌سازی می‌کنم.',
        deliverablesFa: ['هسته تله‌متری SCADA/IIoT', 'الگوریتم تشخیص استهلاک دستگاه‌ها'],
        artifacts: [{ name: 'scada-telemetry-bridge.ts', type: 'IIoT Firmware', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح صنعتی و مهندس ارگونومی محصول (CAD/CAM)',
        roleTitleEn: 'Lead Industrial & CAD Product Designer',
        currentTaskFa: 'طراحی سه‌بعدی قطعات، قالب‌سازی و رابط کاربری پنل‌های اپراتور',
        spokenExplanationFa:
          'من آریا هستم؛ فرم فیزیکی محصول، متریال‌های ساخت و رابط کاربری نمایشگرهای کنترلی خط تولید را طراحی می‌کنم.',
        deliverablesFa: ['فایل‌های مهندسی CAD و رندرهای صنعتی', 'رابط کاربری HMI اپراتور'],
        artifacts: [{ name: 'chassis-cad-assembly.step', type: 'CAD Assembly', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'مهندس کنترل کیفیت (QC) و زنجیره تامین صنعتی',
        roleTitleEn: 'Quality Control & Supply Chain Strategist',
        currentTaskFa: 'بررسی تلرانس قطعات، شاخص OEE و بهینه‌سازی تامین مواد اولیه',
        spokenExplanationFa:
          'من کیان هستم؛ ضایعات خط تولید را پایش کرده و زنجیره تامین قطعات و فروش B2B صنعتی را مدیریت می‌کنم.',
        deliverablesFa: ['گزارش ممیزی کیفیت ISO', 'مدل بهینه‌سازی موجودی مواد اولیه'],
        artifacts: [{ name: 'oee-quality-audit.pdf', type: 'QC Report', status: 'completed' }],
      },
    },
  },

  entertainment: {
    id: 'entertainment',
    indexNumber: 4,
    shortTitleFa: '۴. اتاق رسانه و بازی',
    roomRoutePath: '#/room/entertainment',
    toolsSummaryFa: [
      'دوربین سینمایی دیجیتال 8K',
      'میز میکس و مسترینگ صدای فضایی',
      'پرده‌سبز تولید مجازی و نورهای سافت‌باکس',
      'کنسول‌های تدوین و موتور بازی‌سازی',
    ],
    titleFa: 'رسانه و سرگرمی (استودیوی تولید محتوا، فیلم و بازی)',
    titleEn: 'Entertainment & Media — Creative Production Studio',
    subtitleFa: 'تولید محتوای دیجیتال، استودیو فیلم‌برداری، توسعه بازی و استریمینگ',
    descriptionFa:
      'استودیوی خلاقانه رسانه و سرگرمی مجهز به دوربین‌های سینمایی، تجهیزات صوتی برودکست و ایستگاه‌های تدوین و بازی‌سازی.',
    version: 'v1.9.5',
    packageSizeMb: 48.0,
    accentHex: 0xf43f5e,
    secondaryHex: 0xa855f7,
    floorHex: 0x0c0918,
    wallHex: 0x151026,
    screenHeaderEn: 'CREATIVE MEDIA & GAME PRODUCTION STUDIO // 8K MASTERING',
    screenSubEn: 'VIRTUAL PRODUCTION · SPATIAL AUDIO · REALTIME RENDERING · STREAMING CDN',
    architectureHighlightsFa: [
      'میز کارگردان هنری و تهیه‌کننده اجرایی (لایا)',
      'دوربین سینمایی استودیویی و سیستم صوتی برودکست در صحنه',
      'ایستگاه‌های موتور بازی‌سازی، جلوه‌های بصری (VFX) و توزیع محتوا',
    ],
    equipmentProps: [
      {
        url: '/models/content/studio-camera.glb',
        height: 1.08,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.5,
        labelFa: 'دوربین سینمایی دیجیتال 8K استودیویی',
      },
      {
        url: '/models/content/broadcast-audio-boombox.glb',
        height: 0.68,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.45,
        labelFa: 'واحد مانیتورینگ و مسترینگ صدای فضایی',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'کارگردان خلاق و تهیه‌کننده اجرایی استودیو',
        roleTitleEn: 'Creative Director & Executive Producer',
        currentTaskFa: 'هدایت هنری پروژه، استوری‌بورد و هماهنگی تیم تولید محتوا و بازی',
        spokenExplanationFa:
          'من لایا هستم؛ در استودیوی رسانه و سرگرمی، روایت داستان، کارگردانی هنری و زمان‌بندی انتشار پروژه رسانه‌ای شما را رهبری می‌کنم.',
        deliverablesFa: ['سند کارگردانی هنری و فیلم‌نامه/گیم‌دیزاین', 'جدول تولید و انتشار'],
        artifacts: [{ name: 'creative-direction-bible.pdf', type: 'Show Bible', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس موتور بازی‌سازی، استریمینگ و گرافیک سه‌بعدی',
        roleTitleEn: 'Game Engine & Streaming Infrastructure Lead',
        currentTaskFa: 'برنامه‌نویسی شیدرها، منطق تعاملی و شبکه توزیع ویدیو با تأخیر پایین',
        spokenExplanationFa:
          'من پتروس هستم؛ کدهای موتور رندرینگ، فیزیک تعاملی و سرورهای استریم ویدیو و صدا را پیاده‌سازی می‌کنم.',
        deliverablesFa: ['موتور تعاملی WebGL / Game Core', 'پایپ‌لاین کدگذاری و استریم رسانه'],
        artifacts: [{ name: 'media-stream-engine.ts', type: 'Engine Core', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'آرتیست ارشد جلوه‌های بصری (VFX) و طراح محیط',
        roleTitleEn: 'Lead VFX, Motion & UI Artist',
        currentTaskFa: 'طراحی صحنه، اصلاح رنگ سینمایی (Color Grading) و رابط کاربری پلتفرم',
        spokenExplanationFa:
          'من آریا هستم؛ هویت بصری، موشن‌گرافیک‌ها و رابط کاربری پلتفرم تماشا یا بازی شما را خلق می‌کنم.',
        deliverablesFa: ['پکیج گرافیکی و تیزرهای بصری', 'رابط کاربری پلیر و گالری رسانه'],
        artifacts: [{ name: 'cinematic-lut-pack.cube', type: 'Visual Assets', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'مدیر توزیع محتوا، مونتایزیشن و رشد مخاطبان',
        roleTitleEn: 'Audience Growth & Media Monetization Strategist',
        currentTaskFa: 'مدل‌سازی اشتراک، تبلیغات و کمپین‌های وایرال جذب مخاطب',
        spokenExplanationFa:
          'من کیان هستم؛ استراتژی انتشار در شبکه‌ها، افزایش نرخ تعامل مخاطبان و درآمدزایی از محتوا را مدیریت می‌کنم.',
        deliverablesFa: ['مدل درآمدی اشتراکی (SVOD/AVOD)', 'کمپین لانچ و جذب مخاطب'],
        artifacts: [{ name: 'audience-retention-plan.pdf', type: 'Media Strategy', status: 'completed' }],
      },
    },
  },

  biotech: {
    id: 'biotech',
    indexNumber: 5,
    shortTitleFa: '۵. اتاق بیوتکنولوژی',
    roomRoutePath: '#/room/biotech',
    toolsSummaryFa: [
      'راکتور زیستی مارپیچ دوگانه DNA',
      'طیف‌سنج و میکروسکوپ اپتیکی کوانتومی',
      'مخازن کشت سلولی و تخمیر زیستی',
      'میکروسکوپ‌های آزمایشگاهی روی میزها',
    ],
    titleFa: 'علوم و بیوتکنولوژی (آزمایشگاه ژنومیک و زیست‌فناوری)',
    titleEn: 'Science & Biotechnology — Genomics Research Lab',
    subtitleFa: 'مهندسی ژنتیک، کشف دارو، میکروسکوپی پیشرفته و شبیه‌سازی مولکولی',
    descriptionFa:
      'آزمایشگاه پیشرفته علوم پایه و بیوتکنولوژی مجهز به سنسورهای اپتیکی، مدل‌های زیستی و ایستگاه‌های شبیه‌سازی پروتئین و ژنوم.',
    version: 'v2.2.1',
    packageSizeMb: 44.5,
    accentHex: 0x10b981,
    secondaryHex: 0x06b6d4,
    floorHex: 0x061412,
    wallHex: 0x0a1e1b,
    screenHeaderEn: 'BIOTECHNOLOGY & MOLECULAR GENOMICS LAB // CRISPR-AI',
    screenSubEn: 'PROTEIN FOLDING · DNA SEQUENCING · BIO-REACTOR TELEMETRY · GLP CERTIFIED',
    architectureHighlightsFa: [
      'میز سرپرست تحقیقات بیوتکنولوژی (لایا)',
      'سنسور اپتیکی طیف‌سنجی و مدل ساختار عصبی-مولکولی',
      'نمایشگرهای توالی‌یابی ژنوم و شبیه‌سازی تاخوردگی پروتئین',
    ],
    equipmentProps: [
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.98,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'میکروسکوپ و طیف‌سنج اپتیکی کوانتومی',
      },
      {
        url: '/models/research/neural-brain-stem.glb',
        height: 0.98,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.35,
        labelFa: 'مدل شبیه‌سازی ساختار مولکولی و زیستی',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'محقق ارشد بیوتکنولوژی و مدیر آزمایشگاه',
        roleTitleEn: 'Principal Biotech Scientist & Lab Director',
        currentTaskFa: 'هدایت پروتکل‌های آزمایشگاهی، طراحی فرضیه علمی و نظارت بر ایمنی زیستی',
        spokenExplanationFa:
          'من لایا هستم؛ در آزمایشگاه بیوتکنولوژی، فرآیند تحقیق و توسعه زیستی، اعتبارسنجی علمی و تبدیل کشفیات آزمایشگاهی به محصول تجاری را هدایت می‌کنم.',
        deliverablesFa: ['پروتکل تحقیق و توسعه زیستی', 'مستندات ثبت اختراع (Patent Brief)'],
        artifacts: [{ name: 'genomic-assay-protocol.pdf', type: 'Lab Protocol', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس زیست‌محاسباتی و الگوریتم‌های مولکولی',
        roleTitleEn: 'Computational Biology & ML Pipeline Lead',
        currentTaskFa: 'پردازش داده‌های توالی‌یابی و اجرای مدل‌های شبیه‌سازی مولکولی',
        spokenExplanationFa:
          'من پتروس هستم؛ پایپ‌لاین‌های تحلیل کلان‌داده‌های ژنتیکی و الگوریتم‌های شبیه‌سازی ترکیبات زیستی را اجرا می‌کنم.',
        deliverablesFa: ['پایپ‌لاین بیوانفورماتیک ابری', 'مدل پیش‌بینی ساختار مولکولی'],
        artifacts: [{ name: 'sequence-alignment-core.py', type: 'Bio Pipeline', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح مصورسازی علمی و داشبوردهای آزمایشگاهی (LIMS)',
        roleTitleEn: 'Scientific Visualization & LIMS UI Designer',
        currentTaskFa: 'طراحی رابط کاربری سیستم مدیریت اطلاعات آزمایشگاه (LIMS) و نمودارهای طیفی',
        spokenExplanationFa:
          'من آریا هستم؛ داده‌های پیچیده آزمایشگاهی و ساختارهای مولکولی را به رابط‌های بصری شفاف و دقیق تبدیل می‌کنم.',
        deliverablesFa: ['پلتفرم بصری مدیریت نمونه‌ها (LIMS)', 'داشبورد تعاملی طیف‌سنجی'],
        artifacts: [{ name: 'lims-dashboard-ui.tsx', type: 'LIMS Interface', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'استراتژیست تجاری‌سازی فناوری‌های زیستی و رگولاتوری',
        roleTitleEn: 'Biotech Commercialization & Regulatory Lead',
        currentTaskFa: 'بررسی استانداردهای تاییدیه دارویی/زیستی و جذب سرمایه خطرپذیر علمی (DeepTech VC)',
        spokenExplanationFa:
          'من کیان هستم؛ مسیر اخذ مجوزهای علمی، اقتصاد تولید زیستی و ارائه به سرمایه‌گذاران حوزه بیوتک را مدیریت می‌کنم.',
        deliverablesFa: ['نقشه راه تاییدیه‌های رگولاتوری', 'مدل مالی تجاری‌سازی بیوتک'],
        artifacts: [{ name: 'regulatory-compliance-roadmap.pdf', type: 'Regulatory Doc', status: 'completed' }],
      },
    },
  },

  agriculture: {
    id: 'agriculture',
    indexNumber: 6,
    shortTitleFa: '۶. اتاق کشاورزی',
    roomRoutePath: '#/room/agriculture',
    toolsSummaryFa: [
      'برج‌های کشت هیدروپونیک عمودی با نور رشد',
      'پهپاد هوشمند پایش مزرعه و آبیاری',
      'واحد گیاهی فتوسنتز کنترل‌شده',
      'سنسورهای رطوبت و تغذیه خاک روی میزها',
    ],
    titleFa: 'کشاورزی هوشمند و غذا (مرکز فناوری کشاورزی و گلخانه)',
    titleEn: 'Agriculture & Food — Smart AgriTech Environment',
    subtitleFa: 'کشاورزی دقیق، گلخانه هوشمند، امنیت غذایی و زنجیره تامین محصولات ارگانیک',
    descriptionFa:
      'محیط تحقیقاتی کشاورزی هوشمند و صنایع غذایی با نمونه‌های گیاهی، سنسورهای پایش رطوبت و نور گلخانه و برنامه‌ریزی تولید.',
    version: 'v1.8.2',
    packageSizeMb: 39.6,
    accentHex: 0x22c55e,
    secondaryHex: 0x84cc16,
    floorHex: 0x07140d,
    wallHex: 0x0d1f15,
    screenHeaderEn: 'SMART AGRITECH & FOOD INNOVATION CENTER // HYDROPONIC AI',
    screenSubEn: 'PRECISION IRRIGATION · SOIL SENSOR MESH · CROP YIELD MODEL · COLD CHAIN',
    architectureHighlightsFa: [
      'میز سرپرست مهندسی کشاورزی و صنایع غذایی',
      'نمونه‌های گیاهی زنده و واحدهای کشت گلخانه‌ای در فضای آزمایشگاه',
      'نمایشگرهای پایش اقلیم گلخانه، مصرف آب و سلامت خاک',
    ],
    equipmentProps: [
      {
        url: '/models/DiffuseTransmissionPlant.glb',
        height: 1.02,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.35,
        labelFa: 'واحد نمونه کشت هیدروپونیک و فتوسنتز کنترل‌شده',
      },
      {
        url: '/models/campus/tree-in-pit-grate.glb',
        height: 1.18,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.35,
        labelFa: 'ایستگاه پایش زیست‌توده و رطوبت ریشه',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مهندس ارشد کشاورزی هوشمند و سرپرست مرکز (AgriTech Lead)',
        roleTitleEn: 'Chief AgriTech & Food Systems Architect',
        currentTaskFa: 'برنامه‌ریزی الگوی کشت هوشمند، بهینه‌سازی مصرف منابع و نظارت بر کیفیت محصول',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز کشاورزی هوشمند و غذا، بهره‌وری گلخانه، سلامت محصولات غذایی و اتوماسیون آبیاری و اقلیم را هماهنگ می‌کنم.',
        deliverablesFa: ['طرح جامع گلخانه و کشت هوشمند', 'پروتکل کنترل کیفیت و سلامت غذایی'],
        artifacts: [{ name: 'smart-greenhouse-blueprint.pdf', type: 'Agri Blueprint', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس اینترنت اشیاء کشاورزی (Agri-IoT) و اتوماسیون اقلیم',
        roleTitleEn: 'Agri-IoT & Climate Control Engineer',
        currentTaskFa: 'کدنویسی شبکه سنسورهای رطوبت خاک، EC/pH و کنترل خودکار آبیاری قطره‌ای',
        spokenExplanationFa:
          'من پتروس هستم؛ داده‌های سنسورهای مزرعه و گلخانه را به سیستم کنترل خودکار دما، نور و تغذیه گیاه متصل می‌کنم.',
        deliverablesFa: ['سیستم کنترل خودکار آبیاری و تغذیه', 'پلتفرم جمع‌آوری داده سنسورهای خاک'],
        artifacts: [{ name: 'hydroponic-sensor-mesh.ts', type: 'IoT Controller', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح بسته‌بندی پایدار و پلتفرم پایش مزرعه',
        roleTitleEn: 'Sustainable Food Brand & Agri-UI Designer',
        currentTaskFa: 'طراحی داشبورد بصری پایش مزرعه و هویت بصری برند محصولات غذایی ارگانیک',
        spokenExplanationFa:
          'من آریا هستم؛ هم داشبورد پایش گلخانه برای کشاورزان و هم بسته‌بندی و فروشگاه آنلاین محصولات ارگانیک را طراحی می‌کنم.',
        deliverablesFa: ['داشبورد نقشه حرارتی مزرعه', 'هویت بصری و بسته‌بندی محصولات غذایی'],
        artifacts: [{ name: 'farm-telemetry-ui.tsx', type: 'Agri Dashboard', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'متخصص اقتصاد کشاورزی و زنجیره توزیع прям (Farm-to-Table)',
        roleTitleEn: 'Agri-Supply Chain & Market Strategist',
        currentTaskFa: 'حذف واسطه‌ها، بهینه‌سازی زنجیره سرد و پیش‌بینی تقاضای بازار مواد غذایی',
        spokenExplanationFa:
          'من کیان هستم؛ مدل قیمت‌گذاری، لجستیک زنجیره سرد و فروش مستقیم محصولات از مزرعه به مصرف‌کننده را هدایت می‌کنم.',
        deliverablesFa: ['مدل اقتصادی افزایش راندمان برداشت', 'استراتژی توزیع و فروش مستقیم'],
        artifacts: [{ name: 'crop-yield-economics.csv', type: 'Yield Forecast', status: 'completed' }],
      },
    },
  },

  energy: {
    id: 'energy',
    indexNumber: 7,
    shortTitleFa: '۷. اتاق انرژی پاک',
    roomRoutePath: '#/room/energy',
    toolsSummaryFa: [
      'توربین بادی سه‌پره متحرک',
      'آرایه پنل‌های خورشیدی فتوولتائیک',
      'هسته شبکه هوشمند و ذخیره‌ساز باتری (BESS)',
      'کلکتورهای نوری با راندمان بالا',
    ],
    titleFa: 'انرژی و محیط زیست (مرکز پایش شبکه و انرژی‌های تجدیدپذیر)',
    titleEn: 'Energy & Environment — Clean Grid Research Center',
    subtitleFa: 'انرژی خورشیدی و بادی، شبکه هوشمند برق (Smart Grid)، ذخیره‌سازی باتری و پایش کربن',
    descriptionFa:
      'مرکز مهندسی انرژی‌های پاک و محیط زیست مجهز به مدل‌های ذخیره انرژی، پایش زنده بار شبکه و تحلیل آلایندگی.',
    version: 'v2.0.1',
    packageSizeMb: 43.2,
    accentHex: 0x38bdf8,
    secondaryHex: 0x22c55e,
    floorHex: 0x06101c,
    wallHex: 0x0b1929,
    screenHeaderEn: 'CLEAN ENERGY & SMART GRID TELEMETRY CENTER // ZERO-CARBON',
    screenSubEn: 'SOLAR/WIND DISPATCH · BESS BATTERY MATRIX · CARBON LEDGER · GRID STABILITY',
    architectureHighlightsFa: [
      'میز فرماندهی توزیع بار و پایداری شبکه انرژی',
      'واحدهای نوری و اپتیکی شبیه‌سازی تابش و ذخیره‌سازی انرژی',
      'نمایشگرهای تعادل تولید و مصرف مگاواتی و ردپای کربن',
    ],
    equipmentProps: [
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.95,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.4,
        labelFa: 'ماژول فتوولتائیک و کلکتور نوری با راندمان بالا',
      },
      {
        url: '/models/campus/campus-map-board.glb',
        height: 1.05,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'ترمینال هوشمند پایش بار شبکه و ذخیره‌ساز BESS',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مدیر ارشد سیستم‌های انرژی پاک و پایداری محیط زیست',
        roleTitleEn: 'Chief Clean Energy & Sustainability Architect',
        currentTaskFa: 'طراحی ظرفیت نیروگاه تجدیدپذیر، مدیریت شبکه هوشمند و استانداردهای ESG',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز انرژی و محیط زیست، توازن تولید انرژی پاک، ذخیره‌سازی باتری و کاهش ردپای کربن پروژه شما را رهبری می‌کنم.',
        deliverablesFa: ['طرح فنی شبکه میکروگرید و خورشیدی', 'گزارش ارزیابی اثرات زیست‌محیطی و کربن'],
        artifacts: [{ name: 'microgrid-capacity-plan.pdf', type: 'Energy Spec', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس نرم‌افزار شبکه هوشمند (Smart Grid) و مدیریت باتری (BMS)',
        roleTitleEn: 'Smart Grid & BMS Algorithms Engineer',
        currentTaskFa: 'توسعه الگوریتم‌های توزیع بهینه بار و پیش‌بینی تولید نیروگاه خورشیدی',
        spokenExplanationFa:
          'من پتروس هستم؛ الگوریتم‌های کنترل شارژ/دشارژ باتری‌های صنعتی و تله‌متری لحظه‌ای شبکه برق را برنامه‌نویسی می‌کنم.',
        deliverablesFa: ['هسته نرم‌افزاری مدیریت انرژی (EMS)', 'سرویس پیش‌بینی تولید انرژی با هوش مصنوعی'],
        artifacts: [{ name: 'grid-load-balancer.ts', type: 'EMS Engine', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح داشبوردهای پایش انرژی و زیست‌محیطی',
        roleTitleEn: 'Energy Telemetry & ESG Interface Designer',
        currentTaskFa: 'طراحی نقشه‌های جریان توان، وضعیت نیروگاه‌ها و گزارش‌های بصری کربن',
        spokenExplanationFa:
          'من آریا هستم؛ جریان پیچیده تولید و مصرف انرژی و شاخص‌های زیست‌محیطی را به داشبوردهای شفاف و قابل کنترل تبدیل می‌کنم.',
        deliverablesFa: ['داشبورد کنترل اتاق فرمان انرژی', 'اپلیکیشن پایش مصرف انرژی مشترکین'],
        artifacts: [{ name: 'smart-grid-scada-ui.tsx', type: 'Grid UI', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'تحلیلگر بازار برق، اعتبار کربن و اقتصاد انرژی',
        roleTitleEn: 'Energy Market & Carbon Credit Economist',
        currentTaskFa: 'محاسبه نرخ بازگشت سرمایه (ROI) نیروگاه و معاملات گواهی صرفه‌جویی کربن',
        spokenExplanationFa:
          'من کیان هستم؛ مدل مالی فروش برق، قراردادهای خرید تضمینی (PPA) و درآمدزایی از اعتبار کربن را تدوین می‌کنم.',
        deliverablesFa: ['مدل مالی ۲۰ ساله نیروگاه (LCOE)', 'استراتژی تجاری‌سازی اعتبار کربن'],
        artifacts: [{ name: 'lcoe-financial-model.csv', type: 'Energy Finance', status: 'completed' }],
      },
    },
  },

  finance: {
    id: 'finance',
    indexNumber: 8,
    shortTitleFa: '۸. اتاق فین‌تک و بلاکچین',
    roomRoutePath: '#/room/finance',
    toolsSummaryFa: [
      'زنجیره بلوک‌های هولوگرافیک بلاکچین',
      'نمودار سه‌بعدی کندل‌استیک معاملاتی',
      'گره سخت‌افزاری رمزنگاری (HSM)',
      'ترمینال‌های کوانت چهارمانیتوره روی میزها',
    ],
    titleFa: 'مالی و بلاکچین (مرکز مهندسی فین‌تک، پرداخت و وب۳)',
    titleEn: 'Finance & Blockchain — Quantitative FinTech Hub',
    subtitleFa: 'پرداخت الکترونیک، بانکداری دیجیتال، قراردادهای هوشمند و تحلیل الگوریتمی',
    descriptionFa:
      'دفتر فوق‌پیشرفته فناوری‌های مالی و بلاکچین مجهز به ایستگاه‌های تحلیل کوانتومی، امنیت رمزنگاری و پایش تراکنش‌ها.',
    version: 'v2.5.0',
    packageSizeMb: 45.0,
    accentHex: 0x00f0ff,
    secondaryHex: 0xf59e0b,
    floorHex: 0x050b18,
    wallHex: 0x091326,
    screenHeaderEn: 'QUANTUM FINTECH & BLOCKCHAIN OPERATIONS // ZERO-LATENCY LEDGER',
    screenSubEn: 'SMART CONTRACTS · LIQUIDITY ENGINE · ZK-ROLLUP SECURITY · RISK MATRIX',
    architectureHighlightsFa: [
      'میز سرپرست معماری فین‌تک و امنیت تراکنش‌ها',
      'نمایشگرهای دفترکل توزیع‌شده، عمق بازار و امنیت رمزنگاری',
      'ایستگاه‌های ممیزی قرارداد هوشمند و مدیریت ریسک مالی',
    ],
    equipmentProps: [
      {
        url: '/models/rolex.glb',
        height: 0.66,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'نماد مهندسی دقیق زمانی و دارایی‌های دیجیتال',
      },
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.96,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'گره سخت‌افزاری اعتبارسنجی رمزنگاری (HSM)',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'معمار ارشد فین‌تک و سرپرست سیستم‌های مالی',
        roleTitleEn: 'Chief FinTech & Blockchain Architect',
        currentTaskFa: 'طراحی معماری تسویه حساب آنی، امنیت کیف پول و انطباق با قوانین مالی',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز مالی و بلاکچین، معماری امن تراکنش‌ها، شفافیت مالی و هماهنگی بین تیم قرارداد هوشمند و مدیریت ریسک را بر عهده دارم.',
        deliverablesFa: ['معماری هسته پرداخت و دفترکل (Ledger)', 'پروتکل امنیتی چندامضایی (Multi-Sig)'],
        artifacts: [{ name: 'fintech-ledger-spec.pdf', type: 'Ledger Architecture', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس ارشد قراردادهای هوشمند و موتور معاملاتی',
        roleTitleEn: 'Smart Contract & Matching Engine Lead',
        currentTaskFa: 'توسعه و ممیزی امنیتی قراردادهای هوشمند و موتور تطبیق سفارشات با تأخیر زیر میلی‌ثانیه',
        spokenExplanationFa:
          'من پتروس هستم؛ کدهای قرارداد هوشمند، درگاه‌های پرداخت و تست‌های امنیتی جلوگیری از نفوذ را پیاده‌سازی می‌کنم.',
        deliverablesFa: ['قراردادهای هوشمند ممیزی‌شده', 'APIهای تسویه و کیف پول غیرحضانتی'],
        artifacts: [{ name: 'vault-settlement.sol', type: 'Smart Contract', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح رابط کاربری تریدینگ، کیف پول و نئوبانک',
        roleTitleEn: 'FinTech & Trading Terminal UX Lead',
        currentTaskFa: 'طراحی تجربه کاربری ساده و شفاف برای انتقال دارایی و نمودارهای مالی زنده',
        spokenExplanationFa:
          'من آریا هستم؛ رابط کاربری کیف پول و داشبورد مالی را طوری طراحی می‌کنم که کاربر با اطمینان و شفافیت کامل تراکنش‌هایش را مدیریت کند.',
        deliverablesFa: ['رابط کاربری کیف پول و درگاه پرداخت', 'ترمینال نمودارهای تحلیلی دارایی'],
        artifacts: [{ name: 'wallet-glass-terminal.tsx', type: 'FinTech UI', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'تحلیلگر کوانت، مدیریت ریسک و توکنومیکس',
        roleTitleEn: 'Quantitative Risk & Tokenomics Strategist',
        currentTaskFa: 'مدل‌سازی نقدینگی، کارمزدها، کنترل ریسک و رشد کاربران پلتفرم مالی',
        spokenExplanationFa:
          'من کیان هستم؛ تعادل اقتصادی پلتفرم، مدل کارمزد رقابتی و استراتژی جذب نقدینگی و کاربران سازمانی را تحلیل می‌کنم.',
        deliverablesFa: ['مدل اقتصادی و نقدینگی پلتفرم', 'گزارش تحلیل ریسک و استرس‌تست مالی'],
        artifacts: [{ name: 'liquidity-risk-matrix.csv', type: 'Quant Model', status: 'completed' }],
      },
    },
  },

  construction: {
    id: 'construction',
    indexNumber: 9,
    shortTitleFa: '۹. اتاق ساختمان و عمران',
    roomRoutePath: '#/room/construction',
    toolsSummaryFa: [
      'میز ماکت شهری و برج‌های هوشمند',
      'جرثقیل برجی (Tower Crane) مهندسی سازه',
      'دوربین نقشه‌برداری لیزری تئودولیت',
      'رول‌های نقشه معماری و ایستگاه‌های BIM',
    ],
    titleFa: 'ساختمان و مهندسی عمران (استودیوی معماری، BIM و شهرسازی)',
    titleEn: 'Construction & Engineering — Architectural BIM Studio',
    subtitleFa: 'طراحی معماری، مدل‌سازی اطلاعات ساختمان (BIM)، مهندسی سازه و املاک هوشمند',
    descriptionFa:
      'استودیوی مهندسی عمران و معماری مجهز به ماکت‌های برج‌های مدرن، ایستگاه‌های CAD/BIM و تحلیل سازه.',
    version: 'v2.1.3',
    packageSizeMb: 49.8,
    accentHex: 0xf59e0b,
    secondaryHex: 0x38bdf8,
    floorHex: 0x0a0e17,
    wallHex: 0x121824,
    screenHeaderEn: 'ARCHITECTURAL ENGINEERING & BIM STUDIO // STRUCTURAL CAD',
    screenSubEn: 'BIM LEVEL-3 · SEISMIC SIMULATION · SMART BUILDING BMS · PROPTECH',
    architectureHighlightsFa: [
      'میز سرپرست مهندسی معماری و مدیریت پروژه ساخت',
      'ماکت‌های سه‌بعدی برج‌های اداری و مسکونی در صحنه',
      'نمایشگرهای نقشه‌های سازه، تحلیل زلزله و زمان‌بندی اجرا',
    ],
    equipmentProps: [
      {
        url: '/models/campus/office-tower.glb',
        height: 1.32,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.35,
        labelFa: 'ماکت معماری برج هوشمند اداری-تجاری',
      },
      {
        url: '/models/campus/monolith-office-tower.glb',
        height: 1.38,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.35,
        labelFa: 'مدل سازه‌ای مونولیت با نمای شیشه‌ای دوجداره',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'معمار ارشد و مدیر طرح‌های مهندسی و ساخت',
        roleTitleEn: 'Principal Architect & Construction Director',
        currentTaskFa: 'هماهنگی فازهای طراحی معماری، محاسبات سازه و مدیریت پیمانکاران',
        spokenExplanationFa:
          'من لایا هستم؛ در استودیوی ساختمان و مهندسی عمران، یکپارچگی طرح معماری، ایمنی سازه و زمان‌بندی اجرای پروژه شما را هدایت می‌کنم.',
        deliverablesFa: ['دفترچه نقشه‌های معماری الف و فاز ۲', 'برنامه زمان‌بندی و کنترل پروژه (MSP/Primavera)'],
        artifacts: [{ name: 'architectural-masterplan.pdf', type: 'BIM Masterplan', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس محاسب سازه، BIM و هوشمندسازی ساختمان (BMS)',
        roleTitleEn: 'Structural BIM & Smart Building Engineer',
        currentTaskFa: 'تحلیل بارگذاری سازه، تشخیص تداخل تاسیسات (Clash Detection) و سیستم‌های هوشمند',
        spokenExplanationFa:
          'من پتروس هستم؛ مدل‌های اطلاعات ساختمان (BIM)، محاسبات مقاومت سازه و زیرساخت هوشمندسازی برج را پیاده‌سازی می‌کنم.',
        deliverablesFa: ['مدل یکپارچه سازه و تاسیسات (MEP/BIM)', 'پلتفرم نرم‌افزاری مدیریت ساختمان'],
        artifacts: [{ name: 'structural-load-analysis.ifc', type: 'BIM Model', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح معماری داخلی، نما و تورهای واقعیت مجازی (VR)',
        roleTitleEn: 'Interior Architecture & 3D Visualization Lead',
        currentTaskFa: 'طراحی پلان‌های داخلی، نورپردازی طبیعی و بازدید سه‌بعدی آنلاین املاک',
        spokenExplanationFa:
          'من آریا هستم؛ فضاهای داخلی، متریال‌های نما و تجربه بازدید سه‌بعدی تعاملی برای خریداران و کارفرمایان را طراحی می‌کنم.',
        deliverablesFa: ['رندرهای معماری و تور ۳۶۰ درجه', 'دفترچه جزئیات اجرایی و متریال داخلی'],
        artifacts: [{ name: 'interior-material-board.pdf', type: 'Interior Spec', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'متخصص اقتصاد مهندسی، متره و برآورد و فروش املاک (PropTech)',
        roleTitleEn: 'Construction Economist & PropTech Strategist',
        currentTaskFa: 'برآورد دقیق هزینه‌های ساخت، تحلیل توجیه اقتصادی و پلتفرم فروش/پیش‌فروش',
        spokenExplanationFa:
          'من کیان هستم؛ جدول متره و برآورد، جریان نقدینگی ساخت و استراتژی پیش‌فروش و سرمایه‌گذاری ملکی را مدیریت می‌کنم.',
        deliverablesFa: ['گزارش توجیه فنی و اقتصادی (Feasibility)', 'مدل مالی پیش‌فروش و بازگشت سرمایه'],
        artifacts: [{ name: 'construction-boq-estimate.xlsx', type: 'BOQ Estimate', status: 'completed' }],
      },
    },
  },

  commerce: {
    id: 'commerce',
    indexNumber: 10,
    shortTitleFa: '۱۰. اتاق تجارت و لجستیک',
    roomRoutePath: '#/room/commerce',
    toolsSummaryFa: [
      'ناوگان حمل‌ونقل و توزیع هوشمند',
      'خط سورتینگ و بسته‌بندی خودکار مرسولات',
      'قفسه‌های هوشمند انبارداری (WMS)',
      'اسکنرهای RFID و بارکد روی میزها',
    ],
    titleFa: 'تجارت و لجستیک (مرکز تجارت الکترونیک و زنجیره تامین هوشمند)',
    titleEn: 'Commerce & Logistics — E-Commerce & Supply Chain Hub',
    subtitleFa: 'فروشگاه‌های آنلاین نسل جدید، انبارداری هوشمند، ناوگان توزیع و تجربه خرید فضایی',
    descriptionFa:
      'مرکز عملیات تجارت الکترونیک و لجستیک مجهز به ناوگان حمل‌ونقل، سیستم‌های بسته‌بندی هوشمند و ایستگاه‌های مدیریت سفارشات.',
    version: 'v2.3.2',
    packageSizeMb: 44.1,
    accentHex: 0x38bdf8,
    secondaryHex: 0xf97316,
    floorHex: 0x070d19,
    wallHex: 0x0e1729,
    screenHeaderEn: 'GLOBAL COMMERCE & AUTONOMOUS LOGISTICS HUB // OMNICHANNEL',
    screenSubEn: 'REALTIME INVENTORY · ROUTE OPTIMIZATION · SMART FULFILLMENT · HIGH CONVERSION',
    architectureHighlightsFa: [
      'میز فرماندهی عملیات تجارت الکترونیک و زنجیره تامین',
      'مدل ناوگان لجستیک و واحدهای بسته‌بندی هوشمند در صحنه',
      'نمایشگرهای ردیابی مرسولات، موجودی انبار و نرخ تبدیل فروش',
    ],
    equipmentProps: [
      {
        url: '/models/commerce/delivery-logistics-truck.glb',
        height: 0.96,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.5,
        labelFa: 'واحد ناوگان توزیع و لجستیک هوشمند',
      },
      {
        url: '/models/commerce/shipping-box-animated.glb',
        height: 0.66,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.45,
        labelFa: 'سیستم بسته‌بندی و پردازش سفارش خودکار',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مدیر ارشد عملیات تجارت الکترونیک و لجستیک',
        roleTitleEn: 'Chief Commerce & Fulfillment Architect',
        currentTaskFa: 'هماهنگی زنجیره تامین، تجربه خرید مشتری و بهینه‌سازی زمان تحویل سفارشات',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز تجارت و لجستیک، از لحظه ورود مشتری به فروشگاه تا پردازش انبار و تحویل سریع سفارش را یکپارچه و هدایت می‌کنم.',
        deliverablesFa: ['معماری جامع پلتفرم فروشگاهی و انبارداری', 'استاندارد سطح خدمات لجستیک (SLA)'],
        artifacts: [{ name: 'omnichannel-commerce-plan.pdf', type: 'Commerce Blueprint', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس سیستم‌های مدیریت انبار (WMS)، سبد خرید و مسیریابی',
        roleTitleEn: 'WMS, Checkout & Route Optimization Engineer',
        currentTaskFa: 'توسعه موتور موجودی بلادرنگ، تسویه حساب سریع و الگوریتم مسیریابی ناوگان',
        spokenExplanationFa:
          'من پتروس هستم؛ زیرساخت فنی فروشگاه، اتصال درگاه‌ها، همگام‌سازی انبار و الگوریتم کوتاه‌ترین مسیر ارسال را کدنویسی می‌کنم.',
        deliverablesFa: ['موتور مدیریت سفارشات و انبار (OMS/WMS)', 'API مسیریابی هوشمند توزیع'],
        artifacts: [{ name: 'fulfillment-oms-engine.ts', type: 'OMS Core', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح ارشد تجربه خرید (Storefront UX) و ویترین سه‌بعدی',
        roleTitleEn: 'Lead E-Commerce Storefront & 3D Product Designer',
        currentTaskFa: 'طراحی صفحات محصول با نرخ تبدیل بالا، بررسی سه‌بعدی کالا و فرآیند خرید یک‌کلیکی',
        spokenExplanationFa:
          'من آریا هستم؛ ویترین فروشگاه آنلاین شما را با زیبایی خیره‌کننده و فرآیند خرید بدون اصطکاک برای موبایل و دسکتاپ طراحی می‌کنم.',
        deliverablesFa: ['رابط کاربری فروشگاه و سبد خرید سریع', 'نمایشگر تعاملی محصولات'],
        artifacts: [{ name: 'high-conversion-storefront.tsx', type: 'Storefront UI', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'استراتژیست رشد فروش، قیمت‌گذاری پویا و وفاداری مشتری',
        roleTitleEn: 'E-Commerce Growth & Retention Strategist',
        currentTaskFa: 'بهینه‌سازی نرخ تبدیل (CRO)، میانگین ارزش سبد خرید (AOV) و بازگشت مشتری',
        spokenExplanationFa:
          'من کیان هستم؛ کمپین‌های فروش، سیستم باشگاه مشتریان و تحلیل سودآوری هر دسته کالایی را مدیریت می‌کنم.',
        deliverablesFa: ['استراتژی افزایش نرخ تبدیل (CRO)', 'برنامه وفاداری و بازاریابی بازگشتی'],
        artifacts: [{ name: 'unit-economics-cro.csv', type: 'Commerce Metrics', status: 'completed' }],
      },
    },
  },

  education: {
    id: 'education',
    indexNumber: 11,
    shortTitleFa: '۱۱. اتاق آموزش هوشمند',
    roomRoutePath: '#/room/education',
    toolsSummaryFa: [
      'افلاک‌نما و مدل اتمی دانش سه‌بعدی',
      'برد هوشمند تعاملی ساختار دوره‌ها',
      'نمونه شبیه‌سازی اپتیک و فیزیک آموزشی',
      'هدست‌های واقعیت ترکیبی (XR) روی میزها',
    ],
    titleFa: 'آموزش و یادگیری (مرکز فناوری آموزشی و آکادمی هوشمند)',
    titleEn: 'Education & Training — Modern Learning & EdTech Center',
    subtitleFa: 'پلتفرم‌های یادگیری تطبیقی، تولید محتوای آموزشی تعاملی و شبیه‌سازهای مهارتی',
    descriptionFa:
      'مرکز پژوهش و تولید فناوری‌های آموزشی (EdTech) مجهز به ایستگاه‌های طراحی برنامه درسی، آزمایشگاه تعاملی و دستیاران آموزشی هوشمند.',
    version: 'v1.9.8',
    packageSizeMb: 41.0,
    accentHex: 0x60a5fa,
    secondaryHex: 0x34d399,
    floorHex: 0x081020,
    wallHex: 0x0f1a2e,
    screenHeaderEn: 'ADAPTIVE EDTECH & INTERACTIVE LEARNING LAB // KNOWLEDGE GRAPH',
    screenSubEn: 'ADAPTIVE CURRICULUM · SKILL ANALYTICS · INTERACTIVE SIMULATIONS · LMS CORE',
    architectureHighlightsFa: [
      'میز سرپرست آموزشی و معمار سیستم‌های یادگیری',
      'ایستگاه‌های تولید محتوای تعاملی، سنجش مهارت و شبیه‌سازی علمی',
      'نمایشگرهای گراف دانش و پیشرفت شخصی‌سازی‌شده دانشجویان',
    ],
    equipmentProps: [
      {
        url: '/models/campus/campus-map-board.glb',
        height: 1.08,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.4,
        labelFa: 'برد تعاملی ساختار دوره‌ها و نقشه مهارت',
      },
      {
        url: '/models/DiffuseTransmissionTeacup.glb',
        height: 0.62,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'نمونه شبیه‌سازی اپتیک و فیزیک آموزشی',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مدیر ارشد آموزش و معمار پداگوژی دیجیتال',
        roleTitleEn: 'Chief Learning Officer & Curriculum Architect',
        currentTaskFa: 'طراحی مسیر یادگیری تطبیقی، سیلابس دوره‌ها و استانداردهای سنجش مهارت',
        spokenExplanationFa:
          'من لایا هستم؛ در مرکز آموزش و یادگیری، ساختار علمی دوره‌ها، تجربه یادگیری تعاملی و اثربخشی آموزشی پلتفرم شما را هدایت می‌کنم.',
        deliverablesFa: ['معماری مسیر یادگیری و گراف مهارت‌ها', 'استاندارد ارزیابی و گواهینامه دیجیتال'],
        artifacts: [{ name: 'adaptive-curriculum-graph.pdf', type: 'Curriculum Spec', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس پلتفرم LMS، کلاس‌های زنده و موتور تطبیقی',
        roleTitleEn: 'LMS Platform & Adaptive Learning Engineer',
        currentTaskFa: 'توسعه سیستم مدیریت یادگیری، آزمون‌های هوشمند و محیط تمرین تعاملی',
        spokenExplanationFa:
          'من پتروس هستم؛ زیرساخت فنی پلتفرم آموزشی، پخش امن ویدیوهای درسی و موتور شخصی‌سازی تمرین‌ها را کدنویسی می‌کنم.',
        deliverablesFa: ['هسته سیستم مدیریت یادگیری (LMS)', 'موتور سنجش و تمرین تعاملی'],
        artifacts: [{ name: 'adaptive-lms-engine.ts', type: 'LMS Core', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح تجربه یادگیری (LXD) و شبیه‌سازهای تعاملی',
        roleTitleEn: 'Learning Experience (LX) & Gamification Designer',
        currentTaskFa: 'طراحی محیط کاربری جذاب، گیمیفیکیشن اصولی و شبیه‌سازهای بصری مفاهیم',
        spokenExplanationFa:
          'من آریا هستم؛ مفاهیم آموزشی را با طراحی بصری تمیز و تعاملی به تجربه‌ای لذت‌بخش و ماندگار برای یادگیرندگان تبدیل می‌کنم.',
        deliverablesFa: ['رابط کاربری کلاس تعاملی و پنل دانشجو', 'سیستم پیشرفت و نشان‌های مهارتی'],
        artifacts: [{ name: 'interactive-classroom-ui.tsx', type: 'EdTech UI', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'تحلیلگر پیشرفت تحصیلی و استراتژیست رشد آکادمی',
        roleTitleEn: 'Learning Analytics & EdTech Growth Lead',
        currentTaskFa: 'تحلیل نرخ تکمیل دوره‌ها (Completion Rate) و توسعه بازار B2C و سازمانی (B2B)',
        spokenExplanationFa:
          'من کیان هستم؛ داده‌های یادگیری دانشجویان را برای افزایش نرخ اتمام دوره‌ها و رشد ثبت‌نام آکادمی تحلیل می‌کنم.',
        deliverablesFa: ['گزارش تحلیل نگهداشت و موفقیت دانشجویان', 'مدل اشتراک آموزشی و فروش سازمانی'],
        artifacts: [{ name: 'cohort-completion-metrics.csv', type: 'EdTech Analytics', status: 'completed' }],
      },
    },
  },

  robotics: {
    id: 'robotics',
    indexNumber: 12,
    shortTitleFa: '۱۲. اتاق هوش مصنوعی و رباتیک',
    roomRoutePath: '#/room/robotics',
    toolsSummaryFa: [
      'ربات انسان‌نمای خودمختار (ROS-2)',
      'گنبد اسکنر لیزری لیدار و بینایی ماشین',
      'سلول تست مکاترونیک دو بازویی',
      'کنترلرهای سروو و اسیلوسکوپ روی میزها',
    ],
    titleFa: 'هوش مصنوعی و رباتیک (آزمایشگاه ربات‌های انسان‌نما و اتوماسیون)',
    titleEn: 'AI & Robotics — Humanoid & Autonomous Systems Lab',
    subtitleFa: 'ربات‌های انسان‌نما، بینایی ماشین، کنترل حرکتی عصبی و ایجنت‌های خودمختار',
    descriptionFa:
      'آزمایشگاه پیشرفته هوش مصنوعی و رباتیک مجهز به واحدهای رباتیک، سنسورهای لیدار و اپتیکی و ایستگاه‌های آموزش مدل‌های حرکتی.',
    version: 'v2.6.0',
    packageSizeMb: 52.0,
    accentHex: 0x00f0ff,
    secondaryHex: 0x818cf8,
    floorHex: 0x050a14,
    wallHex: 0x0a1222,
    screenHeaderEn: 'HUMANOID ROBOTICS & FOUNDATION AI LAB // KINEMATICS & SLAM',
    screenSubEn: 'INVERSE KINEMATICS · COMPUTER VISION · REINFORCEMENT LEARNING · ROS-2 CORE',
    architectureHighlightsFa: [
      'میز فرماندهی ارکستراسیون هوش مصنوعی و رباتیک (لایا)',
      'واحد رباتیک اکسپرسیو و سنسورهای بینایی ماشین در صحنه آزمایشگاه',
      'نمایشگرهای سینماتیک معکوس، SLAM و آموزش تقویت‌شده (RL)',
    ],
    equipmentProps: [
      {
        url: '/models/RobotExpressive.glb',
        height: 1.15,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'پروتوتایپ ربات خودمختار آزمایشگاهی (ROS-2)',
      },
      {
        url: '/models/research/iridescence-optic-sensor.glb',
        height: 0.96,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.45,
        labelFa: 'آرایه سنسور لیدار و بینایی فضایی ربات',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        roleTitleFa: 'مدیر ارشد تحقیقات هوش مصنوعی و سیستم‌های رباتیک',
        roleTitleEn: 'Chief AI & Robotics Systems Director',
        currentTaskFa: 'هماهنگی بین تیم سخت‌افزار مکاترونیک، مدل‌های زبانی/حرکتی و تست ایمنی ربات‌ها',
        spokenExplanationFa:
          'من لایا هستم؛ در آزمایشگاه هوش مصنوعی و رباتیک، همگام‌سازی مغز محاسباتی هوش مصنوعی با سیستم‌های کنترلی و فیزیکی ربات‌ها را هدایت می‌کنم.',
        deliverablesFa: ['معماری یکپارچه ادراک و عمل ربات (VLA)', 'پروتکل ایمنی و تست عملیاتی ربات'],
        artifacts: [{ name: 'embodied-ai-architecture.pdf', type: 'Robotics Spec', status: 'completed' }],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'مهندس کنترل حرکتی، ROS-2 و یادگیری تقویتی (RL)',
        roleTitleEn: 'Motion Control, ROS-2 & RL Systems Engineer',
        currentTaskFa: 'پیاده‌سازی سینماتیک معکوس، ناوبری خودکار (SLAM) و کنترلرهای تعادل',
        spokenExplanationFa:
          'من پتروس هستم؛ الگوریتم‌های تعادل دینامیکی، بینایی سه‌بعدی و کدهای کنترل بلادرنگ مفاصل ربات را توسعه می‌دهم.',
        deliverablesFa: ['پکیج کنترل حرکتی ROS-2 و SLAM', 'مدل آموزش‌دیده کنترل مفاصل'],
        artifacts: [{ name: 'inverse-kinematics-solver.cpp', type: 'Control Kernel', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'طراح تعامل انسان و ربات (HRI) و کنسول تله‌اپریشن',
        roleTitleEn: 'Human-Robot Interaction (HRI) & Teleop Designer',
        currentTaskFa: 'طراحی رابط‌های کنترلی تله‌اپریشن، نمایشگرهای دید ربات و رفتارهای تعاملی طبیعی',
        spokenExplanationFa:
          'من آریا هستم؛ نحوه تعامل ایمن و طبیعی انسان با ربات و رابط کاربری اتاق کنترل اپراتورها را طراحی می‌کنم.',
        deliverablesFa: ['کنسول بصری تله‌اپریشن و مانیتورینگ ناوگان رباتیک', 'راهنمای استاندارد تعامل HRI'],
        artifacts: [{ name: 'teleop-vision-hud.tsx', type: 'HRI Console', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'استراتژیست استقرار اتوماسیون و بهره‌وری رباتیک (RaaS)',
        roleTitleEn: 'Robotics-as-a-Service (RaaS) & Deployment Lead',
        currentTaskFa: 'تحلیل بازگشت سرمایه جایگزینی اتوماسیون و مدل کسب‌وکار اجاره ربات (RaaS)',
        spokenExplanationFa:
          'من کیان هستم؛ کاربردهای تجاری ربات در صنایع مختلف، هزینه نگهداشت ناوگان و مدل درآمدی RaaS را تدوین می‌کنم.',
        deliverablesFa: ['مدل تجاری Robotics-as-a-Service', 'برنامه استقرار و پشتیبانی ناوگان'],
        artifacts: [{ name: 'raas-deployment-economics.csv', type: 'RaaS Model', status: 'completed' }],
      },
    },
  },

  financial_office: {
    id: 'financial_office',
    indexNumber: 13,
    shortTitleFa: '💰 دفتر مالی (سهراب)',
    roomRoutePath: '#/room/financial_office',
    toolsSummaryFa: [
      'گاوصندوق خزانه‌داری و ستون شمش طلا',
      'هولوگرام سه‌بعدی جریان نقدینگی و کیف پول',
      'مبلمان تشریفاتی دفتر حسابرسی',
      'ترمینال ممیزی تراکنش‌های سهراب',
    ],
    titleFa: 'دفتر مرکزی امور مالی، حسابرسی و کیف پول مشترک',
    titleEn: 'Shared Financial Office & Treasury Ledger',
    subtitleFa: 'مدیریت یکپارچه کیف پول، تراکنش‌های ورودی و خروجی، هزینه‌ها و درآمدهای تمامی استارتاپ‌ها',
    descriptionFa:
      'دفتر اختصاصی و مشترک مالی پتروس با حضور حسابدار ارشد دائمی (سهراب) برای پایش شفاف موجودی کیف پول، تراکنش‌ها و تایید ابزارهای غیررایگان.',
    version: 'v2.4.0',
    packageSizeMb: 34.0,
    accentHex: 0x10b981,
    secondaryHex: 0xf59e0b,
    floorHex: 0x061210,
    wallHex: 0x0b1c18,
    screenHeaderEn: 'PETROS SHARED TREASURY & BLOCKCHAIN AUDIT OFFICE',
    screenSubEn: 'NON-CUSTODIAL WALLET · MULTI-PROJECT LEDGER · EXPENSE & REVENUE AUDIT',
    architectureHighlightsFa: [
      'حضور دائمی حسابدار ارشد (سهراب) در کنسول مرکزی خزانه‌داری',
      'نمایش شفاف تراکنش‌های کیف پول از تاریخ اتصال بدون درخواست کلید خصوصی',
      'تفکیک دقیق هزینه‌ها و درآمدهای هر پروژه استارتاپی',
    ],
    equipmentProps: [
      {
        url: '/models/rolex.glb',
        height: 0.68,
        pos: [-3.8, 0.42, 0.4],
        rotY: 0.45,
        labelFa: 'نماد خزانه‌داری و ممیزی دقیق زمانی تراکنش‌ها',
      },
      {
        url: '/models/GlamVelvetSofa.glb',
        height: 0.72,
        pos: [3.8, 0.42, 0.4],
        rotY: -0.4,
        labelFa: 'نشیمن تشریفاتی دفتر مالی و حسابرسی',
      },
    ],
    agents: {
      laya: {
        agentId: 'laya',
        customNameFa: 'سهراب (حسابدار ارشد)',
        roleTitleFa: 'حسابدار ارشد و خزانه‌دار مرکزی استارتاپ‌های پتروس',
        roleTitleEn: 'Chief Treasury Accountant & Financial Auditor',
        currentTaskFa: 'ثبت و ممیزی لحظه‌ای تراکنش‌های کیف پول، هزینه‌های زیرساخت و درآمد پروژه‌ها',
        spokenExplanationFa:
          'من سهراب هستم، حسابدار دائمی دفتر مالی پتروس. تمامی ورودی‌ها، خروجی‌ها و تراز مالی پروژه‌های استارتاپی شما را از لحظه اتصال کیف پول با شفافیت کامل و بدون دسترسی به کلید خصوصی شما گزارش می‌کنم.',
        deliverablesFa: [
          'صورت وضعیت لحظه‌ای کیف پول و تراکنش‌ها',
          'گزارش تفکیکی هزینه و درآمد هر استارتاپ',
          'کنترل بودجه مدل اجرای رایگان‌محور (Free-First)',
        ],
        artifacts: [
          { name: 'treasury-audit-ledger.csv', type: 'Financial Ledger', status: 'completed' },
          { name: 'project-pnl-statement.pdf', type: 'P&L Statement', status: 'completed' },
        ],
      },
      petros: {
        agentId: 'petros',
        roleTitleFa: 'ممیز فنی تراکنش‌های آن‌چین و امنیت کیف پول',
        roleTitleEn: 'On-Chain Transaction & Security Auditor',
        currentTaskFa: 'بررسی صحت هش تراکنش‌ها و امنیت اتصال غیرحضانتی (Non-Custodial)',
        spokenExplanationFa:
          'من پتروس هستم؛ صحت تراکنش‌های شبکه و امنیت ارتباط کیف پول شما را بدون ذخیره هیچ‌گونه کلید خصوصی پایش می‌کنم.',
        deliverablesFa: ['گزارش تاییدیه تراکنش‌های بلاکچین'],
        artifacts: [{ name: 'onchain-verification.json', type: 'Tx Proof', status: 'completed' }],
      },
      aria: {
        agentId: 'aria',
        roleTitleFa: 'تحلیلگر بصری گزارش‌های مالی و نمودارهای جریان نقدینگی',
        roleTitleEn: 'Financial Reporting & Cashflow Designer',
        currentTaskFa: 'مصورسازی نمودارهای درآمد، هزینه و نرخ سوخت سرمایه (Burn Rate)',
        spokenExplanationFa:
          'من آریا هستم؛ گزارش‌های مالی و جریان نقدینگی استارتاپ‌های شما را به نمودارهای شفاف و قابل فهم تبدیل می‌کنم.',
        deliverablesFa: ['داشبورد جریان نقدینگی (Cashflow)'],
        artifacts: [{ name: 'cashflow-visual-report.pdf', type: 'Visual Report', status: 'completed' }],
      },
      kian: {
        agentId: 'kian',
        roleTitleFa: 'مشاور بهینه‌سازی بودجه و جایگزین‌های رایگان (Free-First)',
        roleTitleEn: 'Cost Optimization & Free-Tier Advisor',
        currentTaskFa: 'پیشنهاد ابزارهای متن‌باز و رایگان به‌جای سرویس‌های اشتراکی پرهزینه',
        spokenExplanationFa:
          'من کیان هستم؛ قبل از هرگونه هزینه برای ابزارهای خارجی، بهترین جایگزین‌های رایگان و متن‌باز را به شما معرفی می‌کنم.',
        deliverablesFa: ['لیست بهینه‌سازی هزینه‌های زیرساخت ابری و هوش مصنوعی'],
        artifacts: [{ name: 'free-first-optimization.pdf', type: 'Cost Audit', status: 'completed' }],
      },
    },
  },
};

export const TWELVE_STARTUP_CATEGORIES: StartupEnvironmentPackage[] = [
  STARTUP_ENVIRONMENT_PACKAGES.software,
  STARTUP_ENVIRONMENT_PACKAGES.medical,
  STARTUP_ENVIRONMENT_PACKAGES.industrial,
  STARTUP_ENVIRONMENT_PACKAGES.entertainment,
  STARTUP_ENVIRONMENT_PACKAGES.biotech,
  STARTUP_ENVIRONMENT_PACKAGES.agriculture,
  STARTUP_ENVIRONMENT_PACKAGES.energy,
  STARTUP_ENVIRONMENT_PACKAGES.finance,
  STARTUP_ENVIRONMENT_PACKAGES.construction,
  STARTUP_ENVIRONMENT_PACKAGES.commerce,
  STARTUP_ENVIRONMENT_PACKAGES.education,
  STARTUP_ENVIRONMENT_PACKAGES.robotics,
];

/**
 * Local Cache Manager for Downloadable 3D Startup Environments
 */
export function getCachedEnvironmentIds(): StartupCategoryId[] {
  if (typeof window === 'undefined') return ['software', 'financial_office'];
  try {
    const raw = window.localStorage.getItem(ENV_CACHE_STORAGE_KEY);
    if (!raw) {
      // Reference environment 'software' and 'financial_office' are pre-installed by default
      const initial: StartupCategoryId[] = ['software', 'financial_office'];
      window.localStorage.setItem(ENV_CACHE_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as StartupCategoryId[];
    }
  } catch {
    // Fallback
  }
  return ['software', 'financial_office'];
}

export function isEnvironmentCached(categoryId: StartupCategoryId): boolean {
  return getCachedEnvironmentIds().includes(categoryId);
}

export function markEnvironmentCached(categoryId: StartupCategoryId): StartupCategoryId[] {
  const current = new Set<StartupCategoryId>(getCachedEnvironmentIds());
  current.add(categoryId);
  const next = Array.from(current);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ENV_CACHE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function clearEnvironmentCache(): StartupCategoryId[] {
  const reset: StartupCategoryId[] = ['software', 'financial_office'];
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(ENV_CACHE_STORAGE_KEY, JSON.stringify(reset));
    } catch {
      // Ignore
    }
  }
  return reset;
}

/**
 * Initial Transparent Wallet & Financial Ledger Data
 */
export const INITIAL_WALLET_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx-101',
    timestamp: '۱۴۰۵/۰۸/۱۸ - ۱۰:۱۵',
    type: 'incoming',
    titleFa: 'شارژ اولیه خزانه استارتاپ (واریز مستقیم کیف پول)',
    startupCategoryFa: 'خزانه مرکزی پتروس',
    amountUsd: 4500.0,
    txHash: '0x8a94...3e21',
    status: 'confirmed',
  },
  {
    id: 'tx-102',
    timestamp: '۱۴۰۵/۰۸/۱۸ - ۱۴:۴۰',
    type: 'revenue',
    titleFa: 'درآمد پیش‌فروش اشتراک اولیه محصول نرم‌افزاری',
    startupCategoryFa: 'نرم‌افزار و فناوری',
    amountUsd: 1280.0,
    txHash: '0x4f12...9c08',
    status: 'confirmed',
  },
  {
    id: 'tx-103',
    timestamp: '۱۴۰۵/۰۸/۱۹ - ۰۹:۲۰',
    type: 'expense',
    titleFa: 'ثبت دامنه بین‌المللی و گواهی امنیتی SSL اختصاصی',
    startupCategoryFa: 'نرم‌افزار و فناوری',
    amountUsd: -48.5,
    txHash: '0x2b77...11a4',
    status: 'confirmed',
  },
  {
    id: 'tx-104',
    timestamp: '۱۴۰۵/۰۸/۱۹ - ۱۶:۰۵',
    type: 'revenue',
    titleFa: 'تسویه درگاه فروش آنلاین (تجارت و لجستیک)',
    startupCategoryFa: 'تجارت و لجستیک',
    amountUsd: 890.0,
    txHash: '0x9d31...77e2',
    status: 'confirmed',
  },
];

/**
 * Free-First Execution Model & Optional Paid Tool Authorizations
 */
export const INITIAL_TOOL_APPROVALS: PaidToolApprovalItem[] = [
  {
    id: 'tool-free-1',
    toolName: 'Petros Open-Source Core & Local WebGL Engine',
    provider: 'Petros Ecosystem (Open-Source)',
    reasonFa: 'موتور اصلی پردازش، معماری سه‌بعدی و تولید کد استارتاپ',
    benefitFa: 'کاملاً رایگان، بدون محدودیت و فعال به‌صورت پیش‌فرض',
    costLabel: 'رایگان ($0 / ماه)',
    freeAlternativeFa: 'در حال استفاده (پیش‌فرض رایگان)',
    status: 'free_active',
  },
  {
    id: 'tool-free-2',
    toolName: 'PostgreSQL + Drizzle ORM + Redis Community',
    provider: 'Open-Source Cloud Stack',
    reasonFa: 'پایگاه داده رابطه‌ای و کشینگ سریع برای استارتاپ شما',
    benefitFa: 'استفاده از نسخه متن‌باز بدون هزینه لایسنس',
    costLabel: 'رایگان ($0 / ماه)',
    freeAlternativeFa: 'در حال استفاده (پیش‌فرض رایگان)',
    status: 'free_active',
  },
  {
    id: 'tool-paid-1',
    toolName: 'Dedicated High-Memory GPU Cluster (Enterprise Tier)',
    provider: 'Cloud Compute Provider',
    reasonFa: 'پیشنهاد شده برای رندرینگ سنگین یا آموزش مدل‌های اختصاصی بزرگ',
    benefitFa: 'افزایش ۳.۵ برابری سرعت پردازش موازی در ترافیک‌های بالای ۱۰۰ هزار کاربر',
    costLabel: '$29 / ماه (نیازمند تایید صریح شما)',
    freeAlternativeFa: 'کلاستر اشتراکی رایگان پتروس (فعال در حال حاضر)',
    status: 'pending_approval',
  },
  {
    id: 'tool-paid-2',
    toolName: 'Global SMS & WhatsApp OTP Verification Gateway',
    provider: 'Twilio / Enterprise Messaging',
    reasonFa: 'ارسال پیامک تایید هویت دو مرحله‌ای به شماره‌های بین‌المللی',
    benefitFa: 'نرخ تحویل ۹۹.۹٪ پیامک‌های احراز هویت در ۱۸۰ کشور',
    costLabel: '$0.008 / پیامک (نیازمند تایید صریح شما)',
    freeAlternativeFa: 'احراز هویت ایمیلی و OAuth رایگان گوگل (فعال در حال حاضر)',
    status: 'pending_approval',
  },
];
