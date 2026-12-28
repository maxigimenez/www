import type { Metadata } from 'next';
import '@/app/globals.css';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="container font-sans antialiased">
        <header className="pt-6 sm:pt-10">
          <Link href="/" className="inline-block">
            <img src="/avatar-pixel.png" alt="Maxi Gimenez, home" width={96} height={96} />
          </Link>
        </header>
        <main className="py-10 md:py-12">{children}</main>
      </body>
    </html>
  );
}
