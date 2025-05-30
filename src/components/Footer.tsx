'use client';

import { Dictionary, Locale } from '@/types';
import { localeNames } from '@/lib/i18n';
import Image from 'next/image';
import Link from 'next/link';
import { FiTwitter, FiInstagram, FiFacebook, FiLinkedin, FiYoutube } from 'react-icons/fi';

interface FooterProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Footer({ dictionary, lang }: FooterProps) {
  // 社交媒體鏈接
  const socialLinks = [
    { icon: <FiTwitter className="h-5 w-5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <FiFacebook className="h-5 w-5" />, href: "https://facebook.com", label: "Facebook" },
    { icon: <FiInstagram className="h-5 w-5" />, href: "https://instagram.com", label: "Instagram" },
    { icon: <FiLinkedin className="h-5 w-5" />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <FiYoutube className="h-5 w-5" />, href: "https://youtube.com", label: "YouTube" },
  ];

  // 頁尾導航項目
  const footerNavItems = [
    { key: 'home', label: dictionary.navigation.home, href: `/${lang}` },
    { key: 'products', label: dictionary.navigation.products, href: `/${lang}#products` },
    { key: 'services', label: dictionary.navigation.services, href: `/${lang}#services` },
    { key: 'about', label: dictionary.navigation.about, href: `/${lang}#about` },
    { key: 'contact', label: dictionary.navigation.contact, href: `/${lang}#contact` },
    { key: 'privacy', label: dictionary.footer.privacy, href: `/${lang}/privacy` },
    { key: 'terms', label: dictionary.footer.terms, href: `/${lang}/terms` },
  ];

  // 語言選項
  const languageOptions = [
    { code: 'en', name: localeNames.en },
    { code: 'zh', name: localeNames.zh },
    { code: 'zh-TW', name: localeNames['zh-TW'] }
  ];

  return (
    <footer className="bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo 和公司簡介 */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <Image
                src="/logo-removebg.png"
                alt="MEC Logo"
                width={50}
                height={50}
                className="h-12 w-auto dark:hidden"
              />
              <Image
                src="/logowhite.png"
                alt="MEC Logo"
                width={50}
                height={50}
                className="h-12 w-auto hidden dark:block"
              />
              <span className="text-xl font-bold ml-2">MEC</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Marcus Elam Corporation
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 導航鏈接 */}
          <div className="col-span-1 md:col-span-2">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase mb-4">
                  {dictionary.navigation.products}
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link href={`/${lang}#smartphones`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.products.smartphones}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#computers`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.products.computers}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#aircraft`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.products.aircraft}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#trains`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.products.trains}
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase mb-4">
                  {dictionary.navigation.services}
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link href={`/${lang}#airlines`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.services.airlines}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#railways`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.services.railways}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#support`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.services.support}
                    </Link>
                  </li>
                  <li>
                    <Link href={`/${lang}#consulting`} className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm">
                      {dictionary.services.consulting}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 聯絡資訊與語言選擇 */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase mb-4">
              {dictionary.navigation.contact}
            </h3>
            <ul className="space-y-3 mb-6">
              <li className="text-gray-600 dark:text-gray-400 text-sm">
                1234 Tech Avenue
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm">
                San Francisco, CA 94107
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm">
                +1 (555) 123-4567
              </li>
              <li className="text-gray-600 dark:text-gray-400 text-sm">
                info@mecorp.com
              </li>
            </ul>
            
            {/* 語言選擇 */}
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200 tracking-wider uppercase mb-3">
              Language
            </h3>
            <ul className="space-y-2">
              {languageOptions.map((option) => (
                <li key={option.code}>
                  <Link 
                    href={`/${option.code}`} 
                    className={`text-sm ${
                      lang === option.code 
                        ? 'text-yellow-600 dark:text-yellow-500 font-medium' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {option.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 底部版權及鏈接 */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 md:mb-0">
              {dictionary.footer.copyright}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {footerNavItems.map((item) => (
                <Link 
                  key={item.key} 
                  href={item.href}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
} 