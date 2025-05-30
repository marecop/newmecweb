// 支援的語言
export type Locale = 'en' | 'zh' | 'zh-TW';

// 字典介面
export interface Dictionary {
  navigation: {
    home: string;
    products: string;
    services: string;
    about: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  products: {
    title: string;
    smartphones: string;
    computers: string;
    tvs: string;
    chips: string;
  };
  services: {
    title: string;
    cloud: string;
    retail: string;
    support: string;
    consulting: string;
  };
  about: {
    title: string;
    description: string;
    leadership: string;
    facility: string;
    facilityDesc: string;
  };
  contact: {
    title: string;
    name: string;
    email: string;
    message: string;
    submit: string;
  };
  footer: {
    copyright: string;
    privacy: string;
    terms: string;
  };
} 