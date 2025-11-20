import Header from '@/components/landing/Header';
import Hero from '@/components/landing/Hero';
import Services from '@/components/landing/Services';
import Testimonials from '@/components/landing/Testimonials';
import ContactForm from '@/components/landing/ContactForm';
import Footer from '@/components/landing/Footer';
import MapSection from '@/components/landing/MapSection';
import MobileNav from '@/components/landing/MobileNav';
import { content } from '@/lib/content';

export default function Home({ searchParams }: { searchParams?: { [key: string]: string | string[] | undefined } }) {
  const lang = searchParams?.lang === 'fr' ? 'fr' : 'en';
  const c = content[lang];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header content={c.header} />
      <main className="flex-1 pb-20 md:pb-0">
        <Hero content={c.hero} />
        <Services content={c.services} />
        <MapSection content={c.map} />
        <Testimonials content={c.testimonials} />
        <ContactForm content={c.contact} />
      </main>
      <Footer content={c.footer} />
      <MobileNav content={c.header} />
    </div>
  );
}
