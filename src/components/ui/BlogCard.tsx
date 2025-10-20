/* eslint-disable tailwindcss/no-custom-classname */
'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';

import type { Blog } from '@/types/Blog';

import { LabelButton } from './button/LabelButton';
import { Tag } from './Tag';

export type BlogCardProps = {
  blog: Blog;
};

const MAX_EXCERPT_LENGTH = 140;

export function BlogCard({ blog }: BlogCardProps) {
  const router = useRouter();
  let excerpt = blog.content[0]?.text ?? 'No description available.';

  if (excerpt.length > MAX_EXCERPT_LENGTH)
    excerpt = `${excerpt.slice(0, MAX_EXCERPT_LENGTH - 3)}...`;

  const navigateToBlog = () => {
    router.push(`/blog/${blog.id}`);
  };

  return (
    <div className="max-w-sm space-y-3 overflow-hidden">
      <div className="relative h-64 w-full cursor-pointer" onClick={navigateToBlog}>
        <Image
          src={blog.banner_image.url}
          alt={blog.banner_image.caption}
          sizes="(max-width: 640px) 100vw, 33vw"
          fill
          className="object-cover object-top"
        />

        <div className="absolute bottom-4 left-4 flex space-x-2">
          {blog.categories.map((category) => (
            <Tag key={category.id} text={category.body} />
          ))}
        </div>
      </div>

      <div className="space-y-3 p-4">
        <h3 className="text-lg font-semibold leading-tight text-primary-foreground">
          {blog.title}
        </h3>

        <p className="text-md text-primary-foreground">{excerpt}</p>

        <LabelButton text="Read more" onClick={navigateToBlog} />
      </div>
    </div>
  );
}
