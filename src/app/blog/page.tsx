/* eslint-disable tailwindcss/no-custom-classname */
'use client';

import { useEffect, useState } from 'react';

import Image from 'next/image';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { BlogCard } from '@/components/ui/BlogCard';
import { IconButton } from '@/components/ui/button/IconButton';
import { OutlineButton } from '@/components/ui/button/OutlineButton';
import { ClickableTag } from '@/components/ui/ClickableTag';
import { Input } from '@/components/ui/form/Input';
import Spinner from '@/components/ui/Spinner';
import { fetchBlogs, fetchPageBySlug } from '@/lib/api';
import type { Blog } from '@/types/Blog';
import type { Blogs } from '@/types/Blogs';
import type { Page } from '@/types/Page';

const BLOGS_PER_PAGE = 9;
const CATEGORIES = ['interview', 'blog', 'whitepaper'];

export default function Blogs() {
  const [pageData, setPageData] = useState<Page | undefined>(undefined);
  const [blogs, setBlogs] = useState<Array<Blog>>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(undefined);
  const [categoryFilter, setCategoryFilter] = useState('');
  const [titleFilter, setTitleFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    const fetchPage = async () => {
      try {
        const page = await fetchPageBySlug('blog');

        setPageData(page);
      } catch (error_) {
        if (error_ instanceof Error) {
          setError(error_.message);
        } else {
          setError(String(error_));
        }
      }
    };

    void fetchPage();
  }, []);

  useEffect(() => {
    const fetchPagedBlogs = async () => {
      try {
        setBlogs([]);
        setIsLoading(true);

        const data = await fetchBlogs(
          currentPage * BLOGS_PER_PAGE,
          BLOGS_PER_PAGE,
          titleFilter,
          categoryFilter ? [categoryFilter] : [],
        );

        setBlogs(data.items);
        setTotal(data.total);
        setError(undefined);
      } catch (error_) {
        if (error_ instanceof Error) {
          setError(error_.message);
        } else {
          setError(String(error_));
        }
      } finally {
        setIsLoading(false);
      }
    };

    void fetchPagedBlogs();
  }, [currentPage, titleFilter, categoryFilter]);

  const totalPages = Math.ceil(total / BLOGS_PER_PAGE);
  const handleSearch = () => {
    setTitleFilter(searchTerm.trim());
    setCurrentPage(0);
  };
  const handlePrev = () => setCurrentPage((p) => Math.max(0, p - 1));
  const handleNext = () => setCurrentPage((p) => Math.min(totalPages - 1, p + 1));

  const paginationItems = (() => {
    if (totalPages <= 1) {
      return [] as Array<number | 'dots'>;
    }

    const items: Array<number | 'dots'> = [];
    const current = currentPage + 1;
    const visible = 3;

    let start = Math.max(1, current - 1);
    let end = start + visible - 1;

    if (end > totalPages) {
      end = totalPages;
      start = Math.max(1, end - visible + 1);
    }

    if (start > 1) {
      items.push(1);
      if (start > 2) {
        items.push('dots');
      }
    }

    for (let i = start; i <= end; i++) items.push(i);

    if (end < totalPages) {
      if (end < totalPages - 1) {
        items.push('dots');
      }
      items.push(totalPages);
    }

    return items.map((i) => (i === 'dots' ? i : i - 1));
  })();

  return (
    <>
      <div className="relative h-[240px] w-full bg-background-dark">
        {pageData && (
          <>
            <Image
              src={pageData.headerImage.url}
              alt={pageData.headerImage.caption}
              fill
              className="object-cover object-[50%_20%] brightness-50"
              priority
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-secondary-foreground">
              <h1 className="text-shadow-lg max-w-2xl text-7xl font-bold">
                {pageData.headerTitle}
              </h1>
            </div>
          </>
        )}
      </div>

      <section className="bg-background-muted py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-xl font-semibold">Search for blogs</h2>

          <div className="mx-auto flex items-center gap-6">
            <Input
              type="text"
              placeholder="Search blogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <OutlineButton text="Search" onClick={handleSearch} />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-4 max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold">Blog results</h2>

        <div className="mb-12 mt-6 flex flex-wrap gap-4 sm:gap-6">
          <ClickableTag
            active={categoryFilter === ''}
            text="All Blogs"
            onClick={() => {
              setCategoryFilter('');
              setCurrentPage(0);
            }}
          />

          {CATEGORIES.map((category) => (
            <ClickableTag
              key={category}
              active={categoryFilter === category}
              text={category}
              onClick={() => {
                setCategoryFilter(category);
                setCurrentPage(0);
              }}
            />
          ))}
        </div>

        {isLoading && <Spinner />}

        {error && <p className="text-red-500">Failed to load blogs.</p>}

        {!isLoading && blogs.length === 0 && <p>No blogs found.</p>}

        <div className="grid grid-cols-1 justify-items-center gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>

        {!isLoading && totalPages > 1 && (
          <div className="mx-auto mb-24 mt-16 flex flex-wrap items-center justify-center gap-2 text-center">
            <IconButton
              icon={ChevronLeft}
              onClick={handlePrev}
              className={currentPage === 0 ? 'pointer-events-none opacity-40' : ''}
            />

            {paginationItems.map((it, idx) =>
              it === 'dots' ? (
                // eslint-disable-next-line react-extra/no-array-index-key
                <span key={`dots-${idx}`} className="select-none px-2">
                  ...
                </span>
              ) : (
                <ClickableTag
                  key={it}
                  text={(it + 1).toString()}
                  active={currentPage === it}
                  bg="tertiary"
                  onClick={() => {
                    setCurrentPage(it);
                  }}
                />
              ),
            )}

            <IconButton
              icon={ChevronRight}
              onClick={handleNext}
              className={currentPage === totalPages - 1 ? 'pointer-events-none opacity-40' : ''}
            />
          </div>
        )}
      </section>
    </>
  );
}
