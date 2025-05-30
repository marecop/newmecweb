import { getDictionary } from '@/lib/i18n';
import { Metadata } from 'next';
import { Locale, Dictionary } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Services from '@/components/Services';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return {
    title: `${dictionary.services.title} - Marcus Elam Corporation (MEC)`,
    description: 'Discover MEC services including cloud solutions, retail stores, technical support and business consulting.',
  };
}

export default async function ServicesPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar dictionary={dictionary} lang={lang} />
      
      <main className="flex-grow pt-16">
        <Services dictionary={dictionary} lang={lang} />
      </main>
      
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
} 