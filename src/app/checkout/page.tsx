'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti';
import { useCart } from '@/presentation/context/CartContext';
import { pricingService } from '@/application/container';
import { CheckCircle2, ShoppingBag, ArrowLeft, Loader2, Phone, MapPin, User, FileText, Clock, Receipt } from 'lucide-react';
import { AnimatedCounter } from '@/presentation/components/ui/AnimatedCounter';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [comments, setComments] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState<string | null>(null);

  const subtotal = pricingService.calculateSubtotal(cart);
  const total = pricingService.calculateTotal(cart);

  const triggerCelebration = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C3532C', '#B86F1B', '#526638', '#842232', '#FDF4E7'],
      });
    } catch {
      // Ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      alert('Пожалуйста, заполните имя и номер телефона!');
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          phone,
          address: pickupTime ? `Время визита: ${pickupTime}` : 'Самовывоз в кофейне',
          comments,
          items: cart.items.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Ошибка при оформлении предзаказа');

      setCreatedOrderId(data.order.id);
      triggerCelebration();
      clearCart();
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Ошибка при оформлении предзаказа';
      alert(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  if (createdOrderId) {
    return (
      <div className="py-16 text-center space-y-6 max-w-lg mx-auto trattoria-panel p-8 sm:p-10 rounded-3xl border border-[#EADBCA] my-8 shadow-xl bg-white">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm">
          <CheckCircle2 className="w-11 h-11" />
        </div>
        <h1 className="font-heading text-3xl font-bold text-[#261A12]">Предзаказ успешно создан!</h1>
        <div className="bg-[#FAF7F2] p-5 rounded-2xl text-left text-xs space-y-2.5 text-[#5A4537] border border-[#EADBCA] shadow-inner">
          <p className="flex justify-between border-b border-[#EADBCA]/60 pb-2">
            <span>Номер заказа:</span>
            <strong className="text-[#C3532C] text-sm">{createdOrderId}</strong>
          </p>
          <p className="flex justify-between">
            <span>Имя гостя:</span>
            <strong className="text-[#261A12]">{customerName}</strong>
          </p>
          <p className="flex justify-between">
            <span>Телефон:</span>
            <strong className="text-[#261A12]">{phone}</strong>
          </p>
          <p className="flex justify-between">
            <span>Способ получения:</span>
            <strong className="text-emerald-600">Самовывоз в кофейне</strong>
          </p>
          <p className="flex justify-between">
            <span>Адрес выдачи:</span>
            <strong className="text-[#261A12]">ул. Кленовая, 15/3</strong>
          </p>
          {pickupTime && (
            <p className="flex justify-between border-t border-[#EADBCA]/60 pt-2">
              <span>Время визита:</span>
              <strong className="text-[#C3532C]">{pickupTime}</strong>
            </p>
          )}
          <div className="pt-2 border-t border-[#EADBCA]/60 flex justify-between items-center">
            <span>Статус:</span>
            <span className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full font-black text-[11px] border border-amber-300">
              ПЕРЕДАН БАРИСТА
            </span>
          </div>
        </div>
        <p className="text-xs text-[#5A4537] leading-relaxed">
          Заявка отправлена бариста кофейни «Туттогусто». Начинаем готовить! Заходите за вашим заказом без ожидания в очереди.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 btn-gold-shimmer px-8 py-3.5 rounded-full font-black text-xs transition-all shadow-md text-white"
        >
          <span>Вернуться на главную</span>
        </Link>
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="font-heading text-2xl font-bold text-[#261A12]">Корзина предзаказа пуста</h2>
        <Link href="/menu" className="text-xs text-[#C3532C] hover:underline font-bold">
          Вернуться к меню
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3">
        <Link
          href="/cart"
          className="p-2.5 bg-white hover:bg-[#FAF7F2] text-[#261A12] rounded-full transition-colors border border-[#EADBCA] shadow-sm"
          aria-label="Назад к корзине"
        >
          <ArrowLeft className="w-4 h-4" />
        </Link>
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest mb-0.5">
            <Receipt className="w-3.5 h-3.5 text-[#C3532C]" />
            <span>Подтверждение заказа</span>
          </div>
          <h1 className="font-heading text-3xl font-bold text-[#261A12]">Оформление предзаказа</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Form Col */}
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
          <div className="trattoria-panel p-6 sm:p-7 rounded-3xl border border-[#EADBCA] space-y-4 shadow-md bg-white">
            <h2 className="font-heading text-base sm:text-lg font-bold text-[#261A12] flex items-center gap-2">
              <User className="w-4 h-4 text-[#C3532C]" />
              <span>Данные гостя</span>
            </h2>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#5A4537] mb-1.5">
                  Ваше имя *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C3532C]" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Например, Александр"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5A4537] mb-1.5">
                  Номер телефона *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C3532C]" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+7 (900) 000-00-00"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="trattoria-panel p-6 sm:p-7 rounded-3xl border border-[#EADBCA] space-y-4 shadow-md bg-white">
            <h2 className="font-heading text-base sm:text-lg font-bold text-[#261A12] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C3532C]" />
              <span>Самовывоз из кофейни</span>
            </h2>

            <div className="p-4 bg-[#FAF7F2] rounded-2xl border border-[#EADBCA] text-xs text-[#5A4537] space-y-1">
              <p className="font-bold text-[#C3532C]">Адрес кофейни «Туттогусто»:</p>
              <p className="text-[#261A12]">д. Новолисиха, м-н Хрустальный парк, ул. Кленовая, 15/3</p>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#5A4537] mb-1.5">
                  Удобное время визита (необязательно)
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C3532C]" />
                  <input
                    type="text"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    placeholder="Например: буду через 15 минут / к 14:30"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#5A4537] mb-1.5">
                  Пожелания к напиткам или блюдам
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 absolute left-3.5 top-3 text-[#C3532C]" />
                  <textarea
                    rows={3}
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    placeholder="Без сахара, на овсяном молоке, сделать погорячее и т.д."
                    className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-xl text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C]"
                  />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-4 btn-gold-shimmer rounded-2xl font-black text-sm shadow-lg flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer text-white"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Отправляем бариста...</span>
              </>
            ) : (
              <span>Подтвердить предзаказ • {total} ₽</span>
            )}
          </button>
        </form>

        {/* Summary side */}
        <div className="trattoria-panel p-6 rounded-3xl border border-[#EADBCA] space-y-4 h-fit shadow-md bg-white">
          <h2 className="font-heading text-base font-bold text-[#261A12] flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#C3532C]" />
            <span>Состав предзаказа ({cart.getTotalItemsCount()})</span>
          </h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {cart.items.map((item) => (
              <div key={item.product.id} className="flex justify-between text-xs text-[#5A4537]">
                <span className="truncate max-w-[180px]">
                  {item.product.title} x{item.quantity}
                </span>
                <span className="font-bold text-[#261A12]">{item.getSubtotal()} ₽</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EADBCA] text-xs space-y-1.5 text-[#5A4537]">
            <div className="flex justify-between">
              <span>Сумма:</span>
              <span className="font-bold text-[#261A12]">
                <AnimatedCounter value={subtotal} suffix=" ₽" />
              </span>
            </div>
            <div className="flex justify-between text-[#526638]">
              <span>Самовывоз:</span>
              <span className="font-bold text-emerald-600">Бесплатно</span>
            </div>
            <div className="flex justify-between text-base font-black text-[#261A12] pt-2.5 border-t border-[#EADBCA]">
              <span>Итого:</span>
              <span className="text-[#C3532C] text-xl font-black">
                <AnimatedCounter value={total} suffix=" ₽" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
