// app/layout.tsx

import { ReactNode } from 'react';
import "./index.css"; // your Tailwind CSS file

import Navbar from '@/src/app/components/Navbar';  // or wherever your Navbar is
import Footer from '@/src/app/components/Footer';  // or wherever your Footer is

// (Optional) Provide metadata for the entire app
export const metadata = {
  title: 'My Next App',
  description: 'An example Next.js application',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
