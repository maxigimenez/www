import type { Metadata } from 'next';
import '@/app/globals.css';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Maxi Gimenez',
  description: 'Engineering Manager & Team Lead. I build tools, lead teams, and write about the craft of software engineering.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Navigation />
        <main className="container flex-1 py-10 md:py-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
