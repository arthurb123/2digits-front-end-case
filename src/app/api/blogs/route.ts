import { NextResponse } from 'next/server';

import { fetchBlogs } from '@/server/api';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const skip = Number(searchParams.get('skip')) || 0;
  const limit = Number(searchParams.get('limit')) || -1;
  const nameFilter = searchParams.get('nameFilter') || '';
  const categoryFilterParam = searchParams.get('categoryFilter') || '[]';
  let categoryFilter: Array<string> = [];

  try {
    // eslint-disable-next-line ts/no-unsafe-assignment
    categoryFilter = JSON.parse(categoryFilterParam);
  } catch (error) {
    console.error('Error parsing categoryFilter:', error);
  }

  const blogs = await fetchBlogs(skip, limit, nameFilter, categoryFilter);

  return NextResponse.json(blogs);
}
