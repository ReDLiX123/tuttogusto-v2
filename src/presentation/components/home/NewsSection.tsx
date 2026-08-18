'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Newspaper } from 'lucide-react';
import { getImageUrl } from '@/presentation/utils/imageUtils';

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  image: string;
  isPublished?: boolean;
  createdAt: string;
}

interface NewsSectionProps {
  initialNews?: NewsItem[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({ initialNews = [] }) => {
  const [newsList, setNewsList] = useState<NewsItem[]>(initialNews);

  useEffect(() => {
    if (!initialNews || initialNews.length === 0) {
      fetch('/api/news')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setNewsList(data);
          }
        })
        .catch(() => {});
    }
  }, [initialNews]);

  if (!newsList || newsList.length === 0) return null;

  return (
    <section className="space-y-6" id="news">
      <div className="flex items-center justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest mb-1.5 bg-[#FBECE6] px-3.5 py-1 rounded-full border border-[#C3532C]/20">
            <Newspaper className="w-3.5 h-3.5 text-[#C3532C]" />
            <span>Новости и акции</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#261A12] flex items-center gap-2.5">
            <span>Акции & События в кофейне</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsList.map((news) => (
          <div
            key={news.id}
            className="trattoria-card rounded-2xl overflow-hidden border border-[#EADBCA] flex flex-col group transition-all duration-300 shadow-md bg-white will-change-transform"
          >
            <div className="relative h-48 w-full bg-[#FAF7F2] overflow-hidden">
              <Image
                src={getImageUrl(news.image)}
                alt={news.title}
                fill
                className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-40" />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
              <div>
                <h3 className="font-heading text-lg font-bold text-[#261A12] group-hover:text-[#C3532C] transition-colors leading-snug">
                  {news.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A4537]/90 mt-2 leading-relaxed font-normal">
                  {news.content}
                </p>
              </div>
              <span className="text-[11px] text-[#847163] font-semibold block pt-3 border-t border-[#EADBCA]">
                {new Date(news.createdAt).toLocaleDateString('ru-RU')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
