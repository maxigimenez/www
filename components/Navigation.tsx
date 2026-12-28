'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/blog', label: 'Blog' },
  { href: '/projects', label: 'Projects' },
  { href: '/timeline', label: 'Timeline' },
];

export function Navigation() {
  const pathname = usePathname();
  return (
    <header className="container">
      <div className="border-b border-foreground py-5 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Link href="/" className="font-serif text-3xl tracking-tighter font-bold italic">
          Maxi Gimenez
        </Link>
        <nav className="flex justify-between gap-3 sm:gap-8 text-sm">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'location' : undefined}
              className="py-1 underline-offset-8 hover:underline aria-[current]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
