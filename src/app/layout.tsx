import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';

import './globals.css';

import { Footer } from '@/components/layout/Footer';
import { Menu } from '@/components/layout/Menu';
import { fetchNavigations } from '@/server/api';

const roboto = Roboto({
  subsets: ['latin'],
  display: 'swap',
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: '2DIGITS',
  description: '2DIGITS Development Case',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const navigations = await fetchNavigations();
  const menuItems = navigations.find((nav) => nav.slug === 'header')?.items || [];
  const footerItems = navigations.find((nav) => nav.slug === 'footer')?.items || [];

  return (
    <html lang="en" className={roboto.variable}>
      <body>
        <Menu items={menuItems} />

        <main className="min-h-[calc(100vh-10rem)]">{children}</main>

        <Footer items={footerItems} />
      </body>
    </html>
  );
}
