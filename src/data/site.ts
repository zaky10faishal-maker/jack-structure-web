// =====================================================================
//  DATA SITUS JACK STRUCTURE
//  Semua teks, angka, harga, dan kontak di situs diambil dari file ini.
// =====================================================================

export const company = {
  name: 'Jack Structure',
  tagline: 'Konsultan Struktur Bangunan',
  description:
    'Jack Structure adalah jasa perencanaan dan perhitungan struktur bangunan. Kami menyediakan analisis struktur, gambar kerja, dan laporan perhitungan yang akurat, efisien, dan siap dipakai di lapangan.',
  // Nomor utama dipakai untuk semua tombol WhatsApp
  whatsapp: '6282314699620',
  whatsappDisplay: '0823-1469-9620',
  whatsapp2: '6282146042965',
  whatsapp2Display: '0821-4604-2965',
  email: 'jasahitungs@gmail.com',
  instagram: 'https://www.instagram.com/jasastruktur.str',
  instagramHandle: '@jasastruktur.str',
};

export const waLink = (text = 'Halo Jack Structure, saya ingin konsultasi perhitungan struktur.', number = company.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Harga', href: '#harga' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
];

// value = angka (dengan animasi hitung), text = teks biasa
export const stats: { value?: number; text?: string; suffix?: string; label: string }[] = [
  { value: 3, label: 'Engineer teknik sipil' },
  { value: 6, suffix: '+', label: 'Kota & kabupaten terlayani' },
  { text: '2×', label: 'Revisi minor di setiap paket' },
  { text: 'SNI', label: 'Acuan setiap perhitungan' },
];

export const services = [
  {
    icon: 'building',
    image: '/images/svc-gedung.webp',
    title: 'Perhitungan Struktur Gedung',
    desc: 'Analisis struktur beton bertulang untuk rumah tinggal, kos, ruko, kantor, dan gedung bertingkat sesuai SNI terbaru.',
  },
  {
    icon: 'warehouse',
    image: '/images/svc-baja.webp',
    title: 'Struktur Baja & Atap',
    desc: 'Perencanaan rangka baja untuk pabrik, gudang, hanggar, dan atap bentang lebar seperti lapangan padel.',
  },
  {
    icon: 'foundation',
    image: '/images/svc-pondasi.webp',
    title: 'Desain Pondasi',
    desc: 'Pondasi dangkal, tiang pancang, dan bored pile berdasarkan data tanah (sondir/SPT) untuk daya dukung optimal.',
  },
  {
    icon: 'blueprint',
    image: '/images/svc-ded.webp',
    title: 'Gambar Kerja (DED)',
    desc: 'Gambar detail struktur siap pakai untuk kontraktor: denah, potongan, detail penulangan, dan sambungan.',
  },
  {
    icon: 'shield',
    image: '/images/svc-audit.webp',
    title: 'Evaluasi Struktur',
    desc: 'Pemeriksaan bangunan eksisting, analisis retak, serta rekomendasi perkuatan untuk renovasi atau penambahan lantai.',
  },
  {
    icon: 'document',
    image: '/images/svc-pbg.webp',
    title: 'Dokumen Pendukung PBG',
    desc: 'Laporan perhitungan dan gambar struktur untuk pengajuan izin. Tanda tangan tenaga ahli (SKK) tersedia dengan harga custom.',
  },
];

export const advantages = [
  {
    title: 'Mengacu SNI terbaru',
    desc: 'Perhitungan berdasarkan SNI 1726 (gempa), SNI 2847 (beton), SNI 1729 (baja), dan SNI 1727 (beban).',
  },
  {
    title: 'Efisien material',
    desc: 'Optimasi dimensi dan penulangan sehingga biaya struktur hemat tanpa mengurangi keamanan.',
  },
  {
    title: 'Dikerjakan engineer sipil',
    desc: 'Setiap perhitungan dikerjakan dan diperiksa langsung oleh tim engineer teknik sipil kami.',
  },
  {
    title: 'Jelas & transparan',
    desc: 'Lingkup pekerjaan dan biaya disepakati di awal, tanpa biaya tersembunyi.',
  },
];

export const process = [
  { step: '01', title: 'Konsultasi gratis', desc: 'Ceritakan kebutuhan proyek dan kirim gambar arsitektur via WhatsApp atau email.' },
  { step: '02', title: 'Penawaran', desc: 'Kami kirim penawaran berisi lingkup pekerjaan dan biaya.' },
  { step: '03', title: 'Analisis & desain', desc: 'Pemodelan 3D, analisis beban dan gempa, lalu desain elemen struktur.' },
  { step: '04', title: 'Review & revisi', desc: 'Hasil dibahas bersama Anda, dengan 2× revisi minor.' },
  { step: '05', title: 'Serah terima', desc: 'Laporan perhitungan, gambar kerja, dan file pendukung diserahkan.' },
];

