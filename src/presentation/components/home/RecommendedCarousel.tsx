'use client';

import React, { useState, useRef, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, animate, type Variants } from 'framer-motion';
import { ProductCard } from '@/presentation/components/catalog/ProductCard';
import { ProductModal } from '@/presentation/components/catalog/ProductModal';
import { ProductProps, Product } from '@/domain/entities/Product';
import { ProductFactory } from '@/domain/entities/ProductFactory';
import { ArrowRight, ChevronLeft, ChevronRight, ChefHat } from 'lucide-react';

interface RecommendedCarouselProps {
  products: ProductProps[];
}

const CARD_WIDTH = 300;
const CARD_GAP = 24;
const ITEM_STEP = CARD_WIDTH + CARD_GAP; // 324px

// Staggered Entrance Variants
const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const cardEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 260,
      damping: 20,
      mass: 0.8,
    },
  },
};

export const RecommendedCarousel: React.FC<RecommendedCarouselProps> = ({
  products: initialProducts,
}) => {
  const [products, setProducts] = useState<ProductProps[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const isClickLocked = useRef(false);
  const isDragging = useRef(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback fetch only if initialProducts is empty
  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      fetch('/api/products?featured=true')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setProducts(data);
          }
        })
        .catch(() => {});
    }
  }, [initialProducts]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const visibleCardsCount = 3;
  const maxIndex = useMemo(
    () => Math.max(0, products.length - visibleCardsCount),
    [products.length, visibleCardsCount]
  );

  // Animate x whenever currentIndex changes on desktop
  useEffect(() => {
    if (!isMobile) {
      animate(x, -currentIndex * ITEM_STEP, {
        type: 'spring',
        stiffness: 320,
        damping: 30,
        mass: 0.7,
      });
    }
  }, [currentIndex, isMobile, x]);

  const domainProducts = useMemo(() => {
    return products.map((p) => ProductFactory.create(p));
  }, [products]);

  const next = useCallback(() => {
    if (isClickLocked.current || products.length === 0) return;
    isClickLocked.current = true;

    if (isMobile && scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 290, behavior: 'smooth' });
    } else {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }

    setTimeout(() => {
      isClickLocked.current = false;
    }, 240);
  }, [isMobile, maxIndex, products.length]);

  const prev = useCallback(() => {
    if (isClickLocked.current || products.length === 0) return;
    isClickLocked.current = true;

    if (isMobile && scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -290, behavior: 'smooth' });
    } else {
      setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }

    setTimeout(() => {
      isClickLocked.current = false;
    }, 240);
  }, [isMobile, maxIndex, products.length]);

  const handleCardClick = (productProps: ProductProps) => {
    if (isDragging.current) return;
    const found = domainProducts.find((p) => p.id === productProps.id);
    if (found) setSelectedProduct(found);
  };

  // Center focal index on desktop (the middle card in view)
  const centerFocalIndex = Math.min(currentIndex + 1, products.length - 1);

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={sectionVariants}
      className="space-y-4 sm:space-y-6"
    >
      {/* Section Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest mb-1.5 bg-[#FBECE6] px-3.5 py-1 rounded-full border border-[#C3532C]/20">
            <ChefHat className="w-3.5 h-3.5 text-[#C3532C]" />
            <span>Шеф рекомендует</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold leading-tight text-[#261A12]">
            Рекомендуем попробовать
          </h2>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <Link
            href="/menu"
            className="inline-flex items-center gap-1 text-xs font-black text-[#C3532C] hover:text-[#A43E1B] transition-colors"
          >
            <span className="hidden sm:inline">Всё меню ({products.length}+)</span>
            <span className="sm:hidden">Меню</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={prev}
              className="p-2.5 sm:p-3 rounded-full border bg-white hover:bg-[#C3532C] text-[#261A12] hover:text-white border-[#EADBCA] hover:scale-105 active:scale-95 shadow-sm transition-all select-none cursor-pointer"
              aria-label="Предыдущее блюдо"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              className="p-2.5 sm:p-3 rounded-full border bg-white hover:bg-[#C3532C] text-[#261A12] hover:text-white border-[#EADBCA] hover:scale-105 active:scale-95 shadow-sm transition-all select-none cursor-pointer"
              aria-label="Следующее блюдо"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Body */}
      {isMobile ? (
        /* Mobile Touch-Optimized Scroll Container with Snapping */
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory py-3 -mx-4 px-4 scroll-smooth"
        >
          {products.map((item) => (
            <motion.div
              key={item.id}
              variants={cardEntranceVariants}
              className="w-[82vw] max-w-[290px] shrink-0 snap-center select-none"
            >
              <ProductCard
                product={item}
                onClickOverride={() => handleCardClick(item)}
              />
            </motion.div>
          ))}
        </div>
      ) : (
        /* Desktop Coverflow Depth & Momentum Elastic Drag Carousel */
        <div
          className="relative overflow-hidden pt-3 pb-8 -mx-4 px-4"
        >
          <motion.div
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -maxIndex * ITEM_STEP, right: 0 }}
            dragElastic={0.15}
            onDragStart={() => {
              isDragging.current = true;
            }}
            onDragEnd={(_, info) => {
              const offset = info.offset.x;
              const velocity = info.velocity.x;

              if (offset < -40 || velocity < -350) {
                next();
              } else if (offset > 40 || velocity > 350) {
                prev();
              } else {
                animate(x, -currentIndex * ITEM_STEP, {
                  type: 'spring',
                  stiffness: 350,
                  damping: 28,
                });
              }

              setTimeout(() => {
                isDragging.current = false;
              }, 140);
            }}
            className="flex gap-6 cursor-grab active:cursor-grabbing items-center will-change-transform"
          >
            {products.map((product, idx) => {
              // Coverflow Depth calculations: visible cards remain crisp & sharp without heavy blur rasterization
              const isVisibleInRow = idx >= currentIndex && idx < currentIndex + visibleCardsCount;
              const distFromCenter = Math.abs(idx - centerFocalIndex);
              const isCenter = distFromCenter === 0;

              const cardScale = isCenter ? 1.0 : isVisibleInRow ? 0.98 : 0.92;
              const cardOpacity = isVisibleInRow ? 1.0 : 0.7;
              const cardZIndex = isCenter ? 10 : isVisibleInRow ? 5 : 1;

              return (
                <motion.div
                  key={product.id}
                  variants={cardEntranceVariants}
                  animate={{
                    scale: cardScale,
                    opacity: cardOpacity,
                    zIndex: cardZIndex,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 320,
                    damping: 26,
                  }}
                  className="w-[300px] shrink-0 select-none transform-gpu origin-center will-change-transform"
                >
                  <ProductCard
                    product={product}
                    onClickOverride={() => handleCardClick(product)}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      )}

      {/* Selected Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </motion.section>
  );
};
