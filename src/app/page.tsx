import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HeroSlider } from '@/presentation/components/home/HeroSlider';
import { RecommendedCarousel } from '@/presentation/components/home/RecommendedCarousel';
import { NewsSection } from '@/presentation/components/home/NewsSection';
import { productService, newsService } from '@/application/container';
import { STATIC_PRODUCTS, STATIC_NEWS } from '@/domain/staticData';
import { getImageUrl } from '@/presentation/utils/imageUtils';
import { NewsItem } from '@/presentation/components/home/NewsSection';
import { ProductProps } from '@/domain/entities/Product';
import { Flame, Clock, Coffee, Store, Phone } from 'lucide-react';

export default async function HomePage() {
  let featuredProducts: (ProductProps & { finalPrice?: number; badgeText?: string })[] = [];
  let newsList: NewsItem[] = [];

  try {
    const featuredDomain = await productService.getFeaturedProducts();
    const newsDomain = await newsService.getPublishedNews();
    featuredProducts = featuredDomain.map((p) => p.toPlainObject());
    newsList = newsDomain.map((n) => n.toPlainObject());
  } catch {
    // Static fallback
    featuredProducts = STATIC_PRODUCTS.filter((p) => p.isFeatured).map((p) => ({
      ...p,
      finalPrice: p.price,
      badgeText: p.type === 'DISH' ? (p.prepTime ? `Готовка ~${p.prepTime} мин` : 'Свежее') : (p.weightVolume || 'Порция'),
    }));
    newsList = STATIC_NEWS;
  }

  if (featuredProducts.length === 0) {
    featuredProducts = STATIC_PRODUCTS.filter((p) => p.isFeatured).map((p) => ({
      ...p,
      finalPrice: p.price,
      badgeText: p.type === 'DISH' ? (p.prepTime ? `Готовка ~${p.prepTime} мин` : 'Свежее') : (p.weightVolume || 'Порция'),
    }));
  }

  if (newsList.length === 0) {
    newsList = STATIC_NEWS;
  }

  return (
    <div className="space-y-16 py-3">
      {/* 1. Hero Slideshow */}
      <HeroSlider />

      {/* 2. Features Banner with Warm Italian Bakery Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="trattoria-card p-6 sm:p-7 rounded-3xl flex items-start gap-4.5 border border-[#EADBCA] hover:border-[#C3532C]/40 transition-all duration-300 shadow-md group bg-white">
          <div className="p-3.5 bg-[#FBECE6] text-[#C3532C] rounded-2xl shrink-0 group-hover:scale-110 transition-transform">
            <Flame className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#261A12] leading-snug">
              Свежее каждое утро
            </h4>
            <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed font-normal">
              Выпекаем круассаны с 07:15 и готовим фирменные горячие блюда сразу после вашего заказа.
            </p>
          </div>
        </div>

        <div className="trattoria-card p-6 sm:p-7 rounded-3xl flex items-start gap-4.5 border border-[#EADBCA] hover:border-[#B86F1B]/40 transition-all duration-300 shadow-md group bg-white">
          <div className="p-3.5 bg-[#FDF4E7] text-[#B86F1B] rounded-2xl shrink-0 group-hover:scale-110 transition-transform">
            <Clock className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#261A12] leading-snug">
              Готовим к вашему приходу
            </h4>
            <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed font-normal">
              Оформите предзаказ на сайте и заберите свежий кофе и завтрак без ожидания в очереди.
            </p>
          </div>
        </div>

        <div className="trattoria-card p-6 sm:p-7 rounded-3xl flex items-start gap-4.5 border border-[#EADBCA] hover:border-[#526638]/40 transition-all duration-300 shadow-md group bg-white">
          <div className="p-3.5 bg-[#EFF4E8] text-[#526638] rounded-2xl shrink-0 group-hover:scale-110 transition-transform">
            <Coffee className="w-7 h-7" />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-heading text-lg sm:text-xl font-bold text-[#261A12] leading-snug">
              100% Спешелти зёрна
            </h4>
            <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed font-normal">
              Отборная арабика свежей обжарки от премиального ростера для эталонного эспрессо и капучино.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Recommended Dishes Manual Interactive Carousel */}
      <RecommendedCarousel products={featuredProducts} />

      {/* 4. News & Promotions Section */}
      <NewsSection initialNews={newsList} />

      {/* 5. Atmosphere CTA / Invitation */}
      <section className="relative rounded-3xl overflow-hidden trattoria-panel p-8 sm:p-12 border border-[#EADBCA] flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl bg-white">
        <div className="space-y-4 max-w-xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest bg-[#FBECE6] px-3.5 py-1 rounded-full border border-[#C3532C]/20">
            <Store className="w-3.5 h-3.5 text-[#C3532C]" />
            <span>Ждем вас в гости</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#261A12] leading-tight">
            Уютное место для утреннего кофе, встреч и вдохновения
          </h2>
          <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed">
            Мы находимся по адресу: <strong className="text-[#261A12]">д. Новолисиха, м-н Хрустальный парк, ул. Кленовая, 15/3</strong>. Заходите за свежим капучино по дороге на работу или оформляйте быстрый предзаказ онлайн!
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              href="/menu"
              className="btn-gold-shimmer px-7 py-3.5 rounded-full text-xs sm:text-sm font-black transition-all shadow-lg active:scale-95 text-white"
            >
              Сделать предзаказ
            </Link>
            <a
              href="tel:+79832496019"
              className="bg-white hover:bg-[#FAF7F2] text-[#261A12] px-6 py-3.5 rounded-full text-xs font-bold transition-all border border-[#EADBCA] hover:border-[#C3532C]/50 flex items-center gap-2 shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-[#C3532C]" />
              <span>Позвонить: +7 (983) 249-60-19</span>
            </a>
          </div>
        </div>
        <div className="relative w-full md:w-84 h-56 rounded-3xl overflow-hidden border-2 border-[#EADBCA] shrink-0 shadow-lg">
          <Image
            src={getImageUrl('/assets/menu/pic-1.jpg')}
            alt="Атмосфера Tuttogusto"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </section>
    </div>
  );
}
