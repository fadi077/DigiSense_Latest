import { ReactNode } from 'react';
import "./index.css"; // your Tailwind CSS file
import Head from 'next/head';

import Navbar from '../app/components/Navbar';   
import Footer from '../app/components/Footer';

// (Optional) Provide metadata for the entire app
export const metadata = {
  title: 'Digi Sense',
  description: 'Digi Sense is a leading web-based agency specializing in innovative digital solutions. Our expert team offers comprehensive services in web development, digital marketing, and SEO strategies to elevate your online presence. Partner with us to transform your digital landscape and achieve measurable results',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <Head>
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Digi Sense",
            "url": "https://www.digisense.tech",
            "logo": "https://www.digisense.tech/new-logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+923038087433",
              "contactType": "Customer Service"
            }
          })}
        </script>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-L9Y09TPW7X"></script>
        <script>
          {`window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-L9Y09TPW7X');`}
        </script>
      </Head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
