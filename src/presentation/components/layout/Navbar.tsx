'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, PhoneCall, MapPin, Clock } from 'lucide-react';
import { useCart } from '@/presentation/context/CartContext';
import { useFlyToCart } from '@/presentation/context/FlyToCartContext';
import { AnimatedCounter } from '@/presentation/components/ui/AnimatedCounter';
import { motion, AnimatePresence } from 'framer-motion';
import { getImageUrl } from '@/presentation/utils/imageUtils';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { cart, setIsDrawerOpen } = useCart();
  const { isCartBouncing } = useFlyToCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalItems = cart.getTotalItemsCount();
  const totalAmount = cart.getTotalAmount();

  const normalizedPathname = (pathname || '/')
    .replace(/\/tuttogusto-v2/, '')
    .replace(/\/$/, '') || '/';

  const navLinks = [
    { href: '/', label: 'Главная' },
    { href: '/menu', label: 'Меню и Заказ' },
    { href: '/cart', label: 'Корзина' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF7F2]/92 backdrop-blur-md transition-all duration-300 border-b border-[#EADBCA] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between">
        {/* Full Image Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-11 w-44 sm:w-52 transition-transform duration-300 group-hover:scale-[1.02]">
            <Image
              src={getImageUrl('/assets/final_logo.png')}
              alt="Tuttogusto Caffè"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 bg-[#F0E8DC] p-1.5 rounded-full border border-[#E4D7C5] shadow-inner">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? normalizedPathname === '/'
                : normalizedPathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#5A4537] hover:text-[#261A12]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#C3532C] to-[#B86F1B] rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Action Bar */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <a
            href="tel:+79832496019"
            className="hidden lg:flex items-center gap-2 text-xs font-bold text-[#261A12] bg-[#FFFFFF] px-4 py-2.5 rounded-full border border-[#EADBCA] hover:border-[#C3532C]/60 hover:text-[#C3532C] transition-all shadow-sm group"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#C3532C] group-hover:scale-110 transition-transform" />
            <span>+7 (983) 249-60-19</span>
          </a>

          {/* Cart Button with spring bounce and radiant ripple */}
          <div className="relative inline-flex items-center">
            <motion.button
              id="navbar-cart-btn"
              data-cart-button="true"
              onClick={() => setIsDrawerOpen(true)}
              animate={
                isCartBouncing
                  ? {
                      scale: [1, 1.18, 0.96, 1.08, 1],
                      boxShadow: [
                        '0 0 0 0 rgba(195, 83, 44, 0.7)',
                        '0 0 0 14px rgba(195, 83, 44, 0)',
                        '0 0 0 0 rgba(195, 83, 44, 0)',
                      ],
                    }
                  : {}
              }
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="btn-gold-shimmer font-bold rounded-full transition-all transform active:scale-95 flex items-center gap-2.5 px-4 sm:px-5 h-11 select-none text-white shadow-lg cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              <div className="text-xs sm:text-sm font-black text-white flex items-center">
                <AnimatedCounter value={totalAmount} suffix=" ₽" />
              </div>
            </motion.button>

            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                className="absolute -top-1.5 -right-1.5 z-20 bg-[#842232] text-white text-[11px] font-black min-w-[22px] h-[22px] px-1.5 rounded-full flex items-center justify-center border-2 border-white shadow-md pointer-events-none tabular-nums leading-none"
              >
                {totalItems}
              </motion.span>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 text-[#261A12] bg-[#FFFFFF] rounded-xl border border-[#EADBCA] hover:text-[#C3532C] focus:outline-none transition-colors shadow-sm"
            aria-label="Открыть меню"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#FAF7F2]/98 px-5 pt-3 pb-6 space-y-4 border-t border-[#EADBCA] shadow-2xl overflow-hidden"
          >
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? normalizedPathname === '/'
                    : normalizedPathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block text-base font-bold py-3 border-b border-[#EADBCA]/60 transition-colors ${
                      isActive ? 'text-[#C3532C]' : 'text-[#261A12] hover:text-[#C3532C]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 text-xs text-[#5A4537] space-y-2.5 bg-[#FFFFFF] p-4 rounded-2xl border border-[#EADBCA] shadow-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C3532C] shrink-0 mt-0.5" />
                <span>д. Новолисиха, м-н Хрустальный парк, ул. Кленовая, 15/3</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#C3532C] shrink-0" />
                <a href="tel:+79832496019" className="text-[#C3532C] font-extrabold hover:underline">
                  +7 (983) 249-60-19
                </a>
              </div>
              <div className="flex items-start gap-2 text-[11px] text-[#847163] pt-1 border-t border-[#EADBCA]/60">
                <Clock className="w-3.5 h-3.5 text-[#B86F1B] shrink-0 mt-0.5" />
                <span>Без выходных: Пн-Чт 7:15–20:00 | Пт 7:15–21:00 | Сб 9:30–21:00 | Вс 9:30–20:00</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
