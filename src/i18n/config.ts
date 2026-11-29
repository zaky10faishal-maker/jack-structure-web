// Konfigurasi bahasa situs
export const languages = {
  id: { label: 'Indonesia', short: 'ID', htmlLang: 'id', ogLocale: 'id_ID', path: '/' },
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US', path: '/en/' },
  zh: { label: '中文', short: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN', path: '/zh/' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'id';
export const langList = Object.keys(languages) as Lang[];
