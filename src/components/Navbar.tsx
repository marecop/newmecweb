'use client';

import { Dictionary, Locale } from '@/types';
import { useTheme } from '@/contexts/ThemeContext';
import { getAlternateLocaleUrl, localeNames } from '@/lib/i18n';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { FiMenu, FiX, FiMoon, FiSun, FiGlobe, FiChevronDown, FiExternalLink } from 'react-icons/fi';

interface NavbarProps {
  dictionary: Dictionary;
  lang: Locale;
}

export default function Navbar({ dictionary, lang }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const pathname = usePathname();
  const langMenuRef = useRef<HTMLDivElement>(null);
  
  // 關閉語言選單當點擊其他地方
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  
  // 新聞網站 URL
  const NEWS_WEBSITE_URL = 'https://news.flaps1f.com';
  
  // 導航項目
  const navItems = [
    { key: 'home', label: dictionary.navigation.home, href: `/${lang}` },
    { key: 'products', label: dictionary.navigation.products, href: `/${lang}/products` },
    { key: 'services', label: dictionary.navigation.services, href: `/${lang}/services` },
    { 
      key: 'announcements', 
      label: lang === 'en' ? 'Announcements' : lang === 'zh' ? '公告' : '公告', 
      href: NEWS_WEBSITE_URL,
      isExternal: true
    },
    { key: 'about', label: dictionary.navigation.about, href: `/${lang}/about` },
    { key: 'contact', label: dictionary.navigation.contact, href: `/${lang}/contact` },
  ];

  // 語言選項
  const languageOptions = [
    { code: 'en' as Locale, name: localeNames.en },
    { code: 'zh' as Locale, name: localeNames.zh },
    { code: 'zh-TW' as Locale, name: localeNames['zh-TW'] }
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href={`/${lang}`} className="flex items-center">
              <Image
                src={theme === 'dark' ? '/logowhite.png' : '/logo-removebg.png'}
                alt="MEC Logo"
                width={40}
                height={40}
                className="h-10 w-auto mr-2"
              />
              <span className="text-xl font-semibold">MEC</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 items-center">
            {navItems.map((item) => (
              item.isExternal ? (
                <a 
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white px-2 py-1 rounded-md text-sm font-medium transition-colors flex items-center"
                >
                  {item.label}
                  <FiExternalLink className="ml-1 h-3 w-3" />
                </a>
              ) : (
                <Link 
                  key={item.key}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white px-2 py-1 rounded-md text-sm font-medium transition-colors"
                >
                  {item.label}
                </Link>
              )
            ))}
            
            {/* Language Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white p-2 rounded-md"
                aria-label="Select language"
              >
                <FiGlobe className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium">{localeNames[lang as keyof typeof localeNames]}</span>
                <FiChevronDown className="h-4 w-4 ml-1" />
              </button>
              
              {/* Language Menu */}
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {languageOptions.map((option) => (
                      <Link
                        key={option.code}
                        href={getAlternateLocaleUrl(pathname, option.code)}
                        className={`block px-4 py-2 text-sm ${
                          lang === option.code 
                            ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' 
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                        onClick={() => setIsLangMenuOpen(false)}
                      >
                        {option.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white p-2 rounded-full"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <FiSun className="h-5 w-5" />
              ) : (
                <FiMoon className="h-5 w-5" />
              )}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-3">
            {/* Language Toggle - Mobile */}
            <div className="relative" ref={langMenuRef}>
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white p-2 rounded-md"
                aria-label="Select language"
              >
                <FiGlobe className="h-5 w-5" />
              </button>
              
              {/* Language Menu - Mobile */}
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1" role="menu" aria-orientation="vertical">
                    {languageOptions.map((option) => (
                      <Link
                        key={option.code}
                        href={getAlternateLocaleUrl(pathname, option.code)}
                        className={`block px-4 py-2 text-sm ${
                          lang === option.code 
                            ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white' 
                            : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                        onClick={() => {
                          setIsLangMenuOpen(false);
                          setIsMenuOpen(false);
                        }}
                      >
                        {option.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Theme Toggle - Mobile */}
            <button 
              onClick={toggleTheme}
              className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white p-2 rounded-full"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <FiSun className="h-5 w-5" />
              ) : (
                <FiMoon className="h-5 w-5" />
              )}
            </button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white focus:outline-none"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <FiX className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <FiMenu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-900 shadow-lg">
          {navItems.map((item) => (
            item.isExternal ? (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
                <FiExternalLink className="ml-1 h-4 w-4" />
              </a>
            ) : (
              <Link
                key={item.key}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            )
          ))}
        </div>
      </div>
    </nav>
  );
} 