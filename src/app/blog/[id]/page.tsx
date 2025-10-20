/* eslint-disable tailwindcss/no-custom-classname */
import { Fragment } from 'react';

import Image from 'next/image';

import parse from 'html-react-parser';

import { BlogCard } from '@/components/ui/BlogCard';
import { Tag } from '@/components/ui/Tag';
import { fetchBlog } from '@/server/api';
import type { Blog } from '@/types/Blog';

type BlogPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const revalidate = 1800; // 30 min
export default async function Blog({ params }: BlogPageProps) {
  const { id } = await params;
  const blog = await fetchBlog(id);

  if (!blog) {
    return;
  }

  return (
    <>
      <div className="relative h-[433px] w-full">
        <Image
          src={blog.banner_image.url}
          alt={blog.banner_image.caption}
          fill
          className="object-cover object-[50%_20%] brightness-50"
          priority
        />
      </div>

      <article className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-0 max-w-3xl">
          <div className="flex gap-6">
            {blog.categories.map((category) => (
              <Tag key={category.id} text={category.slug} />
            ))}
          </div>

          <h1 className="mt-6 text-4xl font-bold md:text-5xl">{blog.title}</h1>

          <div className="prose-md prose mt-10 max-w-none prose-headings:font-semibold prose-a:text-secondary">
            {blog.content.map((block, i) => (
              // eslint-disable-next-line react-extra/no-array-index-key
              <section key={i}>{parse(block.body)}</section>
            ))}
          </div>
        </div>
      </article>

      {blog.related_blogs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-3xl font-semibold sm:text-4xl">Related Blogs</h2>

          <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {blog.related_blogs.map(async ({ id }) => {
              const rb = await fetchBlog(id);

              if (!rb) {
                return <Fragment key={id} />;
              }

              return <BlogCard key={id} blog={rb} />;
            })}
          </div>
        </section>
      )}
    </>
  );
}
