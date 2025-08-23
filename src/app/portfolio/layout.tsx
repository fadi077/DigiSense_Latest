import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio - Our Best Digital Marketing Projects & Case Studies',
  description: 'Explore Digisense\'s portfolio of successful digital marketing campaigns, web development projects, and e-commerce solutions. See real results from our 100+ satisfied clients.',
  keywords: ['digital marketing portfolio', 'web development projects', 'case studies', 'client success stories', 'marketing campaigns'],
  openGraph: {
    title: 'Digisense Portfolio - Success Stories & Projects',
    description: 'View our portfolio of successful digital marketing projects and client transformations.',
    url: 'https://www.digisense.tech/portfolio',
    images: [{ url: '/og-portfolio.jpg', width: 1200, height: 630, alt: 'Digisense Portfolio' }],
  },
  alternates: { canonical: 'https://www.digisense.tech/portfolio' },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}