import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Clock, Phone, Send, Globe } from 'lucide-react';
import { getImageUrl } from '@/presentation/utils/imageUtils';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F4ECE1] border-t border-[#EADBCA] text-[#5A4537] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="inline-block relative h-12 w-48 sm:w-56">
              <Image
                src={getImageUrl('/assets/final_logo.png')}
                alt="Tuttogusto"
                fill
                className="object-contain object-left"
              />
            </Link>
            <p className="text-xs sm:text-sm text-[#5A4537]/90 leading-relaxed font-normal">
              Атмосферная итальянская кофейня-траттория в м-н Хрустальный парк. Готовим авторский спешелти кофе, свежую выпечку и сытные блюда с душой.
            </p>
            <div className="text-[11px] text-[#C3532C] italic font-semibold">
              «Tuttogusto — весь вкус в каждой чашке»
            </div>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3">
            <h3 className="font-heading text-sm font-bold text-[#261A12] uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C3532C]" />
              <span>Контакты и Адрес</span>
            </h3>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5A4537]">
              <MapPin className="w-4 h-4 text-[#C3532C] shrink-0 mt-0.5" />
              <span>д. Новолисиха, м-н Хрустальный парк, ул. Кленовая, 15/3</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs pt-1">
              <Phone className="w-4 h-4 text-[#C3532C] shrink-0" />
              <a href="tel:+79832496019" className="hover:text-[#C3532C] transition-colors font-black text-[#261A12]">
                +7 (983) 249-60-19
              </a>
            </div>
          </div>

          {/* Working Hours */}
          <div className="space-y-2.5">
            <h3 className="font-heading text-sm font-bold text-[#261A12] uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#526638]" />
              <span>Режим работы</span>
            </h3>
            <span className="inline-block text-[11px] font-bold text-[#526638] bg-[#EFF4E8] px-2.5 py-0.5 rounded-full border border-[#526638]/25">
              Без выходных
            </span>
            <ul className="space-y-1.5 text-xs text-[#5A4537] pt-1 max-w-[210px]">
              <li className="flex justify-between items-center gap-3">
                <span className="text-[#847163] font-medium">Пн – Чт:</span>
                <span className="font-bold text-[#261A12]">07:15 – 20:00</span>
              </li>
              <li className="flex justify-between items-center gap-3">
                <span className="text-[#847163] font-medium">Пт:</span>
                <span className="font-bold text-[#261A12]">07:15 – 21:00</span>
              </li>
              <li className="flex justify-between items-center gap-3">
                <span className="text-[#847163] font-medium">Сб:</span>
                <span className="font-bold text-[#261A12]">09:30 – 21:00</span>
              </li>
              <li className="flex justify-between items-center gap-3">
                <span className="text-[#847163] font-medium">Вс:</span>
                <span className="font-bold text-[#261A12]">09:30 – 20:00</span>
              </li>
            </ul>
          </div>

          {/* Quick Links & Social */}
          <div className="space-y-3">
            <h3 className="font-heading text-sm font-bold text-[#261A12] uppercase tracking-wider">
              Разделы
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/menu" className="hover:text-[#C3532C] transition-colors text-[#5A4537]">
                  Полное меню и заказ
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#C3532C] transition-colors text-[#5A4537]">
                  Корзина и предзаказ
                </Link>
              </li>
              <li>
                <Link href="/#news" className="hover:text-[#C3532C] transition-colors text-[#5A4537]">
                  Акции и новости кофейни
                </Link>
              </li>
            </ul>
            <div className="flex space-x-3 pt-2">
              <a
                href="https://t.me"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#5A4537] hover:bg-[#C3532C] hover:text-white transition-all border border-[#EADBCA] shadow-sm"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href="https://tuttogusto.ru"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-[#5A4537] hover:bg-[#C3532C] hover:text-white transition-all border border-[#EADBCA] shadow-sm"
                aria-label="Веб-сайт"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#EADBCA] text-center text-xs text-[#847163]">
          © {new Date().getFullYear()} Кофейня «Туттогусто» (д. Новолисиха, м-н Хрустальный парк, ул. Кленовая, 15/3). Все права защищены.
        </div>
      </div>
    </footer>
  );
};
