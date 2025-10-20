import { NextResponse, type NextRequest } from 'next/server';

import { fetchPageBySlug } from '@/server/api';

export async function GET(_request: NextRequest, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const page = await fetchPageBySlug(slug);

  if (!page)
    return NextResponse.json({ error: `Page with slug ${slug} not found` }, { status: 404 });

  return NextResponse.json(page);
}
