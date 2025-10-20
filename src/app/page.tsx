import Image from 'next/image';

import { BlogCard } from '@/components/ui/BlogCard';
import { fetchBlogs, fetchPageBySlug } from '@/server/api';
import type { Blog } from '@/types/Blog';

export const revalidate = 1800; // 30 min
export default async function Home() {
  const page = await fetchPageBySlug('/');

  if (!page) {
    return;
  }

  const { items } = await fetchBlogs(0, 3);

  return (
    <>
      <div className="relative h-[600px] w-full">
        <Image
          src={page.headerImage.url}
          alt={page.headerImage.caption}
          fill
          className="object-cover brightness-50"
          priority
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-secondary-foreground">
          <h1 className="mb-10 max-w-2xl text-5xl font-bold uppercase md:text-6xl">
            {page.headerTitle}
          </h1>

          <p className="max-w-3xl text-lg font-light">{page.headerText}</p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-4xl font-semibold">The newest blogs</h2>

        {items.length === 0 ? (
          <p className="text-lg text-primary-foreground">No blogs are available.</p>
        ) : (
          <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((blog: Blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
