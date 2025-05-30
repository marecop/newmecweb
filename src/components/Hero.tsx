'use client';

import { Dictionary, Locale } from '@/types';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface HeroProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Hero({ dictionary, lang }: HeroProps) {
  // 即使沒有 framer-motion，我們仍然可以使用 CSS 過渡來實現一些基本動畫
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* 背景 */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/mecpark3.jpg)' }}
        />
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />
      </div>

      {/* 內容 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex flex-col justify-center">
        <div className={`max-w-3xl transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            {dictionary.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8">
            {dictionary.hero.subtitle}
          </p>
          <Link 
            href={`/${lang}#products`}
            className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-gray-900 rounded-md font-medium text-lg transition-colors duration-300 inline-block"
          >
            {dictionary.hero.cta}
          </Link>
        </div>
      </div>

      {/* 底部漸變 */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-950 to-transparent" />
    </section>
  );
} 