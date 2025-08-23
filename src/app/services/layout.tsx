import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Marketing Services - Web Development, SEO & E-commerce',
  description: 'Professional digital marketing services: custom web development, SEO optimization, e-commerce solutions, brand design, and social media marketing. Get your free quote today!',
  keywords: ['web development services', 'SEO optimization', 'e-commerce development', 'brand design', 'digital marketing services', 'social media marketing'],
  openGraph: {
    title: 'Digital Marketing Services - Digisense',
    description: 'Professional web development, SEO, e-commerce & marketing services.',
    url: 'https://www.digisense.tech/services',
    images: [{ url: '/og-services.jpg', width: 1200, height: 630, alt: 'Digisense Services' }],
  },
  alternates: { canonical: 'https://www.digisense.tech/services' },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}