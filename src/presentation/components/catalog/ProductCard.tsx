'use client';

import React, { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Eye, Flame, Coffee, Croissant, Check } from 'lucide-react';
import { Product, ProductProps } from '@/domain/entities/Product';
import { ProductFactory } from '@/domain/entities/ProductFactory';
import { useCart } from '@/presentation/context/CartContext';
import { useFlyToCart } from '@/presentation/context/FlyToCartContext';
import { ProductModal } from './ProductModal';
import { getImageUrl } from '@/presentation/utils/imageUtils';
import { AromaAura } from '@/presentation/components/ui/AromaAura';

interface ProductCardProps {
  product: Product | ProductProps;
  onClickOverride?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product: rawProduct, onClickOverride }) => {
    const { cart, addToCart, updateQuantity } = useCart();
    const { triggerFlyToCart } = useFlyToCart();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isJustAdded, setIsJustAdded] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);
    const addBtnRef = useRef<HTMLButtonElement>(null);
    const justAddedTimerRef = useRef<NodeJS.Timeout | null>(null);

    // Reconstruct Product entity if plain object is passed across RSC boundary
    const product: Product = useMemo(() => {
      if (rawProduct instanceof Product) {
        return rawProduct;
      }
      return ProductFactory.create(rawProduct as ProductProps);
    }, [rawProduct]);

    // Find quantity in cart for this product
    const cartItem = cart.items.find((item) => item.product.id === product.id);
    const quantityInCart = cartItem ? cartItem.quantity : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
      e.stopPropagation();
      const btn = addBtnRef.current || cardRef.current;
      triggerFlyToCart(btn, getImageUrl(product.image));
      addToCart(product, 1);

      // Trigger spring morphing animation on button
      setIsJustAdded(true);
      if (justAddedTimerRef.current) clearTimeout(justAddedTimerRef.current);
      justAddedTimerRef.current = setTimeout(() => {
        setIsJustAdded(false);
      }, 850);
    };

    const handleIncrement = (e: React.MouseEvent) => {
      e.stopPropagation();
      const btn = addBtnRef.current || cardRef.current;
      triggerFlyToCart(btn, getImageUrl(product.image));
      updateQuantity(product.id, quantityInCart + 1);
    };

    const handleDecrement = (e: React.MouseEvent) => {
      e.stopPropagation();
      updateQuantity(product.id, quantityInCart - 1);
    };

    const handleCardClick = () => {
      if (onClickOverride) {
        onClickOverride();
      } else {
        setIsModalOpen(true);
      }
    };

    const finalPrice = product.getFinalPrice();
    const badgeText = product.getFormattedBadge();
    const isHotDrink =
      product.type === 'DRINK' ||
      product.title.toLowerCase().includes('кофе') ||
      product.title.toLowerCase().includes('капучино') ||
      product.title.toLowerCase().includes('латте') ||
      product.title.toLowerCase().includes('раф');
    const isBakery =
      product.type === 'BAKERY' ||
      product.title.toLowerCase().includes('круассан') ||
      product.title.toLowerCase().includes('чизкейк') ||
      product.title.toLowerCase().includes('бриошь') ||
      product.title.toLowerCase().includes('выпечк');

    return (
      <>
        <div
          ref={cardRef}
          onClick={handleCardClick}
          className="h-full trattoria-card rounded-2xl overflow-hidden flex flex-col justify-between cursor-pointer group relative border border-[#EADBCA] shadow-md select-none bg-white will-change-transform"
        >
          {/* Delicate Aroma Aura & Warm Glow for hot coffee & freshly baked bakery */}
          {isHotDrink && <AromaAura type="DRINK" />}
          {isBakery && <AromaAura type="BAKERY" />}

          {/* Image Container with Soft Zoom & Warm Glow */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7F2EA] shrink-0">
            <Image
              src={getImageUrl(product.image)}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />

            {/* Badge */}
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#261A12] text-[11px] font-bold px-3 py-1 rounded-full border border-[#EADBCA] flex items-center gap-1.5 shadow-sm">
              {isHotDrink && <Coffee className="w-3 h-3 text-[#B86F1B]" />}
              {isBakery && <Croissant className="w-3 h-3 text-[#C3532C]" />}
              {!isHotDrink && !isBakery && <Flame className="w-3 h-3 text-[#526638]" />}
              <span>{badgeText}</span>
            </div>

            {/* Discount Tag */}
            {product.discount > 0 && (
              <div className="absolute top-3 right-3 bg-[#842232] text-white text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-md border border-white/30">
                -{product.discount}%
              </div>
            )}

            {/* Quick View Hover Icon with Spring Reveal */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <span className="bg-white/95 text-[#261A12] text-xs font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-[#EADBCA] backdrop-blur-sm transform group-hover:scale-105 transition-transform duration-200">
                <Eye className="w-3.5 h-3.5 text-[#C3532C]" /> Подробнее
              </span>
            </div>
          </div>

          {/* Content Details */}
          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 bg-white">
            <div className="space-y-1.5">
              <h3 className="min-h-[2.5rem] font-heading text-base sm:text-lg font-bold text-[#261A12] group-hover:text-[#C3532C] transition-colors line-clamp-2 leading-snug flex items-center">
                {product.title}
              </h3>
              <p className="min-h-[2.4rem] text-xs sm:text-sm text-[#5A4537]/85 line-clamp-2 leading-relaxed font-normal">
                {product.description}
              </p>
            </div>

            {/* Footer: Price & Morphing Add/Quantity Controller */}
            <div className="flex items-center justify-between pt-3 border-t border-[#EADBCA] gap-2">
              <div className="flex items-baseline gap-1.5 shrink-0">
                <span className="text-base sm:text-lg font-black text-[#261A12]">{finalPrice} ₽</span>
                {product.discount > 0 && (
                  <span className="text-xs text-[#847163] line-through font-medium">
                    {product.price} ₽
                  </span>
                )}
              </div>

              {quantityInCart > 0 && !isJustAdded ? (
                /* Quantity Stepper when item is already in cart */
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center bg-[#C3532C] text-white rounded-xl p-1 font-black shadow-md border border-[#A43E1B] transition-all"
                >
                  <button
                    onClick={handleDecrement}
                    className="p-1 hover:bg-black/15 rounded-lg transition-colors text-white cursor-pointer"
                    title="Уменьшить"
                    aria-label="Уменьшить количество"
                  >
                    <Minus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                  <span className="text-xs font-black px-2 min-w-[20px] text-center text-white">
                    {quantityInCart}
                  </span>
                  <button
                    ref={addBtnRef}
                    onClick={handleIncrement}
                    className="p-1 hover:bg-black/15 rounded-lg transition-colors text-white cursor-pointer"
                    title="Увеличить"
                    aria-label="Увеличить количество"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </motion.div>
              ) : (
                /* Morphing Add Button with Spring Pop & Overshoot */
                <AnimatePresence mode="wait">
                  {isJustAdded ? (
                    <motion.button
                      key="added-state"
                      ref={addBtnRef}
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{
                        scale: 1.0,
                        opacity: 1,
                        backgroundColor: '#C3532C',
                      }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 450,
                        damping: 15,
                        mass: 0.6,
                      }}
                      className="p-2 sm:px-3.5 sm:py-2 rounded-xl font-bold flex items-center gap-1 text-xs bg-[#C3532C] text-white shadow-lg shadow-[#C3532C]/35 select-none"
                      aria-label="Добавлено в корзину"
                    >
                      <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                      >
                        <Check className="w-4 h-4 stroke-[3]" />
                      </motion.span>
                      <span className="font-black">+1 в чек</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      key="idle-state"
                      ref={addBtnRef}
                      onClick={handleAddToCart}
                      whileTap={{ scale: 0.92 }}
                      className="p-2 sm:px-3.5 sm:py-2 rounded-xl transition-all duration-300 font-bold flex items-center gap-1.5 text-xs bg-[#FBECE6] hover:bg-[#C3532C] text-[#C3532C] hover:text-white border border-[#C3532C]/30 hover:border-[#C3532C] shadow-sm hover:shadow-md active:scale-95 cursor-pointer group/btn"
                      aria-label={`Добавить в заказ ${product.title}`}
                    >
                      <Plus className="w-4 h-4 stroke-[2.5] group-hover/btn:rotate-90 transition-transform duration-300" />
                      <span className="font-extrabold">Заказать</span>
                    </motion.button>
                  )}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

        {/* Detail Modal */}
        {isModalOpen && (
          <ProductModal
            product={product}
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
          />
        )}
      </>
    );
  }
);

ProductCard.displayName = 'ProductCard';
