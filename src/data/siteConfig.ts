export type PlatformType = 'android' | 'ios' | 'web';

export type ServiceSlug =
  | 'tech-training-consulting'
  | 'product-design'
  | 'build-applications'
  | 'redesign-applications';

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  techStack: string[];
  process: { step: string; title: string; detail: string }[];
  metricsHighlight: string;
  /** Indonesian translation used by the ID/EN toggle on the service detail page. */
  id: ServiceTranslation;
}

export interface ServiceTranslation {
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  process: { title: string; detail: string }[];
  metricsHighlight: string;
}

export type PortfolioCategory =
  | 'Mobile App'
  | 'Web Platform'
  | 'UI/UX Design'
  | 'Enterprise & AI';

export interface PortfolioProject {
  id: string;
  slug: string;
  clientName: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  tags: string[];
  platforms: PlatformType[];
  image?: string;
  visualVariant?: 'edutech' | 'analytics' | 'landing';
  liveUrl?: string;
  year: string;
  industry: string;
  impactMetric: string;
  overview: string;
  challenge: string;
  solution: string;
  outcomes: string[];
  techStack: string[];
  serviceSlug: ServiceSlug;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  initials: string;
  accentBg: string;
}

export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  discipline: string;
  initials: string;
  experience: string;
}

/**
 * CENTRALIZED COMPANY CONFIGURATION
 * Edit these values anytime to update Digilab by Haltev's real office address,
 * WhatsApp number, email, and social media links across the entire site.
 */
