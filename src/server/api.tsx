/* eslint-disable ts/no-unnecessary-condition */
/* eslint-disable ts/no-unsafe-assignment */
/* eslint-disable ts/no-explicit-any */
/* eslint-disable ts/no-unsafe-call */
/* eslint-disable ts/no-unsafe-member-access */
import { PreprSdk } from '@/server/prepr';
import type { Blog } from '@/types/Blog';
import type { Blogs } from '@/types/Blogs';
import type { Navigation } from '@/types/Navigation';
import type { Page } from '@/types/Page';

export function normalizeBlog(b: any): Blog {
  return {
    id: b._id ?? '',
    title: b.title ?? '',
    banner_image: {
      caption: b.banner_image.caption ?? '',
      url: b.banner_image.url ?? '',
    },
    categories:
      b.categories?.map((c: any) => ({
        id: c._id ?? '',
        body: c.body ?? '',
        slug: c.slug ?? '',
      })) ?? [],
    related_blogs:
      b.related_blogs?.map((r: any) => ({
        id: r._id ?? '',
        title: r.title ?? '',
      })) ?? [],
    content:
      b.content?.map((c: any) => ({
        html: c.html ?? '',
        body: c.body ?? '',
        text: c.text ?? '',
        format: c.format ?? '',
      })) ?? [],
  };
}

export async function fetchBlogs(
  skip: number = 0,
  limit: number = -1,
  nameFilter: string = '',
  categoryFilter: Array<string> = [],
): Promise<Blogs> {
  try {
    const response = await PreprSdk.Blogs({
      skip,
      limit,
      nameFilter,
      categoryFilter,
    });
    const items = response.Blogs?.items ?? [];
    const total = response.Blogs?.total ?? 0;

    return {
      items: items.map((element) => normalizeBlog(element)),
      total,
    };
  } catch (error) {
    console.error('Error fetching blogs from Prepr:', error);

    return { items: [], total: 0 };
  }
}

export async function fetchBlog(id: string): Promise<Blog | undefined> {
  try {
    const response = await PreprSdk.Blog({ id });
    const b = response.Blog;

    if (!b) {
      console.warn(`Prepr: No blog found with id ${id}`);

      return;
    }

    return normalizeBlog(b);
  } catch (error) {
    console.error(`Error fetching blog with id ${id} from Prepr:`, error);

    return;
  }
}

export async function fetchNavigations(): Promise<Array<Navigation>> {
  try {
    const response = await PreprSdk.Navigations();
    const navs = response.Navigations?.items ?? [];

    return navs.map((nav: any) => ({
      slug: nav._slug ?? '',
      items:
        nav.items?.map((item: any) => ({
          id: item._id ?? '',
          title: item.title ?? '',
          link: item.link_to_page[0]._slug ?? '',
        })) ?? [],
    }));
  } catch (error) {
    console.error('Error fetching navigations from Prepr:', error);

    return [];
  }
}

export async function fetchPageBySlug(slug: string): Promise<Page | undefined> {
  try {
    const response = await PreprSdk.Page({ slug });
    const p = response.Page;

    if (!p) {
      console.warn(`Prepr: No page found with slug ${slug}`);

      return;
    }

    return {
      title: p.title ?? '',
      slug: p._slug ?? '',
      headerTitle: p.page_header?.title ?? '',
      headerText: p.page_header?.text ?? '',
      headerImage: {
        caption: p.page_header?.image?.caption ?? '',
        url: p.page_header?.image?.url ?? '',
      },
      html: p.html ?? '',
    };
  } catch (error) {
    console.error(`Error fetching page with slug ${slug} from Prepr:`, error);

    return;
  }
}
