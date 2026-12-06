// Portofolio proyek asli (sumber: feed Instagram @jasastruktur.str).
// Data teknis & identitas proyek telah disamarkan. Urutan = urutan tampil.
import type { Lang } from '../i18n/config';

export type ProjectCat = 'hunian' | 'industri' | 'baja' | 'infrastruktur' | 'komersial' | 'publik';
export const projectCats: ProjectCat[] = ['hunian', 'industri', 'baja', 'infrastruktur', 'komersial', 'publik'];

export const projects: { cat: ProjectCat; image: string; title: Record<Lang, string>; location: Record<Lang, string> }[] = [
  { cat: 'publik', image: '/images/portfolio/masjid-jateng-hd.webp', title: { id: 'Masjid', en: 'Mosque', zh: '清真寺' }, location: { id: 'Jawa Tengah', en: 'Central Java', zh: '中爪哇' } },
  { cat: 'baja', image: '/images/portfolio/hanggar-padel-hd.webp', title: { id: 'Hanggar Padel Court', en: 'Padel Court Hangar', zh: 'Padel 网球场机库' }, location: { id: 'Jakarta Selatan', en: 'South Jakarta', zh: '南雅加达' } },
  { cat: 'industri', image: '/images/portfolio/factory-purwakarta-hd.webp', title: { id: 'Factory', en: 'Factory', zh: '工厂' }, location: { id: 'Purwakarta', en: 'Purwakarta', zh: 'Purwakarta' } },
  { cat: 'infrastruktur', image: '/images/portfolio/pipe-bridge-hd.webp', title: { id: 'Pipe Bridge', en: 'Pipe Bridge', zh: '管桥' }, location: { id: 'Tangerang Selatan', en: 'South Tangerang', zh: '南丹格朗' } },
  { cat: 'publik', image: '/images/portfolio/taman-joyokartan-hd.webp', title: { id: 'Taman Joyokartan', en: 'Joyokartan Park', zh: 'Joyokartan 公园' }, location: { id: 'Surakarta', en: 'Surakarta', zh: 'Surakarta' } },
  { cat: 'komersial', image: '/images/portfolio/toko-butik-yogya-hd.webp', title: { id: 'Toko Butik', en: 'Boutique Store', zh: '精品店' }, location: { id: 'Yogyakarta', en: 'Yogyakarta', zh: 'Yogyakarta' } },
  { cat: 'hunian', image: '/images/portfolio/rumah-bogor-hd.webp', title: { id: 'Rumah Tinggal', en: 'Residential House', zh: '住宅' }, location: { id: 'Bogor', en: 'Bogor', zh: 'Bogor' } },
  { cat: 'infrastruktur', image: '/images/portfolio/perancah-kalimantan-hd.webp', title: { id: 'Perancah Jembatan', en: 'Bridge Scaffolding', zh: '桥梁脚手架' }, location: { id: 'Kalimantan', en: 'Kalimantan', zh: 'Kalimantan' } },
  { cat: 'baja', image: '/images/portfolio/tennis-court-jaksel-hd.webp', title: { id: 'Tennis Court', en: 'Tennis Court', zh: '网球场' }, location: { id: 'Jakarta Selatan', en: 'South Jakarta', zh: '南雅加达' } },
  { cat: 'komersial', image: '/images/portfolio/resto-surabaya-hd.webp', title: { id: 'Resto', en: 'Restaurant', zh: '餐厅' }, location: { id: 'Surabaya', en: 'Surabaya', zh: 'Surabaya' } },
  { cat: 'industri', image: '/images/portfolio/boiler-purwakarta-hd.webp', title: { id: 'Struktur Boiler', en: 'Boiler Structure', zh: '锅炉结构' }, location: { id: 'Purwakarta', en: 'Purwakarta', zh: 'Purwakarta' } },
  { cat: 'hunian', image: '/images/portfolio/kos-sleman-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Sleman', en: 'Sleman', zh: 'Sleman' } },
  { cat: 'industri', image: '/images/portfolio/factory-bandung-hd.webp', title: { id: 'Factory', en: 'Factory', zh: '工厂' }, location: { id: 'Bandung', en: 'Bandung', zh: 'Bandung' } },
  { cat: 'baja', image: '/images/portfolio/padel-atap-hd.webp', title: { id: 'Atap Baja Padel Court', en: 'Padel Court Steel Roof', zh: 'Padel 网球场钢屋顶' }, location: { id: 'Jakarta Selatan', en: 'South Jakarta', zh: '南雅加达' } },
  { cat: 'infrastruktur', image: '/images/portfolio/perancah-malang-hd.webp', title: { id: 'Perancah Jembatan', en: 'Bridge Scaffolding', zh: '桥梁脚手架' }, location: { id: 'Malang', en: 'Malang', zh: 'Malang' } },
  { cat: 'hunian', image: '/images/portfolio/rumah-tegal-hd.webp', title: { id: 'Rumah Tinggal', en: 'Residential House', zh: '住宅' }, location: { id: 'Tegal', en: 'Tegal', zh: 'Tegal' } },
  { cat: 'industri', image: '/images/portfolio/factory-banten-hd.webp', title: { id: 'Factory', en: 'Factory', zh: '工厂' }, location: { id: 'Banten', en: 'Banten', zh: 'Banten' } },
  { cat: 'baja', image: '/images/portfolio/padel-roof-hd.webp', title: { id: 'Padel Court Roof', en: 'Padel Court Roof', zh: 'Padel 网球场屋顶' }, location: { id: 'Jakarta Selatan', en: 'South Jakarta', zh: '南雅加达' } },
  { cat: 'hunian', image: '/images/portfolio/kos-tangerang-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Tangerang', en: 'Tangerang', zh: 'Tangerang' } },
  { cat: 'industri', image: '/images/portfolio/gudang-sleman-hd.webp', title: { id: 'Gudang', en: 'Warehouse', zh: '仓库' }, location: { id: 'Sleman', en: 'Sleman', zh: 'Sleman' } },
  { cat: 'hunian', image: '/images/portfolio/rumah-temanggung-hd.webp', title: { id: 'Rumah Tinggal', en: 'Residential House', zh: '住宅' }, location: { id: 'Temanggung', en: 'Temanggung', zh: 'Temanggung' } },
  { cat: 'industri', image: '/images/portfolio/factory-tangerang-hd.webp', title: { id: 'Factory', en: 'Factory', zh: '工厂' }, location: { id: 'Tangerang', en: 'Tangerang', zh: 'Tangerang' } },
  { cat: 'hunian', image: '/images/portfolio/kos-majalengka-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Majalengka', en: 'Majalengka', zh: 'Majalengka' } },
  { cat: 'baja', image: '/images/portfolio/padel-court-hd.webp', title: { id: 'Padel Court', en: 'Padel Court', zh: 'Padel 网球场' }, location: { id: '', en: '', zh: '' } },
  { cat: 'hunian', image: '/images/portfolio/rumah-bantul-hd.webp', title: { id: 'Rumah Tinggal', en: 'Residential House', zh: '住宅' }, location: { id: 'Bantul', en: 'Bantul', zh: 'Bantul' } },
  { cat: 'hunian', image: '/images/portfolio/kos-surakarta-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Surakarta', en: 'Surakarta', zh: 'Surakarta' } },
  { cat: 'industri', image: '/images/portfolio/factory-purwakarta-2-hd.webp', title: { id: 'Factory', en: 'Factory', zh: '工厂' }, location: { id: 'Purwakarta', en: 'Purwakarta', zh: 'Purwakarta' } },
  { cat: 'hunian', image: '/images/portfolio/rumah-tangerang-hd.webp', title: { id: 'Rumah Tinggal', en: 'Residential House', zh: '住宅' }, location: { id: 'Tangerang', en: 'Tangerang', zh: 'Tangerang' } },
  { cat: 'hunian', image: '/images/portfolio/kos-bogor-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Bogor', en: 'Bogor', zh: 'Bogor' } },
  { cat: 'hunian', image: '/images/portfolio/kos-sukoharjo-hd.webp', title: { id: 'Kos', en: 'Boarding House', zh: '出租公寓' }, location: { id: 'Sukoharjo', en: 'Sukoharjo', zh: 'Sukoharjo' } },
];
