'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Package, Tag, Newspaper, Plus, Trash2, ShieldAlert } from 'lucide-react';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  image: string;
  isPublished: boolean;
  createdAt: string;
}

export default function AdminNewsPage() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('/assets/menu/slider/slide-2.jpg');

  const fetchNews = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/news');
      const data = await res.json();
      if (Array.isArray(data)) setNews(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    fetch('/api/news')
      .then((res) => res.json())
      .then((data) => {
        if (!ignore && Array.isArray(data)) {
          setNews(data);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/news', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, image, isPublished: true }),
      });
      if (res.ok) {
        setTitle('');
        setContent('');
        fetchNews();
      }
    } catch {
      alert('Ошибка при создании новости');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить новость?')) return;
    try {
      const res = await fetch(`/api/news?id=${id}`, { method: 'DELETE' });
      if (res.ok) fetchNews();
    } catch {
      alert('Ошибка при удалении');
    }
  };

  return (
    <div className="space-y-8 py-6">
      {/* Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#EADBCA] shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-[#261A12] flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-[#C3532C]" />
            <span>Панель Администратора</span>
          </h1>
          <p className="text-xs text-[#5A4537]">Управление новостями и анонсами акций</p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/admin" className="px-4 py-2 bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#5A4537] rounded-xl text-xs font-bold flex items-center gap-1.5 border border-[#EADBCA]">
            <Package className="w-4 h-4" /> Заказы
          </Link>
          <Link href="/admin/products" className="px-4 py-2 bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#5A4537] rounded-xl text-xs font-bold flex items-center gap-1.5 border border-[#EADBCA]">
            <Tag className="w-4 h-4" /> Товары и Меню
          </Link>
          <Link href="/admin/news" className="px-4 py-2 bg-[#C3532C] text-white rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
            <Newspaper className="w-4 h-4" /> Новости
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Create Form */}
        <form onSubmit={handleCreate} className="bg-white p-6 rounded-2xl border border-[#EADBCA] space-y-4 h-fit shadow-sm">
          <h2 className="text-base font-bold text-[#261A12] flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#C3532C]" />
            <span>Опубликовать новость</span>
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[#5A4537] mb-1 font-semibold">Заголовок новости</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Завтраки весь день..."
                className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
              />
            </div>

            <div>
              <label className="block text-[#5A4537] mb-1 font-semibold">Текст анонса</label>
              <textarea
                rows={3}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Подробности акции..."
                className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
              />
            </div>

            <div>
              <label className="block text-[#5A4537] mb-1 font-semibold">Путь к обложке (/assets/...)</label>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 btn-gold-shimmer text-white font-extrabold rounded-xl text-xs shadow-md cursor-pointer"
            >
              Опубликовать
            </button>
          </div>
        </form>

        {/* News list */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-[#261A12]">Опубликованные новости ({news.length})</h2>

          {loading ? (
            <div className="text-center py-16 text-[#847163] text-xs">Загрузка новостей...</div>
          ) : (
            <div className="space-y-4">
              {news.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-2xl border border-[#EADBCA] flex items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#FAF7F2]">
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#261A12]">{item.title}</h3>
                      <p className="text-xs text-[#5A4537] line-clamp-1 mt-0.5">{item.content}</p>
                      <span className="text-[10px] text-[#847163] font-mono mt-1 block">
                        {new Date(item.createdAt).toLocaleDateString('ru-RU')}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-[#847163] hover:text-red-500 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
