import type { Metadata } from 'next';
import Header from './components/Header';
import Development from './components/Development';
import Industries from './components/Industries';
import Feedback from './components/Feedback';
import WhyChoose from './components/WhyChoose';
import FiverrProfileSection from './components/FiverrProfileSection';
import OurWork from './components/OurWork';
import FAQ from './components/FAQ';
import Stats from './components/Stats';
import Process from './components/Process';
import GlobalReachSection from './components/GlobalReachSection';

export const metadata: Metadata = {
  title: 'Home - Premier Digital Marketing & Web Development Services',
  description: 'Digisense is your premier digital marketing agency specializing in web development, SEO, e-commerce, and brand design. Join 100+ satisfied clients with our 95% success rate. Free consultation available!',
  keywords: ['digital marketing agency', 'web development services', 'SEO optimization', 'e-commerce development', 'brand design', 'social media marketing'],
  openGraph: {
    title: 'Digisense - Transform Your Business with Expert Digital Marketing',
    description: 'Premier digital marketing agency with 100+ clients and 95% success rate.',
    url: 'https://www.digisense.tech',
    images: [{ url: '/og-home.jpg', width: 1200, height: 630, alt: 'Digisense Digital Marketing Services' }],
  },
  alternates: { canonical: 'https://www.digisense.tech' },
};

export default function Home() {
  return (
    <>
      <Header />
      <WhyChoose />
      <Stats />
      <FiverrProfileSection />
      <Development />
      <OurWork />
      <GlobalReachSection />
      <Process />
      <Industries />
      <Feedback />
      <FAQ />
    </>
  );
}
