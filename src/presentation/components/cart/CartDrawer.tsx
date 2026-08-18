'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Clock, MapPin } from 'lucide-react';
import { useCart } from '@/presentation/context/CartContext';
import { pricingService } from '@/application/container';
import { AnimatedCounter } from '@/presentation/components/ui/AnimatedCounter';
import { getImageUrl } from '@/presentation/utils/imageUtils';

export const CartDrawer: React.FC = () => {
  const { cart, isDrawerOpen, setIsDrawerOpen, updateQuantity, removeFromCart } = useCart();

  const subtotal = cart.getTotalAmount();
  const total = pricingService.calculateTotal(cart);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#FAF7F2] border-l border-[#EADBCA] z-50 flex flex-col shadow-2xl"
          >
            {/* Header with Italian styling */}
            <div className="p-5 border-b border-[#EADBCA] flex items-center justify-between bg-white">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-[#FBECE6] text-[#C3532C] rounded-xl">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-black text-[#261A12] uppercase tracking-wide">
                    Ваш предзаказ
                  </h2>
                  <span className="text-[11px] text-[#C3532C] font-bold">
                    {cart.getTotalItemsCount()} {cart.getTotalItemsCount() === 1 ? 'позиция' : 'позиций'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="p-2.5 text-[#5A4537] hover:text-[#261A12] rounded-full hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                aria-label="Закрыть корзину"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pickup Info Banner */}
            <div className="bg-[#EFF4E8] p-3.5 px-5 border-b border-[#526638]/20">
              <div className="flex items-center gap-2.5 text-xs text-[#526638]">
                <Clock className="w-4 h-4 text-[#526638] shrink-0" />
                <span>
                  Заказ поступит бариста моментально. Приготовим к вашему приходу!
                </span>
              </div>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
              {cart.items.length === 0 ? (
                <div className="text-center py-16 text-[#847163] space-y-3">
                  <ShoppingBag className="w-12 h-12 mx-auto text-[#847163]/50 stroke-1" />
                  <p className="text-base font-bold text-[#261A12]">Ваш предзаказ пока пуст</p>
                  <p className="text-xs text-[#847163]">Выберите спешелти кофе и блюда в нашем меню</p>
                  <Link
                    href="/menu"
                    onClick={() => setIsDrawerOpen(false)}
                    className="inline-block mt-3 btn-gold-shimmer px-5 py-2.5 rounded-full text-xs font-black text-white"
                  >
                    Перейти в меню
                  </Link>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cart.items.map((item) => (
                    <motion.div
                      layout
                      key={item.product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      className="flex gap-3.5 bg-white p-3 rounded-2xl border border-[#EADBCA] items-center shadow-sm"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#FAF7F2]">
                        <Image
                          src={getImageUrl(item.product.image)}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-[#261A12] truncate">
                          {item.product.title}
                        </h4>
                        <p className="text-xs text-[#C3532C] font-black mt-0.5">
                          {item.product.getFinalPrice()} ₽
                        </p>
                        {/* Quantity controls */}
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center bg-[#FAF7F2] rounded-xl p-0.5 border border-[#EADBCA]">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 hover:text-[#261A12] text-[#5A4537] transition-colors cursor-pointer"
                              aria-label="Уменьшить"
                            >
                              <Minus className="w-3 h-3 stroke-[2.5]" />
                            </button>
                            <span className="text-xs font-black px-2 text-[#261A12]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 hover:text-[#261A12] text-[#5A4537] transition-colors cursor-pointer"
                              aria-label="Увеличить"
                            >
                              <Plus className="w-3 h-3 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end justify-between self-stretch">
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#847163] hover:text-red-500 transition-colors p-1 cursor-pointer"
                          aria-label="Удалить"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-black text-[#261A12]">
                          {item.getSubtotal()} ₽
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary */}
            {cart.items.length > 0 && (
              <div className="p-5 border-t border-[#EADBCA] bg-white space-y-3.5 shadow-xl">
                <div className="space-y-1.5 text-xs text-[#5A4537]">
                  <div className="flex justify-between">
                    <span>Подытог:</span>
                    <span className="font-bold text-[#261A12]">
                      <AnimatedCounter value={subtotal} suffix=" ₽" />
                    </span>
                  </div>
                  <div className="flex justify-between text-[#526638]">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#526638]" /> Самовывоз (ул. Кленовая, 15/3):
                    </span>
                    <span className="font-bold text-emerald-600">Бесплатно</span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-[#261A12] pt-2.5 border-t border-[#EADBCA]">
                    <span>Итого к оплате:</span>
                    <span className="text-[#C3532C] text-xl font-black">
                      <AnimatedCounter value={total} suffix=" ₽" />
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="w-full text-center bg-[#FAF7F2] hover:bg-[#F2ECE1] text-[#261A12] py-3 rounded-xl text-xs font-bold transition-all border border-[#EADBCA]"
                  >
                    В корзину
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="w-full text-center btn-gold-shimmer py-3 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 text-white"
                  >
                    <span>Оформить</span>
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
