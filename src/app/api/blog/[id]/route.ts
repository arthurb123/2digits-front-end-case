import { NextResponse, type NextRequest } from 'next/server';

import { fetchBlog } from '@/server/api';

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const blog = await fetchBlog(id);

  if (!blog) {
    return NextResponse.json({ error: `Blog with ID ${id} not found` }, { status: 404 });
  }

  return NextResponse.json(blog);
}
