'use client';

import { useState } from 'react';

import Image from 'next/image';
import Link from 'next/link';

import { Menu as MenuIcon, X } from 'lucide-react';

import type { MenuItem } from '@/types/MenuItem';

import { IconButton } from '../ui/button/IconButton';

export type MenuProps = {
  items: Array<MenuItem>;
};

export function Menu({ items }: MenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex h-20 w-full items-center bg-background py-2">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          className="flex items-center text-3xl font-semibold tracking-wider text-primary-foreground transition hover:opacity-80">
          <Image src="/logo.png" alt="2DIGITS Logo" width={203} height={40} />
        </Link>

        <div className="hidden items-center space-x-8 md:flex">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/${item.link}`}
              className="text-lg font-medium text-primary-foreground transition hover:opacity-80">
              {item.title}
            </Link>
          ))}
        </div>

        <IconButton
          icon={isOpen ? X : MenuIcon}
          size={28}
          className="text-primary-foreground focus:outline-none md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      {isOpen && (
        <div className="absolute left-0 top-20 z-10 w-full border-t bg-background md:hidden">
          <div className="flex flex-col items-center space-y-4 py-4">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/${item.link}`}
                className="text-lg font-medium text-primary-foreground transition hover:opacity-80"
                onClick={() => setIsOpen(false)}>
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