export const SITE_CONFIG = {
  brandName: 'Digilab by Haltev',
  brandShort: 'Digilab',
  brandSub: 'by Haltev',
  logoSrc: '/assets/aistudio/haltev_55282220.png',
  tagline:
    "We train your team and build the digital products your business needs",
  heroDescription:
    "Haltev helps companies grow with technology. We run practical IT training, give honest technology advice, and design, build, or redesign apps and websites that people enjoy using.",
  footerStatement:
    "We want every client to succeed for the long run, through good training, honest advice, and digital products that truly work.",
  contact: {
    hqTitle: 'HQ - Jakarta Selatan',
    addressLine1: 'Jl. Kemang Raya No. 48, Bangka,',
    addressLine2: 'Kec. Mampang Prapatan, Kota Jakarta Selatan,',
    addressLine3: 'Daerah Khusus Ibukota Jakarta 12730',
    phoneDisplay: '+62 21 - 5550 1920',
    whatsappNumber: '6281200001920',
    whatsappPrefill:
      'Halo Digilab by Haltev, saya tertarik berdiskusi mengenai pengembangan produk digital.',
    email: 'hello@digilab.haltev.id',
  },
  social: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    medium: 'https://medium.com',
  },
  copyrightYear: '2026',
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "tech-training-consulting",
    title: "IT Training & Tech Consulting",
    shortTitle: "IT Training & Consulting",
    summary: "Our main service. We train your team with hands-on IT classes and help you choose the right technology for your business.",
    description: "Haltev started as an IT training and consulting company, and it is still what we do best. We teach individuals and company teams through real projects, not just theory. We also sit down with your leaders to plan systems, choose the right tools, and start using AI the right way.",
    deliverables: [
      "IT training and bootcamps for your team",
      "Advice on technology and system design",
      "Step-by-step digital transformation plans",
      "AI workshops for your business",
    ],
    techStack: ["Web & Mobile Development", "Cloud & DevOps", "Data & AI", "UI/UX", "Agile Delivery"],
    process: [
      {
        step: "01",
        title: "Understand your needs",
        detail: "We learn what your team can already do and where your business wants to go.",
      },
      {
        step: "02",
        title: "Plan the program",
        detail: "We design the classes or advice sessions around your real, day-to-day work.",
      },
      {
        step: "03",
        title: "Learn by doing",
        detail: "Live classes, guided practice, mentoring, and focused consulting sessions.",
      },
      {
        step: "04",
        title: "Review and next steps",
        detail: "We check progress, hand out certificates, and plan what comes next.",
      },
    ],
    metricsHighlight: "Hands-on training led by people who work in the industry every day.",
    id: {
      title: "Pelatihan IT & Konsultasi Teknologi",
      shortTitle: "Pelatihan IT & Konsultasi",
      summary: "Layanan utama kami. Kami melatih tim Anda lewat kelas IT yang praktis dan membantu memilih teknologi yang tepat untuk bisnis Anda.",
      description: "Haltev berawal sebagai perusahaan pelatihan IT dan konsultasi, dan sampai sekarang itulah keahlian utama kami. Kami mengajar individu maupun tim perusahaan lewat proyek nyata, bukan sekadar teori. Kami juga duduk bersama pimpinan Anda untuk merencanakan sistem, memilih alat yang tepat, dan mulai memakai AI dengan benar.",
      deliverables: [
        "Pelatihan IT dan bootcamp untuk tim Anda",
        "Saran teknologi dan rancangan sistem",
        "Rencana transformasi digital langkah demi langkah",
        "Workshop AI untuk bisnis Anda",
      ],
      process: [
        {
          title: "Memahami kebutuhan",
          detail: "Kami mempelajari kemampuan tim Anda saat ini dan arah tujuan bisnis Anda.",
        },
        {
          title: "Menyusun program",
          detail: "Kami merancang kelas atau sesi konsultasi sesuai pekerjaan Anda sehari-hari.",
        },
        {
          title: "Belajar sambil praktik",
          detail: "Kelas langsung, praktik terbimbing, mentoring, dan sesi konsultasi yang terfokus.",
        },
        {
          title: "Evaluasi dan langkah lanjut",
          detail: "Kami cek perkembangannya, memberikan sertifikat, dan merencanakan langkah berikutnya.",
        },
      ],
      metricsHighlight: "Pelatihan praktis yang dipandu langsung oleh praktisi industri.",
    },
  },
  {
    slug: "product-design",
    title: "Product Design (UI/UX)",
    shortTitle: "Product Design (UI/UX)",
    summary: "We design apps and websites that look good and are easy to use, so your customers enjoy every step.",
    description: "We start by talking to your users and understanding your goals. Then we map out each step, sketch the screens, and turn them into a clickable design in Figma. Before anything is built, we test it with real people, so your developers receive a design that already works.",
    deliverables: [
      "User research and goal setting",
      "User flows and wireframes",
      "Clickable prototypes and design systems",
      "User testing and ready-to-build design files",
    ],
    techStack: ["Figma", "Design Tokens", "Storybook", "Maze", "WCAG AA"],
    process: [
      {
        step: "01",
        title: "Understand the goals",
        detail: "We talk with your team, study competitors, and agree on what success looks like.",
      },
      {
        step: "02",
        title: "Map the journey",
        detail: "We plan every step users take, including the tricky cases, before adding visuals.",
      },
      {
        step: "03",
        title: "Design the look",
        detail: "Consistent colors, fonts, and components that are easy for everyone to read.",
      },
      {
        step: "04",
        title: "Test and hand over",
        detail: "We test with real users and give developers clear, ready-to-use designs.",
      },
    ],
    metricsHighlight: "On average, users finish sign-up 38% faster in the apps we redesigned.",
    id: {
      title: "Desain Produk (UI/UX)",
      shortTitle: "Desain Produk (UI/UX)",
      summary: "Kami mendesain aplikasi dan website yang enak dilihat dan mudah dipakai, sehingga pelanggan Anda nyaman di setiap langkah.",
      description: "Kami mulai dengan berbicara kepada pengguna Anda dan memahami tujuan bisnis Anda. Lalu kami petakan setiap langkahnya, membuat sketsa layar, dan mengubahnya menjadi desain yang bisa diklik di Figma. Sebelum mulai dibangun, desainnya kami uji ke orang sungguhan, sehingga developer menerima desain yang sudah terbukti berfungsi.",
      deliverables: [
        "Riset pengguna dan penetapan tujuan",
        "Alur pengguna dan wireframe",
        "Prototipe yang bisa diklik dan design system",
        "Uji pengguna dan file desain siap dibangun",
      ],
      process: [
        {
          title: "Memahami tujuan",
          detail: "Kami berdiskusi dengan tim Anda, mempelajari kompetitor, dan menyepakati ukuran keberhasilan.",
        },
        {
          title: "Memetakan alur",
          detail: "Kami rencanakan setiap langkah pengguna, termasuk kasus yang rumit, sebelum masuk ke tampilan.",
        },
        {
          title: "Mendesain tampilan",
          detail: "Warna, huruf, dan komponen yang konsisten serta mudah dibaca semua orang.",
        },
        {
          title: "Menguji dan menyerahkan",
          detail: "Kami uji ke pengguna sungguhan dan memberi developer desain yang jelas dan siap pakai.",
        },
      ],
      metricsHighlight: "Rata-rata, pengguna menyelesaikan pendaftaran 38% lebih cepat di aplikasi yang kami desain ulang.",
    },
  },
  {
    slug: "build-applications",
    title: "Build Applications",
    shortTitle: "Build Applications",
    summary: "We build mobile apps, websites, landing pages, and web systems that fit the way your business works.",
    description: "From a simple landing page for a small business to a large app used by thousands of people, we handle the whole journey: planning, building, testing, and launching. After launch, we stay on to keep everything running smoothly.",
    deliverables: [
      "Android and iOS apps",
      "Websites, landing pages, and web systems",
      "Admin dashboards and backend systems",
      "Launch, monitoring, and maintenance",
    ],
    techStack: ["React", "Next.js", "TypeScript", "Flutter", "Node.js", "PostgreSQL"],
    process: [
      {
        step: "01",
        title: "Plan what to build",
        detail: "We agree on the features, the user flow, and the right technology.",
      },
      {
        step: "02",
        title: "Build in short cycles",
        detail: "You see real progress regularly and can give feedback early.",
      },
      {
        step: "03",
        title: "Test thoroughly",
        detail: "We check speed, security, and real devices before going live.",
      },
      {
        step: "04",
        title: "Launch and support",
        detail: "We publish to the web, App Store, or Play Store, then keep looking after it.",
      },
    ],
    metricsHighlight: "From small business landing pages to large company systems, built to last.",
    id: {
      title: "Pembuatan Aplikasi",
      shortTitle: "Pembuatan Aplikasi",
      summary: "Kami membuat aplikasi mobile, website, landing page, dan sistem web yang sesuai dengan cara kerja bisnis Anda.",
      description: "Mulai dari landing page sederhana untuk UMKM hingga aplikasi besar yang dipakai ribuan orang, kami tangani seluruh prosesnya: perencanaan, pembuatan, pengujian, dan peluncuran. Setelah diluncurkan, kami tetap mendampingi agar semuanya berjalan lancar.",
      deliverables: [
        "Aplikasi Android dan iOS",
        "Website, landing page, dan sistem web",
        "Dashboard admin dan sistem backend",
        "Peluncuran, pemantauan, dan perawatan",
      ],
      process: [
        {
          title: "Rencanakan yang dibuat",
          detail: "Kami sepakati fitur, alur pengguna, dan teknologi yang paling tepat.",
        },
        {
          title: "Bangun bertahap",
          detail: "Anda bisa melihat progres nyata secara rutin dan memberi masukan sejak awal.",
        },
        {
          title: "Uji menyeluruh",
          detail: "Kami cek kecepatan, keamanan, dan perangkat sungguhan sebelum rilis.",
        },
        {
          title: "Luncurkan dan dampingi",
          detail: "Kami rilis ke web, App Store, atau Play Store, lalu terus merawatnya.",
        },
      ],
      metricsHighlight: "Dari landing page UMKM hingga sistem perusahaan besar, dibuat agar tahan lama.",
    },
  },
  {
    slug: "redesign-applications",
    title: "Redesign Applications",
    shortTitle: "Redesign Applications",
    summary: "Make your current app or website look fresh, feel easier to use, and run faster, without starting over.",
    description: "We review your current app, find what confuses users and what slows your team down, then improve the design and the code step by step. Your business keeps running while your product gets better.",
    deliverables: [
      "Review of usability and design",
      "A new, modern interface",
      "Cleaner and faster front-end code",
      "Safe, gradual switch to the new version",
    ],
    techStack: ["Figma", "React", "Next.js", "Flutter", "Docker", "Cloud Hosting"],
    process: [
      {
        step: "01",
        title: "Review what exists",
        detail: "We find what bothers users, what looks inconsistent, and what runs slowly.",
      },
      {
        step: "02",
        title: "Set priorities",
        detail: "We fix the screens and features that matter most first.",
      },
      {
        step: "03",
        title: "Redesign and rebuild",
        detail: "A new design, cleaner code, and better speed.",
      },
      {
        step: "04",
        title: "Release step by step",
        detail: "We roll out gradually with no downtime and leave clear notes for your team.",
      },
    ],
    metricsHighlight: "A fresh look and an easier experience, released step by step with no downtime.",
    id: {
      title: "Redesign Aplikasi",
      shortTitle: "Redesign Aplikasi",
      summary: "Buat aplikasi atau website Anda tampil segar, lebih mudah dipakai, dan lebih cepat, tanpa harus mulai dari nol.",
      description: "Kami meninjau aplikasi Anda saat ini, mencari bagian yang membingungkan pengguna dan yang memperlambat tim Anda, lalu memperbaiki desain dan kodenya sedikit demi sedikit. Bisnis Anda tetap berjalan selama produk Anda semakin baik.",
      deliverables: [
        "Tinjauan kemudahan pakai dan desain",
        "Tampilan baru yang modern",
        "Kode tampilan yang lebih rapi dan cepat",
        "Peralihan ke versi baru secara aman dan bertahap",
      ],
      process: [
        {
          title: "Tinjau yang sudah ada",
          detail: "Kami cari hal yang mengganggu pengguna, tampilan yang tidak konsisten, dan bagian yang lambat.",
        },
        {
          title: "Tentukan prioritas",
          detail: "Kami perbaiki dulu layar dan fitur yang paling penting.",
        },
        {
          title: "Desain dan bangun ulang",
          detail: "Desain baru, kode yang lebih rapi, dan performa yang lebih cepat.",
        },
        {
          title: "Rilis bertahap",
          detail: "Kami rilis sedikit demi sedikit tanpa downtime dan meninggalkan catatan jelas untuk tim Anda.",
        },
      ],
      metricsHighlight: "Tampilan segar dan pengalaman yang lebih mudah, dirilis bertahap tanpa downtime.",
    },
  },
];

