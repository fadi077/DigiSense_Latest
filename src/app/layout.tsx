import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./index.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Digisense - Premier Digital Marketing & Web Development Agency",
    template: "%s | Digisense - Digital Marketing Agency"
  },
  description: "Transform your business with Digisense's expert digital marketing, web development, and e-commerce solutions. Serving 100+ clients with 95% success rate. Get your free consultation today!",
  keywords: ["digital marketing agency", "web development", "e-commerce solutions", "SEO services", "social media marketing", "brand design", "online marketing", "website design", "digital transformation", "business growth"],
  authors: [{ name: "Digisense Team" }],
  creator: "Digisense Digital Marketing Agency",
  publisher: "Digisense",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000',
    title: 'Digisense - Premier Digital Marketing & Web Development Agency',
    description: 'Transform your business with expert digital marketing, web development, and e-commerce solutions. 100+ satisfied clients, 95% success rate.',
    siteName: 'Digisense',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Digisense - Digital Marketing Agency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digisense - Premier Digital Marketing & Web Development Agency',
    description: 'Transform your business with expert digital marketing solutions. 100+ clients, 95% success rate.',
    images: ['/twitter-image.jpg'],
    creator: '@digisense_tech',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
