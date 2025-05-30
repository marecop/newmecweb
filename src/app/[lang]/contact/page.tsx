import { getDictionary } from '@/lib/i18n';
import { Metadata } from 'next';
import { Locale, Dictionary } from '@/types';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';

type PageProps = {
  params: Promise<{ lang: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return {
    title: `${dictionary.contact.title} - Marcus Elam Corporation (MEC)`,
    description: 'Get in touch with MEC. Contact us for support, inquiries, and partnership opportunities.',
  };
}

export default async function ContactPage({ params }: PageProps) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as Locale;
  const dictionary = await getDictionary(lang);
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar dictionary={dictionary} lang={lang} />
      
      <main className="flex-grow pt-16">
        <Contact dictionary={dictionary} lang={lang} />
      </main>
      
      <Footer dictionary={dictionary} lang={lang} />
    </div>
  );
} 