'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/presentation/context/CartContext';
import { pricingService } from '@/application/container';
import { AnimatedCounter } from '@/presentation/components/ui/AnimatedCounter';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, MapPin, Tag, Check, Clock } from 'lucide-react';
import { getImageUrl } from '@/presentation/utils/imageUtils';

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);

  const subtotal = pricingService.calculateSubtotal(cart);
  const total = pricingService.calculateTotal(cart, promoDiscount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toLowerCase() === 'tutto10') {
      setPromoDiscount(10);
      setPromoApplied(true);
    } else {
      alert('Неверный промокод! Попробуйте TUTTO10 для скидки 10%');
    }
  };

  if (cart.items.length === 0) {
    return (
      <div className="py-20 text-center space-y-6 max-w-md mx-auto trattoria-panel p-8 rounded-3xl border border-[#EADBCA] my-8 bg-white shadow-lg">
        <div className="w-20 h-20 bg-[#FBECE6] rounded-full flex items-center justify-center mx-auto border border-[#C3532C]/20">
          <ShoppingBag className="w-10 h-10 text-[#C3532C] stroke-1" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-[#261A12]">Ваш предзаказ пуст</h1>
        <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed">
          Вы еще ничего не добавили. Перейдите в наше меню и выберите вкуснейшие авторские блюда, десерты и спешелти кофе!
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 btn-gold-shimmer px-8 py-3.5 rounded-full font-black text-xs sm:text-sm shadow-lg transition-all text-white"
        >
          <span>Перейти в меню</span>
          <ArrowRight className="w-4 h-4 text-white" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest mb-1.5 bg-[#FBECE6] px-3.5 py-1 rounded-full border border-[#C3532C]/20">
            <ShoppingBag className="w-3.5 h-3.5 text-[#C3532C]" />
            <span>Ваш предзаказ</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#261A12]">
            Предзаказ блюд и напитков
          </h1>
          <p className="text-xs sm:text-sm text-[#5A4537] mt-1 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B86F1B]" />
            <span>Бариста приготовит ваш заказ точно к вашему приходу в кофейню</span>
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-[#847163] hover:text-red-500 transition-colors flex items-center gap-1.5 bg-white px-4 py-2 rounded-full border border-[#EADBCA] shrink-0 cursor-pointer shadow-sm"
        >
          <Trash2 className="w-3.5 h-3.5" /> Очистить корзину
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.product.id}
              className="trattoria-card p-4 sm:p-5 rounded-2xl border border-[#EADBCA] flex items-center gap-4 shadow-sm bg-white"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 bg-[#FAF7F2]">
                <Image
                  src={getImageUrl(item.product.image)}
                  alt={item.product.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#261A12] truncate">
                  {item.product.title}
                </h3>
                <p className="text-xs text-[#C3532C] font-black mt-0.5">
                  {item.product.getFinalPrice()} ₽ за шт.
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center bg-[#FAF7F2] rounded-xl p-0.5 border border-[#EADBCA]">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      className="p-1.5 text-[#5A4537] hover:text-[#261A12] transition-colors cursor-pointer"
                      aria-label="Уменьшить"
                    >
                      <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                    <span className="text-xs font-black px-3 text-[#261A12]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      className="p-1.5 text-[#5A4537] hover:text-[#261A12] transition-colors cursor-pointer"
                      aria-label="Увеличить"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-right space-y-2.5">
                <span className="text-base sm:text-lg font-black text-[#261A12] block">
                  {item.getSubtotal()} ₽
                </span>
                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="p-2 text-[#847163] hover:text-red-500 transition-colors bg-[#FAF7F2] rounded-xl border border-[#EADBCA] cursor-pointer"
                  aria-label="Удалить"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary & Promo */}
        <div className="space-y-6">
          <div className="trattoria-panel p-6 rounded-3xl border border-[#EADBCA] space-y-5 shadow-lg bg-white">
            <h2 className="font-heading text-xl font-bold text-[#261A12]">Детали предзаказа</h2>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C3532C]" />
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Промокод (TUTTO10)"
                  disabled={promoApplied}
                  className="w-full pl-10 pr-3 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
                />
              </div>
              <button
                type="submit"
                disabled={promoApplied}
                className="bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#261A12] px-4 py-2.5 rounded-xl text-xs font-bold transition-all border border-[#EADBCA] cursor-pointer"
              >
                {promoApplied ? <Check className="w-4 h-4 text-emerald-600" /> : 'Применить'}
              </button>
            </form>

            {/* Price breakdown */}
            <div className="space-y-2.5 text-xs text-[#5A4537] pt-3 border-t border-[#EADBCA]">
              <div className="flex justify-between">
                <span>Подытог блюд:</span>
                <span className="font-bold text-[#261A12]">
                  <AnimatedCounter value={subtotal} suffix=" ₽" />
                </span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Скидка по промокоду ({promoDiscount}%):</span>
                  <span>-{Math.round((subtotal * promoDiscount) / 100)} ₽</span>
                </div>
              )}
              <div className="flex justify-between text-[#526638]">
                <span>Способ получения:</span>
                <span className="font-bold text-emerald-600">Самовывоз (Бесплатно)</span>
              </div>

              <div className="p-3.5 bg-[#FAF7F2] rounded-xl text-[11px] text-[#5A4537] flex items-center gap-2 border border-[#EADBCA]">
                <MapPin className="w-4 h-4 text-[#C3532C] shrink-0" />
                <span>Выдача: <strong className="text-[#261A12]">ул. Кленовая, 15/3</strong> (м-н Хрустальный парк)</span>
              </div>

              <div className="flex justify-between text-base font-black text-[#261A12] pt-3 border-t border-[#EADBCA]">
                <span>К оплате:</span>
                <span className="text-[#C3532C] text-2xl font-black">
                  <AnimatedCounter value={total} suffix=" ₽" />
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full py-4 btn-gold-shimmer rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 text-white"
            >
              <span>Оформить предзаказ</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
