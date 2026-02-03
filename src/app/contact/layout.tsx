import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - Get Your Free Digital Marketing Consultation',
  description: 'Ready to transform your business? Contact Digisense for a free consultation. Get expert digital marketing advice and custom solutions tailored to your needs.',
  keywords: ['contact digisense', 'free consultation', 'digital marketing quote', 'get in touch', 'business consultation'],
  openGraph: {
    title: 'Contact Digisense - Free Digital Marketing Consultation',
    description: 'Get in touch for expert digital marketing advice and custom solutions.',
    url: 'https://www.digisense.tech/contact',
    images: [{ url: '/og-contact.jpg', width: 1200, height: 630, alt: 'Contact Digisense' }],
  },
  alternates: { canonical: 'https://www.digisense.tech/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}