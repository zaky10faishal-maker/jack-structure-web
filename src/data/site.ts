// =====================================================================
//  DATA SITUS JACK STRUCTURE
//  Semua teks, angka, harga, dan kontak di situs diambil dari file ini.
//  Data di bawah masih DUMMY — ganti dengan data asli perusahaan.
// =====================================================================

export const company = {
  name: 'Jack Structure',
  legalName: 'PT Jack Structure Indonesia', // DUMMY
  tagline: 'Konsultan Struktur Bangunan',
  description:
    'Jack Structure adalah konsultan perencanaan struktur bangunan. Kami menyediakan perhitungan struktur, gambar kerja, dan dokumen teknis yang akurat, efisien, dan siap untuk perizinan.',
  founded: 2016, // DUMMY
  whatsapp: '6281234567890', // DUMMY — format internasional tanpa "+"
  whatsappDisplay: '+62 812-3456-7890',
  email: 'halo@jackstructure.com', // DUMMY
  phone: '(021) 5000-1234', // DUMMY
  address: 'Jl. Teknik Sipil No. 12, Kebayoran Baru, Jakarta Selatan 12110', // DUMMY
  mapsUrl: 'https://maps.google.com/?q=Jakarta+Selatan',
  hours: 'Senin–Jumat, 08.00–17.00 WIB',
  socials: {
    instagram: 'https://instagram.com/',
    linkedin: 'https://linkedin.com/',
    youtube: 'https://youtube.com/',
  },
};

export const waLink = (text = 'Halo Jack Structure, saya ingin konsultasi perhitungan struktur.') =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Proses', href: '#proses' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
];

export const stats = [
  // value 'years' dihitung otomatis dari company.founded saat halaman dirender
  { value: 'years' as const, suffix: '+', label: 'Tahun pengalaman' },
  { value: 450, suffix: '+', label: 'Proyek selesai' },
  { value: 1.2, suffix: ' jt m²', label: 'Total luas terencana', decimals: 1 },
  { value: 12, suffix: '', label: 'Engineer bersertifikat' },
];

export const clients = ['Arkana Land', 'Bumi Karya', 'Nusantara Logistik', 'Sinar Baja', 'Graha Medika', 'Adhi Persada'];

export const services = [
  {
    icon: 'building',
    image: '/images/svc-gedung.webp',
    title: 'Perhitungan Struktur Gedung',
    desc: 'Analisis struktur beton bertulang untuk rumah, ruko, kantor, hotel, sekolah, dan gedung bertingkat sesuai SNI terbaru.',
  },
  {
    icon: 'warehouse',
    image: '/images/svc-baja.webp',
    title: 'Struktur Baja & Gudang',
    desc: 'Perencanaan rangka baja WF, gable frame, dan atap bentang lebar untuk gudang, pabrik, dan hanggar.',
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
    title: 'Evaluasi & Audit Struktur',
    desc: 'Pemeriksaan kelaikan bangunan eksisting, analisis retak, serta rekomendasi perkuatan dan renovasi.',
  },
  {
    icon: 'document',
    image: '/images/svc-pbg.webp',
    title: 'Dokumen PBG & SLF',
    desc: 'Laporan perhitungan bertanda tangan tenaga ahli bersertifikat sebagai dokumen pendukung perizinan.',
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
    title: 'Tenaga ahli bersertifikat',
    desc: 'Dikerjakan dan diverifikasi oleh engineer dengan sertifikat kompetensi (SKK) Ahli Teknik Bangunan Gedung.',
  },
  {
    title: 'Tepat waktu & transparan',
    desc: 'Lingkup, biaya, dan jadwal disepakati di awal. Progres dilaporkan secara berkala.',
  },
];

export const process = [
  { step: '01', title: 'Konsultasi gratis', desc: 'Ceritakan kebutuhan proyek dan kirim gambar arsitektur via WhatsApp atau email.' },
  { step: '02', title: 'Penawaran', desc: 'Kami kirim penawaran berisi lingkup, biaya, dan estimasi waktu dalam 1×24 jam.' },
  { step: '03', title: 'Analisis & desain', desc: 'Pemodelan 3D, analisis beban dan gempa, lalu desain elemen struktur.' },
  { step: '04', title: 'Review & revisi', desc: 'Hasil dipresentasikan dan direvisi bersama Anda sampai sesuai.' },
  { step: '05', title: 'Serah terima', desc: 'Laporan perhitungan, gambar kerja, dan file pendukung diserahkan.' },
];

