/* eslint-disable tailwindcss/no-custom-classname */
import Image from 'next/image';

import parse from 'html-react-parser';

import { fetchPageBySlug } from '@/server/api';

export const revalidate = 1800; // 30 min
export default async function TermsAndConditionsPage() {
  const page = await fetchPageBySlug('privacy-statement');

  if (!page) {
    return;
  }

  return (
    <>
      <div className="relative h-[400px] w-full">
        <Image
          src={page.headerImage.url}
          alt={page.headerImage.caption}
          fill
          className="object-cover object-[50%_20%] brightness-50"
          priority
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-secondary-foreground">
          <h1 className="mb-10 max-w-2xl text-5xl font-bold uppercase md:text-6xl">
            {page.headerTitle}
          </h1>

          <p className="max-w-3xl text-lg font-light">{page.headerText}</p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose-md prose max-w-none prose-headings:font-semibold prose-a:text-secondary">
          {parse(page.html)}
        </div>
      </section>
    </>
  );
}
