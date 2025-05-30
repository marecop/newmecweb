import { getDictionary } from '@/lib/i18n';
import { Metadata } from 'next';
import { Locale, Dictionary } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import About from '@/components/About';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return {
    title: `${dictionary.about.title} - Marcus Elam Corporation (MEC)`,
    description: 'Learn about MEC, our leadership team, our mission and our state-of-the-art facilities.',
  };
}

export default async function AboutPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar dictionary={dictionary} lang={lang} />
      
      <main className="flex-grow pt-16">
        <About dictionary={dictionary} lang={lang} />
      </main>
      
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
} 