export const pricing = [
  {
    name: 'Basic',
    price: '1,9',
    unit: 'juta',
    note: 'Untuk rumah tinggal & bangunan sederhana',
    features: [
      'Konsultasi desain awal',
      'Perhitungan beban & gempa',
      'Pondasi, sloof, kolom, balok, pelat',
      'Laporan perhitungan (PDF)',
      '2× revisi minor',
    ],
    featured: false,
  },
  {
    name: 'Professional',
    price: '4,8',
    unit: 'juta',
    note: 'Untuk gedung, gudang & struktur baja',
    features: [
      'Semua fitur Basic',
      'Pemodelan 3D struktur',
      'Perhitungan rangka atap baja',
      'Gambar kerja struktur (DWG + PDF)',
      '2× revisi minor',
    ],
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '',
    note: 'Proyek besar, kompleks, atau butuh SKK',
    features: [
      'Semua fitur Professional',
      'Tanda tangan tenaga ahli (SKK)',
      'Lingkup sesuai kebutuhan proyek',
      'Revisi sesuai kesepakatan',
    ],
    featured: false,
  },
];

export const pricingNote = 'Paket Basic dan Professional belum termasuk SKK dan RAB (Rencana Anggaran Biaya). SKK dapat ditambahkan dengan harga custom.';

// Hasil pemodelan dari proyek asli (sumber: feed Instagram @jasastruktur.str).
// Data teknis & identitas proyek telah disamarkan.
export const projects = [
  { title: 'Rumah Tinggal', category: 'Hunian', location: 'Bogor', image: '/images/portfolio/rumah-bogor.webp' },
  { title: 'Kos', category: 'Hunian', location: 'Sleman', image: '/images/portfolio/kos-sleman.webp' },
  { title: 'Factory', category: 'Industri', location: 'Banten', image: '/images/portfolio/factory-banten.webp' },
  { title: 'Factory', category: 'Industri', location: 'Purwakarta', image: '/images/portfolio/factory-purwakarta.webp' },
  { title: 'Factory', category: 'Industri', location: 'Tangerang', image: '/images/portfolio/factory-tangerang.webp' },
  { title: 'Hanggar Padel Court', category: 'Baja', location: '', image: '/images/portfolio/hanggar-padel.webp' },
  { title: 'Atap Baja Padel Court', category: 'Baja', location: '', image: '/images/portfolio/padel-atap.webp' },
  { title: 'Padel Court Roof', category: 'Baja', location: '', image: '/images/portfolio/padel-roof.webp' },
];

export const team = [
  { name: 'Muhammad Zaky Faishal, S.T.' },
  { name: 'Rifki Alfirahman, S.T., M.Eng.' },
  { name: 'Yosa Rafi Takabeya, S.T.' },
];

export const testimonials = [
  {
    quote:
      'Jasa analisis struktur dari Jack Structure sangat membantu kami dalam merencanakan pembangunan rumah kos. Desain strukturnya layak dan bagus, gambar kerjanya disusun rapi dan lengkap sehingga mudah dipahami. Tim juga komunikatif dan responsif selama proses. Sangat recommended, mantap!',
    name: 'Bapak Paul',
    role: 'Pemilik proyek rumah kos',
    image: '/images/testimoni/paul.webp',
    imageAlt: 'Serah terima dokumen gambar kerja proyek rumah kos Bapak Paul',
    caption: 'Serah terima dokumen gambar kerja (DED)',
  },
];

export const fieldUpdate = {
  title: 'Sudah dibangun di lapangan',
  location: 'Kartosuro, Jawa Tengah',
  desc: 'Tahap pengecoran pelat lantai pada proyek klien kami, dibangun berdasarkan desain struktur dari Jack Structure.',
  image: '/images/testimoni/kartosuro.webp',
  imageAlt: 'Proses pengecoran pelat lantai di proyek Kartosuro, Jawa Tengah',
};

export const faqs = [
  {
    q: 'Data apa saja yang perlu saya siapkan?',
    a: 'Minimal gambar arsitektur (denah, tampak, potongan) dan lokasi proyek. Data tanah (sondir/SPT) sangat disarankan untuk desain pondasi; jika belum ada, kami bantu arahkan.',
  },
  {
    q: 'Apakah harga paket sudah termasuk SKK dan RAB?',
    a: 'Belum. Paket Basic dan Professional belum termasuk SKK (tanda tangan tenaga ahli) dan RAB. Jika membutuhkan SKK, harga akan disesuaikan (custom) dengan proyek Anda.',
  },
  {
    q: 'Berapa kali revisi yang didapat?',
    a: 'Setiap paket mendapatkan 2× revisi minor. Perubahan besar pada desain arsitektur akan dibahas terlebih dahulu bersama Anda.',
  },
  {
    q: 'Apakah dokumen bisa dipakai untuk pengajuan PBG?',
    a: 'Laporan perhitungan dan gambar kerja dapat digunakan sebagai dokumen pendukung pengajuan PBG. Untuk kebutuhan tanda tangan tenaga ahli (SKK), silakan hubungi kami untuk harga custom.',
  },
  {
    q: 'Apakah melayani proyek di luar kota?',
    a: 'Ya. Kami telah menangani proyek di Bogor, Tangerang, Banten, Purwakarta, Sleman, hingga Kartosuro. Konsultasi dan koordinasi dilakukan secara online via WhatsApp atau email.',
  },
];
