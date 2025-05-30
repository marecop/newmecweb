import { getDictionary } from '@/lib/i18n';
import { Metadata } from 'next';
import { Locale, Dictionary } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { promises as fs } from 'fs';
import path from 'path';
import { 
  FiSmartphone, 
  FiShoppingBag, 
  FiCloud, 
  FiCpu, 
  FiMonitor, 
  FiTv,
  FiBriefcase,
  FiGlobe,
  FiInfo,
  FiExternalLink
} from 'react-icons/fi';
import { redirect } from 'next/navigation';

type PageProps = {
  params: Promise<{ lang: string }>;
  searchParams?: { redirect?: string };
};

type AnnouncementContent = {
  id: string;
  date: string;
  order: number;
  title: {
    [key in Locale]: string;
  };
  content: {
    [key in Locale]: string;
  };
  thumbnailImage: string;
  tags: string[];
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return {
    title: `Announcements - Marcus Elam Corporation (MEC)`,
    description: 'Latest news and announcements from Marcus Elam Corporation.',
  };
}

async function getAnnouncements(): Promise<AnnouncementContent[]> {
  const announcementsDir = path.join(process.cwd(), 'src/app/[lang]/announcements/content');
  const files = await fs.readdir(announcementsDir);
  
  const announcements = await Promise.all(
    files
      .filter(file => file.endsWith('.json'))
      .map(async (file) => {
        const content = await fs.readFile(path.join(announcementsDir, file), 'utf8');
        return JSON.parse(content) as AnnouncementContent;
      })
  );
  
  // 根據 order 屬性進行排序（小的在前）
  return announcements.sort((a, b) => a.order - b.order);
}

// 根據標籤選擇合適的圖標
const getIconForAnnouncement = (tags: string[]) => {
  if (tags.includes('smartphones')) return <FiSmartphone className="w-full h-full" />;
  if (tags.includes('retail') || tags.includes('stores')) return <FiShoppingBag className="w-full h-full" />;
  if (tags.includes('cloud')) return <FiCloud className="w-full h-full" />;
  if (tags.includes('chips') || tags.includes('semiconductors')) return <FiCpu className="w-full h-full" />;
  if (tags.includes('computers')) return <FiMonitor className="w-full h-full" />;
  if (tags.includes('tvs')) return <FiTv className="w-full h-full" />;
  if (tags.includes('business')) return <FiBriefcase className="w-full h-full" />;
  if (tags.includes('global') || tags.includes('Shanghai')) return <FiGlobe className="w-full h-full" />;
  
  // 默認圖標
  return <FiInfo className="w-full h-full" />;
};

// 新聞網站 URL
const NEWS_WEBSITE_URL = 'https://news.flaps1f.com';

export default async function AnnouncementsPage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  // 檢查是否需要自動重定向
  if (searchParams?.redirect === 'true') {
    redirect(NEWS_WEBSITE_URL);
  }
  
  const announcements = await getAnnouncements();
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang === 'zh' ? 'zh-CN' : 'zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar dictionary={dictionary} lang={lang} />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              {lang === 'en' ? 'Announcements' : lang === 'zh' ? '公告' : '公告'}
            </h1>
            <div className="h-1 w-20 bg-yellow-500 mx-auto mb-8"></div>
            <p className="max-w-3xl mx-auto text-lg text-gray-600 dark:text-gray-400 mb-4">
              {lang === 'en' 
                ? 'Latest news and updates from Marcus Elam Corporation' 
                : lang === 'zh' 
                  ? '马库斯·伊拉姆公司的最新消息和更新' 
                  : '馬可士易蘭公司的最新消息和更新'}
            </p>
            
            {/* 重定向到新聞網站的按鈕 */}
            <div className="mt-6 mb-12">
              <a 
                href={NEWS_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-md transition-colors duration-300"
              >
                <span className="mr-2">
                  {lang === 'en' 
                    ? 'Visit Our News Portal' 
                    : lang === 'zh' 
                      ? '访问我们的新闻门户' 
                      : '訪問我們的新聞門戶'}
                </span>
                <FiExternalLink className="w-5 h-5" />
              </a>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
                {lang === 'en' 
                  ? 'For complete news archive and more details, visit our official news portal.' 
                  : lang === 'zh' 
                    ? '欲了解完整新闻存档和更多详情，请访问我们的官方新闻门户。' 
                    : '欲了解完整新聞存檔和更多詳情，請訪問我們的官方新聞門戶。'}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {announcements.map(announcement => (
              <div 
                key={announcement.id}
                className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 flex items-center justify-center bg-yellow-50 dark:bg-gray-800">
                  <div className="w-24 h-24 text-yellow-500">
                    {getIconForAnnouncement(announcement.tags)}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                    {formatDate(announcement.date)}
                  </div>
                  <h2 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                    {announcement.title[lang]}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {announcement.content[lang]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {announcement.tags.map(tag => (
                      <span 
                        key={tag} 
                        className="inline-block bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs px-2 py-1 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <a 
                      href={`${NEWS_WEBSITE_URL}?id=${announcement.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-yellow-500 hover:text-yellow-600"
                    >
                      <span className="mr-1">
                        {lang === 'en' 
                          ? 'Read more' 
                          : lang === 'zh' 
                            ? '阅读更多' 
                            : '閱讀更多'}
                      </span>
                      <FiExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* 底部重定向提示 */}
          <div className="mt-16 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {lang === 'en' 
                ? 'For more comprehensive news and announcements, please visit:' 
                : lang === 'zh' 
                  ? '更多全面的新闻和公告，请访问：' 
                  : '更多全面的新聞和公告，請訪問：'}
            </p>
            <a 
              href={NEWS_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl font-bold text-yellow-500 hover:text-yellow-600 flex items-center justify-center"
            >
              <span className="mr-2">news.flaps1f.com</span>
              <FiExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </main>
      
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
} 