import { getDictionary } from '@/lib/i18n';
import { Metadata } from 'next';
import { Locale, Dictionary } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Link from 'next/link';
import { FiSmartphone, FiCloud, FiBell, FiUsers, FiExternalLink } from 'react-icons/fi';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return {
    title: 'Marcus Elam Corporation (MEC)',
    description: 'Official website of Marcus Elam Corporation - A modern tech company that produces smartphones, computers, smart TVs, and semiconductors.',
  };
}

// 新聞網站 URL
const NEWS_WEBSITE_URL = 'https://news.flaps1f.com';

export default async function Home({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar dictionary={dictionary} lang={lang} />
      
      <main className="flex-grow">
        <Hero dictionary={dictionary} lang={lang} />
        
        {/* Quick Navigation Section */}
        <section className="py-16 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
                {lang === 'en' ? 'Explore MEC' : lang === 'zh' ? '探索MEC' : '探索MEC'}
              </h2>
              <div className="h-1 w-20 bg-yellow-500 mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Link 
                href={`/${lang}/products`}
                className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-full mb-4">
                  <FiSmartphone className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {dictionary.products.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {lang === 'en' 
                    ? 'Explore our innovative products' 
                    : lang === 'zh' 
                      ? '探索我们的创新产品' 
                      : '探索我們的創新產品'}
                </p>
              </Link>
              
              <Link 
                href={`/${lang}/services`}
                className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-full mb-4">
                  <FiCloud className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {dictionary.services.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {lang === 'en' 
                    ? 'Discover our comprehensive services' 
                    : lang === 'zh' 
                      ? '发现我们全面的服务' 
                      : '發現我們全面的服務'}
                </p>
              </Link>
              
              <a 
                href={NEWS_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-full mb-4">
                  <FiBell className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white flex items-center">
                  {lang === 'en' ? 'Announcements' : '公告'}
                  <FiExternalLink className="ml-1 h-4 w-4" />
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {lang === 'en' 
                    ? 'Latest news and updates' 
                    : lang === 'zh' 
                      ? '最新消息和更新' 
                      : '最新消息和更新'}
                </p>
              </a>
              
              <Link 
                href={`/${lang}/about`}
                className="bg-white dark:bg-gray-900 rounded-lg p-8 shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500 rounded-full mb-4">
                  <FiUsers className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                  {dictionary.about.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {lang === 'en' 
                    ? 'Learn more about our company' 
                    : lang === 'zh' 
                      ? '了解更多关于我们公司的信息' 
                      : '了解更多關於我們公司的信息'}
                </p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
} 