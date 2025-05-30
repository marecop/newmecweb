import { Locale, Dictionary } from '../types';
import enDict from '../dictionaries/en.json';
import zhDict from '../dictionaries/zh.json';
import zhTWDict from '../dictionaries/zh-TW.json';

// 預期的語言列表
const locales: Locale[] = ['en', 'zh', 'zh-TW'];

// 字典對象
const dictionaries: Record<Locale, Dictionary> = {
  en: enDict as Dictionary,
  zh: zhDict as Dictionary,
  'zh-TW': zhTWDict as Dictionary
};

// 取得字典
export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  // 確保輸入的語言是支援的
  locale = (locales.includes(locale) ? locale : 'en') as Locale;
  
  return dictionaries[locale];
}

// 取得目前 URL 的語言
export function getCurrentLocale(pathname: string): Locale {
  const segments = pathname.split('/');
  const langSegment = segments[1];
  
  return (locales.includes(langSegment as Locale) ? langSegment : 'en') as Locale;
}

// 語言切換 URL 生成
export function getAlternateLocaleUrl(pathname: string, locale: Locale): string {
  const segments = pathname.split('/');
  segments[1] = locale;
  return segments.join('/');
}

// 檢查是否為有效語言
export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

// 支援的語言列表
export function getSupportedLocales(): Locale[] {
  return [...locales];
}

// 地區化顯示名稱
export const localeNames: Record<Locale, string> = {
  en: 'English',
  zh: '简体中文',
  'zh-TW': '繁體中文'
}; 