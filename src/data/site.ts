// =====================================================================
//  DATA UMUM JACK STRUCTURE (tidak bergantung bahasa)
//  Teks per bahasa ada di src/i18n/content.ts
// =====================================================================

export const company = {
  name: 'Jack Structure',
  // Nomor utama dipakai untuk semua tombol WhatsApp
  whatsapp: '6282314699620',
  whatsappDisplay: '0823-1469-9620',
  whatsapp2: '6282146042965',
  whatsapp2Display: '0821-4604-2965',
  email: 'jasahitungs@gmail.com',
  instagram: 'https://www.instagram.com/jasastruktur.str',
  instagramHandle: '@jasastruktur.str',
};

export const waLink = (text: string, number = company.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

// Urutan harus sama dengan urutan teks di content.ts
export const navHrefs = ['#tentang', '#layanan', '#portofolio', '#harga', '#testimoni', '#faq'];

export const statValues: { value?: number; text?: string; suffix?: string }[] = [
  { value: 4 },
  { value: 8, suffix: '+' },
  { text: '2×' },
  { text: 'SNI' },
];

export const serviceMeta = [
  { icon: 'building', image: '/images/svc-gedung.webp' },
  { icon: 'warehouse', image: '/images/svc-baja.webp' },
  { icon: 'foundation', image: '/images/svc-pondasi.webp' },
  { icon: 'blueprint', image: '/images/svc-ded.webp' },
  { icon: 'shield', image: '/images/svc-audit.webp' },
  { icon: 'document', image: '/images/svc-pbg.webp' },
];

export const pricingMeta = [
  { price: '1,9', priceEn: '1.9', priceZh: '190', unit: true, featured: false },
  { price: '4,8', priceEn: '4.8', priceZh: '480', unit: true, featured: true },
  { price: null, priceEn: null, priceZh: null, unit: false, featured: false },
];

// Hasil pemodelan dari proyek asli (sumber: feed Instagram @jasastruktur.str).
export const projectImages = [
  '/images/portfolio/rumah-bogor-hd.webp',
  '/images/portfolio/kos-sleman-hd.webp',
  '/images/portfolio/factory-banten-hd.webp',
  '/images/portfolio/factory-purwakarta-hd.webp',
  '/images/portfolio/factory-tangerang-hd.webp',
  '/images/portfolio/hanggar-padel-hd.webp',
  '/images/portfolio/padel-atap-hd.webp',
  '/images/portfolio/padel-roof-hd.webp',
  '/images/portfolio/factory-bandung-hd.webp',
  '/images/portfolio/pipe-bridge-hd.webp',
  '/images/portfolio/masjid-jateng-hd.webp',
  '/images/portfolio/padel-court-hd.webp',
];

export const team = [
  { name: 'Muhammad Zaky Faishal, S.T.' },
  { name: 'Rifki Alfirahman, S.T., M.Eng.' },
  { name: 'Yosa Rafi Takabeya, S.T.' },
  { name: 'Pradhitya Eka Pratama, S.T.' },
];

export const testimonialImages = [{ image: '/images/testimoni/paul.webp', width: 904, height: 1075, name: 'Bapak Paul' }];
export const fieldUpdateImage = '/images/testimoni/kartosuro.webp';
