/**
 * Indonesian translations for the data in siteConfig.ts.
 * English stays in siteConfig.ts (the base); this file only holds the ID overlay,
 * and the `localize*` helpers return the right version for the active language.
 */
import {
  IMPACT_STATS,
  PortfolioProject,
  SERVICES,
  ServiceItem,
  SITE_CONFIG,
  TeamMember,
  TestimonialItem,
} from '../data/siteConfig';
import type { Lang } from './lang';

type ProjectTranslation = Pick<
  PortfolioProject,
  'subtitle' | 'industry' | 'impactMetric' | 'overview' | 'challenge' | 'solution' | 'outcomes' | 'tags'
> & { title?: string };

const PROJECTS_ID: Record<string, ProjectTranslation> = {
  'nusapay-superwallet': {
    subtitle: 'Aplikasi bank untuk bayar QRIS, menabung sesuai target, dan memantau keuangan.',
    tags: ['Fintech', 'Bank Digital'],
    industry: 'Layanan Keuangan',
    impactMetric: '2,4 juta+ orang bertransaksi setiap bulan',
    overview:
      'Kami membangun ulang aplikasi mobile banking NusaPay agar pengguna bisa bayar dengan QRIS, memantau keuangan, dan menabung sesuai target, semuanya dalam satu aplikasi yang cepat.',
    challenge:
      'Aplikasi lama butuh 4 detik untuk terbuka, dan banyak pengguna baru menyerah saat proses verifikasi identitas.',
    solution:
      'Kami membangun ulang aplikasinya dengan struktur yang lebih rapi, pendaftaran dengan sidik jari atau wajah, dan saldo yang langsung ter-update.',
    outcomes: [
      'Pengguna yang berhenti saat mendaftar turun 41% dalam 60 hari',
      '99,97% sesi berjalan tanpa crash di lebih dari 140 model ponsel',
      'Rating rata-rata 4,8 di App Store dan Google Play',
    ],
  },
  'medilink-telehealth-suite': {
    subtitle: 'Sistem konsultasi online untuk dokter dan aplikasi pendamping untuk pasien.',
    tags: ['Kesehatan', 'Telemedisin'],
    industry: 'Kesehatan',
    impactMetric: '180 ribu+ konsultasi online setiap bulan',
    overview:
      'Satu dashboard web untuk dokter dan satu aplikasi mobile untuk pasien, dipakai di 38 klinik mitra untuk konsultasi video, resep digital, dan pemantauan kesehatan.',
    challenge: 'Dokter harus berpindah-pindah di antara tiga aplikasi berbeda untuk jadwal, catatan medis, dan panggilan video.',
    solution:
      'Kami mendesain dan membangun satu ruang kerja untuk dokter, lengkap dengan panggilan video dan resep yang langsung terkirim ke apotek.',
    outcomes: [
      'Pekerjaan administrasi per konsultasi berkurang 35%',
      'Data pasien dan hasil lab tersinkron otomatis, tanpa ketik ulang',
      'Catatan aktivitas dan pengaturan akses lengkap untuk setiap cabang klinik',
    ],
  },
  'logitrack-fleet-command': {
    subtitle: 'Pelacakan pengiriman antarpulau secara langsung, dengan perencanaan rute yang lebih cerdas.',
    tags: ['Logistik', 'Rantai Pasok'],
    industry: 'Logistik & Distribusi',
    impactMetric: 'Truk yang jalan kosong berkurang 22%',
    overview:
      'Pusat kendali yang melacak lebih dari 1.400 kendaraan dan kontainer di seluruh Indonesia, memprediksi keterlambatan dengan AI, dan mencatat bukti pengiriman dari pengemudi.',
    challenge: 'Tim pengiriman memantau kiriman antarpulau hanya dengan spreadsheet dan pesan WhatsApp.',
    solution:
      'Kami membangun sistem pelacakan langsung dan layar pengiriman yang mudah dibaca serta memberi tanda bila ada masalah, ditambah tampilan tablet untuk tim lapangan.',
    outcomes: [
      'GPS dan kepadatan pelabuhan terpantau langsung di 18 hub',
      'Efisiensi bahan bakar dan rute naik 22% di kuartal pertama',
      'Pengecekan tagihan dipangkas dari 5 hari menjadi 4 jam',
    ],
  },
  'urbanmart-omnichannel-commerce': {
    subtitle: 'Aplikasi belanja dengan pencarian cepat dan checkout sekali ketuk.',
    tags: ['E-Commerce', 'Gaya Hidup'],
    industry: 'Ritel & Gaya Hidup',
    impactMetric: '54% lebih banyak orang menyelesaikan checkout',
    overview:
      'Aplikasi belanja untuk peritel gaya hidup multi-brand yang menghubungkan stok toko secara langsung dengan rekomendasi gaya pribadi dan penjemputan kurir instan.',
    challenge: 'Filter produk yang lambat dan checkout yang panjang membuat lebih dari 68% pembeli meninggalkan keranjangnya.',
    solution:
      'Kami membuat pencarian jadi instan, memangkas checkout menjadi 2 langkah, dan menggabungkan poin loyalitas untuk belanja online maupun di toko.',
    outcomes: [
      'Checkout lewat ponsel yang selesai naik 54%',
      'Pencarian dan filter merespons dalam waktu kurang dari 0,12 detik',
      'Lebih dari 1,1 juta unduhan dalam 8 bulan pertama',
    ],
  },
  'eduhub-learning-ecosystem': {
    subtitle: 'Platform belajar untuk bootcamp coding, kelas langsung, dan review dari mentor.',
    tags: ['EdTech', 'Platform Belajar'],
    industry: 'Teknologi Pendidikan',
    impactMetric: '45.000+ peserta belajar teknologi dibimbing',
    overview:
      'Kami mendesain dan membangun platform belajar lengkap untuk bootcamp teknologi, dengan penilaian proyek, antrean review mentor, dan target progres yang jelas.',
    challenge: 'Para instruktur butuh cara mudah untuk memeriksa ratusan tugas peserta setiap minggu.',
    solution: 'Kami membuat ruang penilaian yang sederhana untuk mentor dan dashboard progres yang rapi untuk peserta.',
    outcomes: [
      'Tingkat kelulusan kursus naik dari 64% menjadi 88%',
      'Mentor memeriksa tugas 2,3x lebih cepat',
      'Satu desain yang sama untuk web dan aplikasi mobile',
    ],
  },
  'arthabank-executive-analytics': {
    subtitle: 'Laporan otomatis dan peringatan AI untuk tim kepatuhan sebuah bank.',
    tags: ['Enterprise', 'Analitik AI'],
    industry: 'Perbankan & Enterprise',
    impactMetric: 'Laporan harian 85% lebih cepat',
    overview:
      'Kami mengubah sistem laporan lama milik bank menjadi platform web yang aman, dengan pengecekan data otomatis, dashboard yang selalu ter-update, dan ringkasan AI untuk transaksi yang tidak wajar.',
    challenge: 'Para analis harus menunggu hingga 6 jam setiap pagi sampai laporannya selesai.',
    solution:
      'Kami membuat data ter-update terus-menerus, memberi setiap peran tampilannya sendiri, dan membangun dashboard yang menjawab pertanyaan dalam hitungan detik.',
    outcomes: [
      'Laporan kepatuhan harian dipangkas dari 6 jam menjadi 12 menit',
      'Nol kesalahan data saat audit eksternal',
      '24 engineer internal dilatih menulis kode yang rapi',
    ],
  },
  'roti-tulus-bakery-landing-page': {
    title: 'Landing Page Roti Tulus Bakery',
    subtitle: 'Etalase online yang hangat untuk toko roti rumahan.',
    tags: ['UMKM', 'Makanan & Roti', 'Landing Page'],
    industry: 'UMKM Makanan & Minuman',
    impactMetric: 'Cukup satu link untuk dibagikan, tidak lagi hanya dari mulut ke mulut',
    overview:
      'Roti Tulus membuat roti dengan tangan di Metland Cibitung, dengan janji sederhana: "Lembutnya sampai ♥". Kami membuat landing page yang menampilkan kehangatan itu, mulai dari layar loading "menyiapkan adonan" yang lucu hingga bagian paling akhir.',
    challenge:
      'Sebagian besar pesanan datang dari mulut ke mulut dan chat pribadi. Pelanggan baru tidak punya satu tempat untuk mengenal toko dan tahu cara memesan.',
    solution:
      'Kami mendesain halaman yang nyaman dibuka di ponsel, dengan foto produk yang menggugah selera dan cara pesan yang jelas, sehingga cukup satu link untuk dibagikan di grup WhatsApp dan media sosial.',
    outcomes: [
      'Satu link yang menampilkan toko, produk, dan cara memesan',
      'Cerita roti buatan tangan langsung terlihat sejak layar pertama',
      'Dibuat untuk pelanggan yang menemukan toko lewat ponsel',
    ],
  },
  'aryati-eyewear-landing-page': {
    title: 'Toko Online & Virtual Mirror Aryati Eyewear',
    subtitle: 'Katalog kacamata yang stylish, bisa dicoba langsung pakai kamera sendiri.',
    tags: ['UMKM', 'Fashion & Kacamata', 'Landing Page'],
    industry: 'UMKM Ritel & Kacamata',
    impactMetric: 'Coba frame dari rumah, lalu pesan lewat WhatsApp',
    overview:
      'Aryati Eyewear membuat frame buatan tangan dalam jumlah terbatas. Kami membangun toko online yang terasa seperti butik, lengkap dengan koleksi pilihan, lookbook, dan Virtual Mirror yang memungkinkan pembeli mencoba frame lewat kamera mereka sendiri.',
    challenge:
      'Pelanggan ragu membeli kacamata yang tidak bisa dicoba, dan toko di Metland Cibitung, Bekasi hanya bisa melayani pembeli yang datang langsung.',
    solution:
      'Kami mengelompokkan katalog berdasarkan jenis (minus, fashion, kacamata hitam, anti-radiasi, photochromic), lalu menambahkan Virtual Mirror yang tidak pernah mengunggah gambar kamera, keranjang dengan checkout via WhatsApp, serta bagian bantuan untuk pengiriman, retur, ukuran, dan resep lensa.',
    outcomes: [
      'Coba frame secara virtual langsung di browser, tanpa ada yang diunggah',
      'Mudah memilih di antara 9 frame dan 5 jenis lensa',
      'Checkout dari keranjang ke WhatsApp, sesuai kebiasaan belanja orang Indonesia',
    ],
  },
  'happy-learning-mandarin-landing-page': {
    title: 'Website Happy Learning Mandarin Center',
    subtitle: 'Website pendaftaran yang ceria untuk kelas Mandarin anak, remaja, dan dewasa.',
    tags: ['UMKM', 'Pendidikan', 'Landing Page'],
    industry: 'UMKM Pendidikan',
    impactMetric: 'Program, biaya, dan pendaftaran dalam satu halaman yang jelas',
    overview:
      'Happy Learning Mandarin Center di Harapan Indah, Bekasi mengajarkan bahasa Mandarin dengan cara yang menyenangkan. Kami membuat website dengan semangat ceria yang sama, berisi semua yang dibutuhkan orang tua dan pelajar dewasa untuk memilih kelas dan menjadwalkan konsultasi.',
    challenge:
      'Orang tua terus menanyakan hal yang sama soal program, jadwal, dan biaya lewat chat, sehingga tim admin jadi kewalahan.',
    solution:
      'Kami menyusun website sesuai cara orang tua memutuskan: kelas berdasarkan usia (5–12, 13–17, 18+), persiapan ujian HSK/YCT/TOCFL, biaya bulanan yang jelas, galeri foto kelas, dan tombol "Konsultasi Sekarang" yang mudah ditemukan.',
    outcomes: [
      'Biaya setiap program ditampilkan sejak awal',
      'Pilihan kelas yang jelas: reguler, intensif, dan privat',
      'Kontak, jam buka, dan peta lokasi dalam satu tempat',
    ],
  },
};

