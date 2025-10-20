import Link from 'next/link';

import type { MenuItem } from '@/types/MenuItem';

export type FooterProps = {
  items: Array<MenuItem>;
};

export function Footer({ items }: FooterProps) {
  return (
    <footer className="w-full bg-gradient-to-r from-tertiary to-background-dark py-4 text-tertiary-foreground">
      <div className="mx-auto flex h-12 max-w-7xl flex-col items-center justify-center gap-3 px-4 text-sm sm:flex-row sm:justify-start sm:gap-8 sm:px-6 lg:px-8">
        {items.map((item) => (
          <Link key={item.id} href={`/${item.link}`} className="transition hover:opacity-80">
            {item.title}
          </Link>
        ))}
      </div>
    </footer>
  );
}
