import type { Metadata } from 'next';
import '@/app/globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Maxi Gimenez',
  description: 'Engineering Manager & Team Lead. I build tools, lead teams, and write about the craft of software engineering.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="container font-sans antialiased">
        <header className="border-b border-foreground py-5 sm:py-7">
          <Link href="/" className="text-xl sm:text-2xl tracking-tighter font-bold">Maxi Gimenez</Link>
        </header>
        <main className="py-10 md:py-16">{children}</main>
      </body>
    </html>
  );
}