const TESTIMONIALS_ID: Record<string, Pick<TestimonialItem, 'role' | 'quote'>> = {
  t1: {
    role: 'VP of Engineering',
    quote:
      'Digilab by Haltev bekerja dengan sangat disiplin dan selalu melibatkan kami. Setiap tahap direncanakan dengan cermat, diuji dengan baik, dan selesai tepat waktu.',
  },
  t2: {
    role: 'Chief Product Officer',
    quote:
      'Digilab by Haltev mengubah cara dokter kami melayani pasien. Mereka dengan cepat mengubah proses klinik kami yang rumit menjadi platform yang benar-benar disukai dokter dan pasien.',
  },
  t3: {
    role: 'Head of Digital Operations',
    quote:
      'Mereka tidak sekadar menulis kode. Mereka berani mempertanyakan asumsi kami, memperbarui sistem pelacakan kami, dan meninggalkan panduan yang jelas serta dukungan yang kuat setelah peluncuran.',
  },
  t4: {
    role: 'Director of Digital Commerce',
    quote:
      'Sejak meluncurkan aplikasi belanja baru bersama Digilab by Haltev, jumlah checkout terus naik dan tim kami bisa merilis update dua kali lebih cepat tanpa merusak fitur lain.',
  },
};

const STATS_ID: Record<string, { label: string; description: string }> = {
  projects: { label: 'Proyek', description: 'Proyek yang selesai dengan hasil memuaskan.' },
  clients: { label: 'Klien', description: 'Klien yang sudah bekerja sama dengan kami.' },
  downloads: { label: 'Juta', description: 'Total unduhan dari semua aplikasi mobile yang kami buat.' },
  ratings: { label: 'Rating Store', description: 'Rating rata-rata di App Store dan Google Play.' },
  retention: { label: 'Kembali Lagi', description: 'klien kami kembali bekerja sama dengan kami.' },
};

