import { NextResponse } from 'next/server';
import { newsService } from '@/application/container';
import { News } from '@/domain/entities/News';
import { STATIC_NEWS } from '@/domain/staticData';

export const dynamic = 'force-static';

export async function GET() {
  try {
    const news = await newsService.getPublishedNews();
    const json = news.map((n) => ({
      id: n.id,
      title: n.title,
      content: n.content,
      image: n.image,
      isPublished: n.isPublished,
      createdAt: n.createdAt,
    }));
    return NextResponse.json(json);
  } catch {
    return NextResponse.json(STATIC_NEWS);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newsId = body.id || `NEWS-${Date.now().toString(36)}`;
    const news = new News({
      id: newsId,
      title: body.title,
      content: body.content,
      image: body.image || '/assets/menu/slider/slide-2.jpg',
      isPublished: body.isPublished ?? true,
    });
    const created = await newsService.createNews(news);
    return NextResponse.json({ success: true, news: created });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error creating news';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });
    await newsService.deleteNews(id);
    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Error deleting news';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