export const pricing = [
  {
    name: 'Basic',
    price: '2,5',
    unit: 'juta',
    note: 'Mulai dari, untuk rumah tinggal ≤ 300 m²',
    features: [
      'Konsultasi desain awal',
      'Perhitungan beban & gempa',
      'Pondasi, sloof, kolom, balok, pelat',
      'Laporan perhitungan (PDF)',
      '2× revisi',
    ],
    duration: '5–7 hari kerja',
    featured: false,
  },
  {
    name: 'Professional',
    price: '6,5',
    unit: 'juta',
    note: 'Mulai dari, untuk gedung / gudang ≤ 1.500 m²',
    features: [
      'Semua fitur Basic',
      'Pemodelan 3D (ETABS / SAP2000)',
      'Rangka atap baja',
      'Gambar kerja struktur (DWG + PDF)',
      'Rencana Anggaran Biaya struktur',
      '3× revisi',
    ],
    duration: '7–14 hari kerja',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '',
    note: 'Gedung bertingkat, industri, & proyek kompleks',
    features: [
      'Semua fitur Professional',
      'Analisis dinamik & pushover',
      'Tanda tangan tenaga ahli (SKK)',
      'Pendampingan PBG / SLF',
      'Asistensi lapangan',
      'Revisi sesuai kontrak',
    ],
    duration: 'Sesuai jadwal proyek',
    featured: false,
  },
];

// Foto portofolio masih foto stok (Pexels) — GANTI dengan foto proyek asli.
export const projects = [
  { title: 'Gedung Kantor 8 Lantai', category: 'Gedung', location: 'Jakarta Selatan', area: '9.600 m²', year: 2025, image: '/images/prj-kantor.webp' },
  { title: 'Gudang Logistik Bentang 40 m', category: 'Baja', location: 'Cikarang, Bekasi', area: '6.000 m²', year: 2025, image: '/images/prj-gudang.webp' },
  { title: 'Rumah Sakit Tipe C', category: 'Gedung', location: 'Semarang', area: '12.400 m²', year: 2024, image: '/images/prj-rs.webp' },
  { title: 'Rumah 2 Lantai Rangka Baja', category: 'Hunian', location: 'Tangerang Selatan', area: '420 m²', year: 2024, image: '/images/prj-rumah.webp' },
  { title: 'Pabrik Pengolahan Makanan', category: 'Industri', location: 'Karawang', area: '8.800 m²', year: 2023, image: '/images/prj-pabrik.webp' },
  { title: 'Apartemen 15 Lantai', category: 'Gedung Tinggi', location: 'Surabaya', area: '21.000 m²', year: 2023, image: '/images/prj-tower.webp' },
];

export const team = [
  { name: 'Ir. Jack Hartono, M.T.', role: 'Principal Engineer', cert: 'SKK Ahli Utama Teknik Bangunan Gedung' },
  { name: 'Rina Kusuma, S.T., M.T.', role: 'Lead Structural Engineer', cert: 'SKK Ahli Madya Teknik Bangunan Gedung' },
  { name: 'Dimas Pratama, S.T.', role: 'Steel Structure Engineer', cert: 'SKK Ahli Muda Teknik Bangunan Gedung' },
  { name: 'Ayu Lestari, S.T.', role: 'Drafter & BIM Specialist', cert: 'Autodesk Certified Professional' },
];

export const testimonials = [
  {
    quote: 'Perhitungannya detail dan efisien. Volume besi turun hampir 15% dibanding desain awal kami, tanpa kompromi keamanan.',
    name: 'Hendra Wijaya',
    role: 'Direktur, PT Bumi Karya Konstruksi',
  },
  {
    quote: 'Responsif dan tepat waktu. Dokumen struktur langsung diterima saat pengajuan PBG tanpa revisi besar.',
    name: 'Sari Anggraini',
    role: 'Project Manager, Arkana Land',
  },
  {
    quote: 'Gambar kerjanya jelas sehingga tim lapangan tidak bingung. Komunikasi dengan engineer juga enak.',
    name: 'Budi Santoso',
    role: 'Kontraktor, CV Sinar Baja',
  },
];

export const faqs = [
  {
    q: 'Data apa saja yang perlu saya siapkan?',
    a: 'Minimal gambar arsitektur (denah, tampak, potongan) dan lokasi proyek. Data tanah (sondir/SPT) sangat disarankan untuk desain pondasi; jika belum ada, kami bantu arahkan.',
  },
  {
    q: 'Apakah dokumen bisa dipakai untuk pengajuan PBG?',
    a: 'Bisa. Laporan perhitungan dan gambar kerja disusun sesuai format yang umum diminta dinas, dan dapat ditandatangani tenaga ahli bersertifikat (paket Enterprise atau add-on).',
  },
  {
    q: 'Berapa lama waktu pengerjaannya?',
    a: 'Rumah tinggal umumnya 5–7 hari kerja, gedung atau gudang menengah 7–14 hari kerja. Proyek besar menyesuaikan jadwal yang disepakati.',
  },
  {
    q: 'Apakah melayani proyek di luar Jakarta?',
    a: 'Ya. Kami melayani proyek di seluruh Indonesia secara online, dan kunjungan lapangan dapat diatur sesuai kebutuhan.',
  },
  {
    q: 'Bagaimana sistem pembayarannya?',
    a: 'Umumnya DP 50% di awal dan pelunasan 50% sebelum serah terima file final. Untuk proyek besar dapat dibuat termin sesuai progres.',
  },
];
