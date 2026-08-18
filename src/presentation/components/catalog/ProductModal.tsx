'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, Clock, Weight, Check, Coffee, Croissant, Flame } from 'lucide-react';
import { Product } from '@/domain/entities/Product';
import { useCart } from '@/presentation/context/CartContext';
import { useFlyToCart } from '@/presentation/context/FlyToCartContext';
import { getImageUrl } from '@/presentation/utils/imageUtils';
import { AromaAura } from '@/presentation/components/ui/AromaAura';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { triggerFlyToCart } = useFlyToCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement>(null);

  if (!isOpen) return null;

  const isHotDrink = product.type === 'DRINK' || product.title.toLowerCase().includes('кофе') || product.title.toLowerCase().includes('капучино') || product.title.toLowerCase().includes('латте') || product.title.toLowerCase().includes('раф');
  const isBakery = product.type === 'BAKERY' || product.title.toLowerCase().includes('круассан') || product.title.toLowerCase().includes('чизкейк') || product.title.toLowerCase().includes('бриошь') || product.title.toLowerCase().includes('выпечк');

  const handleAdd = () => {
    if (addBtnRef.current) {
      triggerFlyToCart(addBtnRef.current, getImageUrl(product.image));
    }
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 700);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 15 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl bg-white border border-[#EADBCA] rounded-3xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 bg-white/90 text-[#261A12] hover:text-[#C3532C] rounded-full backdrop-blur-sm border border-[#EADBCA] transition-colors shadow-md cursor-pointer"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image col */}
          <div className="relative aspect-square md:aspect-auto w-full bg-[#FAF7F2] overflow-hidden">
            {/* Ambient heat aura */}
            {isHotDrink && <AromaAura type="DRINK" />}
            {isBakery && <AromaAura type="BAKERY" />}

            <Image
              src={getImageUrl(product.image)}
              alt={product.title}
              fill
              className="object-cover"
            />
          </div>

          {/* Details col */}
          <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 bg-white">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 bg-[#FBECE6] text-[#C3532C] text-xs font-bold px-3 py-1 rounded-full border border-[#C3532C]/25">
                {isHotDrink && <Coffee className="w-3.5 h-3.5 text-[#B86F1B]" />}
                {isBakery && <Croissant className="w-3.5 h-3.5 text-[#C3532C]" />}
                {!isHotDrink && !isBakery && <Flame className="w-3.5 h-3.5 text-[#526638]" />}
                <span>{product.getFormattedBadge()}</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#261A12] leading-tight">
                {product.title}
              </h2>

              <p className="text-xs sm:text-sm text-[#5A4537] leading-relaxed">
                {product.description}
              </p>

              {/* Specs badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A4537] pt-2 border-t border-[#EADBCA]">
                {product.weightVolume && (
                  <div className="flex items-center gap-1.5">
                    <Weight className="w-4 h-4 text-[#526638]" />
                    <span>Порция: <strong className="text-[#261A12]">{product.weightVolume}</strong></span>
                  </div>
                )}
                {product.prepTime && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#B86F1B]" />
                    <span>Готовка: <strong className="text-[#261A12]">~{product.prepTime} мин</strong></span>
                  </div>
                )}
              </div>
            </div>

            {/* Price & Quantity & Action */}
            <div className="space-y-4 pt-4 border-t border-[#EADBCA]">
              <div className="flex items-center justify-between">
                <div>
                  <span className="block text-[11px] text-[#847163] uppercase tracking-wider font-bold">Итого</span>
                  <span className="text-2xl font-black text-[#261A12]">
                    {product.getFinalPrice() * quantity} ₽
                  </span>
                </div>

                {/* Quantity selector */}
                <div className="flex items-center bg-[#FAF7F2] rounded-xl p-1 border border-[#EADBCA]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 text-[#5A4537] hover:text-[#261A12] transition-colors cursor-pointer"
                    aria-label="Уменьшить"
                  >
                    <Minus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-[#261A12]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 text-[#5A4537] hover:text-[#261A12] transition-colors cursor-pointer"
                    aria-label="Увеличить"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

              <button
                ref={addBtnRef}
                onClick={handleAdd}
                className={`w-full py-4 rounded-xl text-sm font-black flex items-center justify-center gap-2 transition-all shadow-xl active:scale-98 cursor-pointer ${
                  isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'btn-gold-shimmer text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-5 h-5 stroke-[3]" />
                    <span>Добавлено в предзаказ!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>Добавить {quantity} шт. • {product.getFinalPrice() * quantity} ₽</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