const TEAM_ID: Record<string, Pick<TeamMember, 'role' | 'discipline' | 'experience'>> = {
  m1: {
    role: 'Managing Director & Principal Architect',
    discipline: 'Arsitektur Sistem',
    experience: '11+ tahun membangun sistem besar untuk fintech dan perusahaan besar',
  },
  m2: {
    role: 'Head of Product Design',
    discipline: 'UI/UX & Riset',
    experience: '9+ tahun memimpin tim desain dan riset pengguna',
  },
  m3: {
    role: 'VP of Engineering',
    discipline: 'Mobile & Cloud Engineering',
    experience: '10+ tahun memimpin tim engineering mobile dan cloud',
  },
};

const SITE_ID = {
  tagline: 'Kami melatih tim Anda dan membangun produk digital yang dibutuhkan bisnis Anda',
  heroDescription:
    'Haltev membantu perusahaan tumbuh bersama teknologi. Kami mengadakan pelatihan IT yang praktis, memberi saran teknologi yang jujur, serta mendesain, membuat, dan meredesign aplikasi dan website yang nyaman dipakai.',
  footerStatement:
    'Kami ingin setiap klien sukses dalam jangka panjang, lewat pelatihan yang bermutu, saran yang jujur, dan produk digital yang benar-benar bekerja.',
  hqTitle: 'Kantor Pusat - Jakarta Selatan',
  whatsappPrefill:
    'Halo Digilab by Haltev, saya ingin berdiskusi tentang pelatihan IT, konsultasi teknologi, atau pembuatan produk digital.',
};