export const IMPACT_STATS = [
  {
    id: "projects",
    value: "200+",
    label: "Projects",
    description: "Projects finished with great results.",
  },
  {
    id: "clients",
    value: "90+",
    label: "Clients",
    description: "Clients who have worked with us.",
  },
  {
    id: "downloads",
    value: "50+",
    label: "Million",
    description: "Downloads across all the mobile apps we have built.",
  },
  {
    id: "ratings",
    value: "4.5+",
    label: "Store Rating",
    description: "Average rating on the App Store and Google Play.",
  },
  {
    id: "retention",
    value: "60%",
    label: "Return Rate",
    description: "of our clients come back to work with us again.",
  },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'nusapay', name: 'NusaPay', sector: 'Fintech', featured: true },
  { id: 'medilink', name: 'MediLink Care', sector: 'Healthcare', featured: true },
  { id: 'logitrack', name: 'LogiTrack ID', sector: 'Logistics', featured: true },
  { id: 'urbanmart', name: 'UrbanMart', sector: 'Retail', featured: true },
  { id: 'artha', name: 'ArthaBank', sector: 'Banking', featured: true },
  { id: 'halocargo', name: 'HaloCargo', sector: 'Supply Chain', featured: true },
  { id: 'energrid', name: 'EnerGrid', sector: 'Energy', featured: true },
  { id: 'karyakita', name: 'KaryaKita', sector: 'HR Tech', featured: false },
  { id: 'sehatpro', name: 'SehatPro', sector: 'Telehealth', featured: false },
  { id: 'belanjaku', name: 'BelanjaKu', sector: 'Commerce', featured: false },
  { id: 'transkota', name: 'TransKota', sector: 'Mobility', featured: false },
  { id: 'eduhub', name: 'EduHub Nusantara', sector: 'EdTech', featured: false },
  { id: 'propertiku', name: 'PropertiKu', sector: 'PropTech', featured: false },
  { id: 'sentrakirim', name: 'SentraKirim', sector: 'Courier', featured: false },
  { id: 'finvest', name: 'Finvest Asia', sector: 'WealthTech', featured: false },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "p1",
    slug: "nusapay-superwallet",
    clientName: "NusaPay",
    title: "NusaPay Digital Banking",
    subtitle: "A banking app for QRIS payments, savings goals, and tracking your money.",
    category: "Mobile App",
    tags: ["Fintech", "Digital Banking"],
    platforms: ["android", "ios"],
    image: "/images/portfolio_finpay_mobile_1795856883504.jpg",
    year: "2025",
    industry: "Financial Services",
    impactMetric: "2.4M+ people make payments every month",
    overview: "We rebuilt NusaPay's mobile banking app so users can pay with QRIS, track their money, and set savings goals, all in one fast app.",
    challenge: "The old app took 4 seconds to open, and many new users gave up during identity checks.",
    solution: "We rebuilt the app with a cleaner structure, sign-up with fingerprint or face, and balances that update instantly.",
    outcomes: [
      "41% fewer users quit during sign-up within 60 days",
      "99.97% of sessions run without crashing on 140+ phone models",
      "4.8 average rating on the App Store and Google Play",
    ],
    techStack: ["Flutter", "Go", "PostgreSQL", "Redis", "Kubernetes"],
    serviceSlug: "build-applications",
  },
  {
    id: "p2",
    slug: "medilink-telehealth-suite",
    clientName: "MediLink Care",
    title: "MediLink Telehealth Suite",
    subtitle: "An online consultation system for doctors and a companion app for patients.",
    category: "Web Platform",
    tags: ["Healthcare", "Telemedicine"],
    platforms: ["android", "ios", "web"],
    image: "/images/portfolio_medconnect_platform_1795856883816.jpg",
    year: "2025",
    industry: "Healthcare",
    impactMetric: "180K+ online consultations every month",
    overview: "One web dashboard for doctors and one mobile app for patients, used across 38 partner clinics for video consultations, digital prescriptions, and health monitoring.",
    challenge: "Doctors had to switch between three separate tools for schedules, medical notes, and video calls.",
    solution: "We designed and built one workspace for doctors, with built-in video calls and prescriptions sent straight to the pharmacy.",
    outcomes: [
      "35% less admin work per consultation",
      "Patient data and lab results sync automatically, with no retyping",
      "Full activity records and access control for every clinic branch",
    ],
    techStack: ["React", "TypeScript", "Node.js", "WebRTC", "PostgreSQL"],
    serviceSlug: "product-design",
  },
  {
    id: "p3",
    slug: "logitrack-fleet-command",
    clientName: "LogiTrack ID",
    title: "LogiTrack Fleet Command",
    subtitle: "Live tracking for shipments across Indonesia's islands, with smarter route planning.",
    category: "Enterprise & AI",
    tags: ["Logistics", "Supply Chain"],
    platforms: ["web", "android"],
    image: "/images/portfolio_logitrack_fleet_1795856883400.jpg",
    year: "2024",
    industry: "Logistics & Distribution",
    impactMetric: "22% fewer trucks driving empty",
    overview: "A control center that tracks 1,400+ vehicles and containers across Indonesia, predicts delays with AI, and records proof of delivery from drivers.",
    challenge: "The dispatch team tracked inter-island shipments with spreadsheets and WhatsApp messages.",
    solution: "We built a live tracking system and an easy-to-read dispatch screen that flags problems early, plus a tablet view for the field team.",
    outcomes: [
      "Live GPS and port traffic for 18 hubs",
      "22% better fuel and route efficiency in the first quarter",
      "Invoice checking cut from 5 days to 4 hours",
    ],
    techStack: ["Next.js", "Go", "TimescaleDB", "Kafka", "GCP"],
    serviceSlug: "redesign-applications",
  },
  {
    id: "p4",
    slug: "urbanmart-omnichannel-commerce",
    clientName: "UrbanMart",
    title: "UrbanMart Omnichannel App",
    subtitle: "A shopping app with fast search and one-tap checkout.",
    category: "Mobile App",
    tags: ["E-Commerce", "Lifestyle"],
    platforms: ["android", "ios"],
    image: "/images/portfolio_retail_commerce_1795856884271.jpg",
    year: "2024",
    industry: "Retail & Lifestyle",
    impactMetric: "54% more people complete checkout",
    overview: "A shopping app for a multi-brand lifestyle retailer that links live store stock with personal style picks and instant courier pickup.",
    challenge: "Slow product filters and a long checkout made more than 68% of shoppers leave their carts.",
    solution: "We made search instant, cut checkout down to 2 steps, and combined loyalty points for online and in-store shopping.",
    outcomes: [
      "54% more mobile checkouts completed",
      "Search and filters respond in under 0.12 seconds",
      "1.1M+ app installs in the first 8 months",
    ],
    techStack: ["React Native", "TypeScript", "Elasticsearch", "Node.js"],
    serviceSlug: "build-applications",
  },
  {
    id: "p5",
    slug: "eduhub-learning-ecosystem",
    clientName: "EduHub Nusantara",
    title: "EduHub Campus & LMS",
    subtitle: "A learning platform for coding bootcamps, live classes, and mentor reviews.",
    category: "UI/UX Design",
    tags: ["EdTech", "Learning Platform"],
    platforms: ["web", "android", "ios"],
    visualVariant: "edutech",
    year: "2025",
    industry: "Education Technology",
    impactMetric: "45,000+ tech learners mentored",
    overview: "We designed and built a complete learning platform for tech bootcamps, with project scoring, mentor review queues, and clear progress milestones.",
    challenge: "Instructors needed an easy way to review hundreds of student assignments every week.",
    solution: "We created a simple grading workspace for mentors and a clean progress dashboard for students.",
    outcomes: [
      "Course completion rose from 64% to 88%",
      "Mentors review assignments 2.3x faster",
      "One shared design for web and mobile",
    ],
    techStack: ["React", "Tailwind CSS", "Node.js", "PostgreSQL"],
    serviceSlug: "product-design",
  },
  {
    id: "p6",
    slug: "arthabank-executive-analytics",
    clientName: "ArthaBank",
    title: "ArthaBank Risk & Ops Cockpit",
    subtitle: "Automatic reports and AI alerts for a bank's compliance team.",
    category: "Enterprise & AI",
    tags: ["Enterprise", "AI Analytics"],
    platforms: ["web"],
    visualVariant: "analytics",
    year: "2025",
    industry: "Banking & Enterprise",
    impactMetric: "Daily reports are 85% faster",
    overview: "We turned an old in-house reporting system into a secure web platform with automatic data checks, live dashboards, and AI summaries of unusual transactions.",
    challenge: "Analysts waited up to 6 hours every morning for their reports to finish.",
    solution: "We made the data update continuously, gave each role its own view, and built a dashboard that answers questions in seconds.",
    outcomes: [
      "Daily compliance reports cut from 6 hours to 12 minutes",
      "Zero data errors during external audits",
      "24 in-house engineers trained in clean coding practices",
    ],
    techStack: ["TypeScript", "React", "Go", "ClickHouse", "Docker"],
    serviceSlug: "tech-training-consulting",
  },
  {
    id: "p7",
    slug: "roti-tulus-bakery-landing-page",
    clientName: "Roti Tulus",
    title: "Roti Tulus Bakery Landing Page",
    subtitle: "A warm online storefront for a homemade bakery.",
    category: "Web Platform",
    tags: ["UMKM", "Food & Bakery", "Landing Page"],
    platforms: ["web"],
    visualVariant: "landing",
    liveUrl: "https://roti-tulus.vercel.app/",
    year: "2026",
    industry: "Food & Beverage UMKM",
    impactMetric: "One link to share, instead of word of mouth only",
    overview: "Roti Tulus bakes bread by hand in Metland Cibitung with a simple promise: soft bread, made with care. We built a landing page that shows that warmth, from a playful \"preparing the dough\" loading screen to the very last section.",
    challenge: "Most orders came from word of mouth and private chats. New customers had no single place to see the bakery and learn how to order.",
    solution: "We designed a phone-friendly page with tempting product photos and a clear way to order, so one link can be shared in WhatsApp groups and on social media.",
    outcomes: [
      "One link that shows the bakery, its products, and how to order",
      "The handmade story is clear from the first screen",
      "Built for customers who find the bakery on their phones",
    ],
    techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
    serviceSlug: "build-applications",
  },
  {
    id: "p8",
    slug: "aryati-eyewear-landing-page",
    clientName: "Aryati Eyewear",
    title: "Aryati Eyewear Storefront & Virtual Mirror",
    subtitle: "A stylish eyewear catalog where you can try frames on with your own camera.",
    category: "Web Platform",
    tags: ["UMKM", "Fashion & Eyewear", "Landing Page"],
    platforms: ["web"],
    image: "https://images.unsplash.com/photo-1605813808456-26c16c0dfb77?auto=format&fit=crop&w=1400&q=85",
    liveUrl: "https://kacamata-aryati.vercel.app/",
    year: "2026",
    industry: "Retail & Eyewear UMKM",
    impactMetric: "Try frames at home, then order via WhatsApp",
    overview: "Aryati Eyewear makes handmade frames in small batches. We built an online store that feels like a boutique, with a curated collection, a lookbook, and a Virtual Mirror that lets shoppers try frames using their own camera.",
    challenge: "Customers hesitated to buy glasses they could not try on, and the store in Metland Cibitung, Bekasi could only serve people who walked in.",
    solution: "We sorted the catalog by type (prescription, fashion, sunglasses, anti-radiation, photochromic) and added a Virtual Mirror that never uploads camera images, a cart that checks out via WhatsApp, and a help section for shipping, returns, sizes, and prescriptions.",
    outcomes: [
      "Virtual try-on that runs in the browser, with nothing uploaded",
      "Easy browsing across 9 frames and 5 lens types",
      "Cart-to-WhatsApp checkout, the way Indonesians already shop",
    ],
    techStack: ["Responsive Web", "JavaScript", "Camera API", "WhatsApp Checkout", "Vercel"],
    serviceSlug: "product-design",
  },
  {
    id: "p9",
    slug: "happy-learning-mandarin-landing-page",
    clientName: "Happy Learning Mandarin",
    title: "Happy Learning Mandarin Center Website",
    subtitle: "A cheerful sign-up website for Mandarin classes for kids, teens, and adults.",
    category: "Web Platform",
    tags: ["UMKM", "Education", "Landing Page"],
    platforms: ["web"],
    image: "https://happy-learning-website.vercel.app/assets/hero-children.jpg",
    liveUrl: "https://happy-learning-website.vercel.app",
    year: "2026",
    industry: "Education UMKM",
    impactMetric: "Programs, prices, and booking on one clear page",
    overview: "Happy Learning Mandarin Center in Harapan Indah, Bekasi teaches Mandarin the fun way. We built a website with the same cheerful spirit that gives parents and adult learners everything they need to pick a class and book a consultation.",
    challenge: "Parents kept asking the same questions about programs, schedules, and fees in chat, which slowed the admin team down.",
    solution: "We organized the site the way parents decide: classes by age (5–12, 13–17, 18+), HSK/YCT/TOCFL exam prep, clear monthly prices, a class photo gallery, and an easy-to-find \"Book a Consultation\" button.",
    outcomes: [
      "Prices for every program are shown upfront",
      "Clear class options: regular, intensive, and private",
      "Contact details, opening hours, and map in one place",
    ],
    techStack: ["Responsive Web", "HTML/CSS", "JavaScript", "Vercel"],
    serviceSlug: "build-applications",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Rendra Pratama",
    role: "VP of Engineering",
    company: "NusaPay",
    initials: "RP",
    accentBg: "#DCEAFF",
    quote: "Digilab by Haltev works with real discipline and always keeps us in the loop. Every step was planned carefully, tested well, and delivered on time.",
  },
  {
    id: "t2",
    name: "Dr. Nadia Kusuma",
    role: "Chief Product Officer",
    company: "MediLink Care",
    initials: "NK",
    accentBg: "#D8F3FF",
    quote: "Digilab by Haltev changed how our doctors care for patients. They quickly turned our complicated clinic process into a platform our doctors and patients actually enjoy using.",
  },
  {
    id: "t3",
    name: "Budi Santoso",
    role: "Head of Digital Operations",
    company: "LogiTrack ID",
    initials: "BS",
    accentBg: "#E6EEFF",
    quote: "They did more than write code. They questioned our assumptions, upgraded our tracking system, and left our team with clear guides and strong support after launch.",
  },
  {
    id: "t4",
    name: "Clarissa Wijaya",
    role: "Director of Digital Commerce",
    company: "UrbanMart",
    initials: "CW",
    accentBg: "#E0F7FA",
    quote: "Since launching our new shopping app with Digilab by Haltev, checkouts keep growing and our team can release updates twice as fast without breaking things.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "m1",
    name: "Andika Putra",
    role: "Managing Director & Principal Architect",
    discipline: "System Architecture",
    initials: "AP",
    experience: "11+ years building large systems for fintech and big companies",
  },
  {
    id: "m2",
    name: "Siti Rahmawati",
    role: "Head of Product Design",
    discipline: "UI/UX & Research",
    initials: "SR",
    experience: "9+ years leading design teams and user research",
  },
  {
    id: "m3",
    name: "Dimas Nugroho",
    role: "VP of Engineering",
    discipline: "Mobile & Cloud Engineering",
    initials: "DN",
    experience: "10+ years leading mobile and cloud engineering teams",
  },
];
