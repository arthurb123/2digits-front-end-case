/* eslint-disable ts/no-unsafe-return */
import type { Blog } from '@/types/Blog';
import type { Blogs } from '@/types/Blogs';
import type { Page } from '@/types/Page';

export async function fetchBlogs(
  skip: number = 0,
  limit: number = -1,
  nameFilter: string = '',
  categoryFilter: Array<string> = [],
): Promise<Blogs> {
  const res = await fetch(
    `/api/blogs?skip=${skip}&limit=${limit}&nameFilter=${encodeURIComponent(nameFilter)}&categoryFilter=${encodeURIComponent(JSON.stringify(categoryFilter))}`,
    {
      cache: 'no-store',
    },
  );

  if (!res.ok) {
    throw new Error('Failed to fetch blogs');
  }

  return res.json();
}

export async function fetchBlog(id: string): Promise<Blog> {
  const res = await fetch(`/api/blog/${id}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch blog with id ${id}`);
  }

  return res.json();
}

export async function fetchPageBySlug(slug: string): Promise<Page> {
  const res = await fetch(`/api/page/${slug}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch page with slug ${slug}`);
  }

  return res.json();
}