const SITE_EN_PREFILL =
  'Hello Digilab by Haltev, I would like to talk about IT training, technology consulting, or building a digital product.';

export function localizeProject(project: PortfolioProject, lang: Lang): PortfolioProject {
  if (lang === 'en') return project;
  const tr = PROJECTS_ID[project.slug];
  if (!tr) return project;
  return { ...project, ...tr, title: tr.title ?? project.title };
}

export function localizeProjects(projects: PortfolioProject[], lang: Lang): PortfolioProject[] {
  return projects.map((p) => localizeProject(p, lang));
}

export function localizeService(service: ServiceItem, lang: Lang): ServiceItem {
  if (lang === 'en') return service;
  const id = service.id;
  return {
    ...service,
    title: id.title,
    shortTitle: id.shortTitle,
    summary: id.summary,
    description: id.description,
    deliverables: id.deliverables,
    metricsHighlight: id.metricsHighlight,
    process: service.process.map((phase, index) => ({
      ...phase,
      title: id.process[index]?.title ?? phase.title,
      detail: id.process[index]?.detail ?? phase.detail,
    })),
  };
}

export function localizeServices(lang: Lang): ServiceItem[] {
  return SERVICES.map((s) => localizeService(s, lang));
}

export function localizeTestimonial(item: TestimonialItem, lang: Lang): TestimonialItem {
  if (lang === 'en') return item;
  const tr = TESTIMONIALS_ID[item.id];
  return tr ? { ...item, ...tr } : item;
}

export function localizeStats(lang: Lang): typeof IMPACT_STATS {
  if (lang === 'en') return IMPACT_STATS;
  return IMPACT_STATS.map((stat) => ({ ...stat, ...(STATS_ID[stat.id] ?? {}) }));
}

export function localizeTeamMember(member: TeamMember, lang: Lang): TeamMember {
  if (lang === 'en') return member;
  const tr = TEAM_ID[member.id];
  return tr ? { ...member, ...tr } : member;
}

export function localizeSite(lang: Lang) {
  if (lang === 'en') {
    return {
      tagline: SITE_CONFIG.tagline,
      heroDescription: SITE_CONFIG.heroDescription,
      footerStatement: SITE_CONFIG.footerStatement,
      hqTitle: SITE_CONFIG.contact.hqTitle,
      whatsappPrefill: SITE_EN_PREFILL,
    };
  }
  return SITE_ID;
}
