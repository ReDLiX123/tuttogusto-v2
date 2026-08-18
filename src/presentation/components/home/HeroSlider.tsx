'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll, type Variants } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Award, Coffee } from 'lucide-react';
import { getImageUrl } from '@/presentation/utils/imageUtils';

interface SlideItem {
  id: number;
  subtitle: string;
  title: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  transformOrigin: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 1,
    subtitle: 'Кофейня премиум-класса «Туттогусто» • Хрустальный парк',
    title: 'Истинный вкус кофе & Итальянские традиции',
    description: 'Готовим из свежеобжаренных спешелти зерен 100% арабики и подаем авторские сытные блюда шеф-повара прямо из печи.',
    image: getImageUrl('/assets/menu/slider/slide-2.jpg'),
    ctaText: 'Выбрать в меню',
    ctaLink: '/menu',
    transformOrigin: '40% 35%',
  },
  {
    id: 2,
    subtitle: 'Ручная работа кондитеров каждое утро с 07:15',
    title: 'Свежая выпечка & Утренние завтраки',
    description: 'Хрустящие миндальные круассаны, нежные баскские чизкейки и теплые бриоши с лососем и яйцами пашот.',
    image: getImageUrl('/assets/menu/slider/slide-3.jpg'),
    ctaText: 'Выпечка и десерты',
    ctaLink: '/menu',
    transformOrigin: '65% 45%',
  },
  {
    id: 3,
    subtitle: 'Приготовим точно к вашему приходу с 07:15',
    title: 'Быстрый онлайн-предзаказ без ожидания',
    description: 'Оформите заказ на сайте по дороге на работу — бариста приготовит ваш любимый кофе горячим точно к вашему визиту.',
    image: getImageUrl('/assets/menu/slider/slide-4.jpg'),
    ctaText: 'Оформить предзаказ',
    ctaLink: '/menu',
    transformOrigin: '32% 60%',
  },
];

const AUTOPLAY_DURATION = 6500; // 6.5s per slide

// 3D Page Turn Slide Variants (GPU-accelerated)
const slide3DVariants: Variants = {
  enter: (direction: number) => ({
    rotateY: direction > 0 ? 22 : -22,
    opacity: 0,
    scale: 0.97,
    transformOrigin: direction > 0 ? 'right center' : 'left center',
    boxShadow: '0 20px 40px -12px rgba(38, 26, 18, 0.25)',
  }),
  center: {
    rotateY: 0,
    opacity: 1,
    scale: 1,
    transformOrigin: 'center center',
    boxShadow: '0 10px 30px -10px rgba(38, 26, 18, 0.08)',
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction: number) => ({
    rotateY: direction > 0 ? -22 : 22,
    opacity: 0,
    scale: 0.97,
    transformOrigin: direction > 0 ? 'left center' : 'right center',
    boxShadow: '0 20px 40px -12px rgba(38, 26, 18, 0.25)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// Cup Indicator Component
interface CupIndicatorProps {
  index: number;
  isActive: boolean;
  isPast: boolean;
  progressKey: number;
  durationMs: number;
  onClick: () => void;
}

const CupIndicator: React.FC<CupIndicatorProps> = ({
  index,
  isActive,
  isPast,
  progressKey,
  durationMs,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`group/cup relative flex flex-col items-center gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl transition-all duration-300 cursor-pointer ${
        isActive
          ? 'scale-105 sm:scale-110'
          : 'opacity-70 hover:opacity-100 hover:scale-105'
      }`}
      aria-label={`Перейти к слайду ${index + 1}`}
      title={`Слайд ${index + 1}`}
    >
      <div className="relative w-6 h-5 sm:w-8 sm:h-7 md:w-9 md:h-8">
        <svg
          viewBox="0 0 36 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          <defs>
            <linearGradient id={`cupFillGrad-${index}`} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#8A2B0E" />
              <stop offset="60%" stopColor="#C3532C" />
              <stop offset="95%" stopColor="#B86F1B" />
              <stop offset="100%" stopColor="#EADBCA" />
            </linearGradient>

            <mask id={`cupMask-${index}`}>
              <path
                d="M6 6H26V18C26 21.3137 23.3137 24 20 24H12C8.68629 24 6 21.3137 6 18V6Z"
                fill="#FFFFFF"
              />
            </mask>
          </defs>

          {/* Saucer / Plate */}
          <path
            d="M3 28C3 26.8954 6.58172 26 16 26C25.4183 26 29 26.8954 29 28C29 29.1046 25.4183 30 16 30C6.58172 30 3 29.1046 3 28Z"
            fill="#FAF7F2"
            stroke="#5A4537"
            strokeWidth="1.5"
            className="transition-colors group-hover/cup:stroke-[#C3532C]"
          />

          {/* Cup Handle */}
          <path
            d="M25 9.5C28 9.5 31.5 11 31.5 14.5C31.5 18 28 19.5 25 19.5"
            stroke={isActive ? '#C3532C' : '#5A4537'}
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            className="transition-colors"
          />

          {/* Cup Background (Porcelain) */}
          <path
            d="M6 6H26V18C26 21.3137 23.3137 24 20 24H12C8.68629 24 6 21.3137 6 18V6Z"
            fill="#FFFFFF"
            stroke={isActive ? '#C3532C' : '#847163'}
            strokeWidth="1.75"
          />

          {/* Filling Liquid Layer with Bottom-Up Animation */}
          <g mask={`url(#cupMask-${index})`}>
            {isActive ? (
              <motion.rect
                key={`filling-${progressKey}`}
                x="4"
                y="6"
                width="24"
                height="20"
                fill={`url(#cupFillGrad-${index})`}
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{
                  duration: durationMs / 1000,
                  ease: 'linear',
                }}
              />
            ) : isPast ? (
              <rect
                x="4"
                y="6"
                width="24"
                height="20"
                fill="#C3532C"
                opacity="0.85"
              />
            ) : null}
          </g>

          {/* Delicate Steam / Crema Sparkle on active cup */}
          {isActive && (
            <motion.path
              d="M13 3.5C12 2 14 1 13 0M19 4C18 2.5 20 1.5 19 0.5"
              stroke="#B86F1B"
              strokeWidth="1.2"
              strokeLinecap="round"
              initial={{ opacity: 0.2, y: 1 }}
              animate={{ opacity: [0.2, 0.8, 0.2], y: [-1, -3, -1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      </div>

      {/* Mini Slide Number Indicator */}
      <span
        className={`text-[9px] sm:text-[10px] font-extrabold tracking-wider transition-colors ${
          isActive ? 'text-[#C3532C]' : 'text-[#847163] group-hover/cup:text-[#261A12]'
        }`}
      >
        0{index + 1}
      </span>
    </button>
  );
};

export const HeroSlider: React.FC = () => {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [progressKey, setProgressKey] = useState<number>(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLockedRef = useRef(false);

  const current = ((page % SLIDES.length) + SLIDES.length) % SLIDES.length;

  // Responsive touch check
  const isTouchDeviceRef = useRef(false);
  useEffect(() => {
    isTouchDeviceRef.current = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }, []);

  // Subtle Mouse Parallax on background photo (desktop only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 75, damping: 20, mass: 0.4 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Parallax offsets for background photo
  const imgParallaxX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const imgParallaxY = useTransform(springY, [-0.5, 0.5], [-6, 6]);

  // Scroll-linked parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollParallaxY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDeviceRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normalizedX);
    mouseY.set(normalizedY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const paginate = useCallback((newDirection: number) => {
    if (isLockedRef.current) return;
    isLockedRef.current = true;
    setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
    setProgressKey((prev) => prev + 1);

    setTimeout(() => {
      isLockedRef.current = false;
    }, 650);
  }, []);

  const jumpToSlide = useCallback((targetIndex: number) => {
    if (isLockedRef.current || targetIndex === current) return;
    const dir = targetIndex > current ? 1 : -1;
    isLockedRef.current = true;
    setPage([targetIndex, dir]);
    setProgressKey((prev) => prev + 1);

    setTimeout(() => {
      isLockedRef.current = false;
    }, 650);
  }, [current]);

  // Reset autoplay timer
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      paginate(1);
    }, AUTOPLAY_DURATION);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [page, paginate]);

  const handleManualNext = () => {
    paginate(1);
  };

  const handleManualPrev = () => {
    paginate(-1);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className="relative w-full min-h-[580px] h-[580px] sm:h-[600px] md:h-[640px] rounded-3xl overflow-hidden shadow-2xl bg-[#FAF7F2] border border-[#EADBCA] touch-pan-y group select-none"
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={page}
          custom={direction}
          variants={slide3DVariants}
          initial="enter"
          animate="center"
          exit="exit"
          onPanEnd={(_, info) => {
            if (info.offset.x < -35) {
              handleManualNext();
            } else if (info.offset.x > 35) {
              handleManualPrev();
            }
          }}
          className="absolute inset-0 w-full h-full overflow-hidden rounded-3xl will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
        >
          {/* Dynamic Spine Crease Shadow */}
          <motion.div
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              background:
                direction >= 0
                  ? 'linear-gradient(90deg, rgba(38, 26, 18, 0.28) 0%, rgba(38, 26, 18, 0.08) 12%, transparent 30%)'
                  : 'linear-gradient(270deg, rgba(38, 26, 18, 0.28) 0%, rgba(38, 26, 18, 0.08) 12%, transparent 30%)',
            }}
          />

          {/* Background Image with Slow Subtle Ken Burns Zoom */}
          <motion.div
            key={`kenburns-${current}`}
            initial={{ scale: 1.0 }}
            animate={{ scale: 1.06 }}
            transition={{
              duration: AUTOPLAY_DURATION / 1000,
              ease: 'easeOut',
            }}
            style={{
              x: imgParallaxX,
              y: imgParallaxY,
              translateY: scrollParallaxY,
              transformOrigin: SLIDES[current].transformOrigin,
            }}
            className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          >
            <Image
              src={SLIDES[current].image}
              alt={SLIDES[current].title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
              priority={current === 0}
            />
          </motion.div>

          {/* Refined, Minimal Gradient Overlays for Maximum Photo Clarity */}
          {/* Left subtle scrim (only behind text, transparent on right 65%) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/90 via-[#FAF7F2]/45 sm:via-[#FAF7F2]/25 to-transparent pointer-events-none w-full md:w-[75%]" />
          {/* Bottom subtle edge transition */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2]/50 via-transparent to-transparent pointer-events-none" />

          {/* Slide Content with Staggered Entrance & Crisp Typography (GPU-accelerated, no blur) */}
          <div className="relative z-10 h-full max-w-4xl mx-auto px-5 sm:px-12 md:px-16 pt-7 pb-24 sm:pt-10 sm:pb-16 md:py-0 flex flex-col justify-start sm:justify-center space-y-3.5 sm:space-y-6">
            <motion.div
              key={`badge-${current}`}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 bg-white/92 border border-[#526638]/30 text-[#526638] text-[11px] sm:text-xs font-bold uppercase tracking-widest px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full w-fit backdrop-blur-md shadow-sm will-change-transform"
            >
              <Award className="w-3.5 h-3.5 text-[#C3532C] shrink-0" />
              <span className="line-clamp-1">{SLIDES[current].subtitle}</span>
            </motion.div>

            <motion.h1
              key={`title-${current}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.18, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-2xl xs:text-3xl sm:text-5xl md:text-7xl font-bold text-[#261A12] tracking-tight leading-[1.12] sm:leading-[1.06] max-w-3xl drop-shadow-sm will-change-transform"
            >
              {SLIDES[current].title}
            </motion.h1>

            <motion.p
              key={`desc-${current}`}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-base font-medium text-[#463225] max-w-xl leading-relaxed line-clamp-3 sm:line-clamp-none drop-shadow-[0_1px_2px_rgba(255,255,255,0.7)] will-change-transform"
            >
              {SLIDES[current].description}
            </motion.p>

            <motion.div
              key={`cta-${current}`}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.38, duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="pt-1 sm:pt-2 flex items-center gap-3 sm:gap-4 flex-wrap will-change-transform"
            >
              <Link
                href={SLIDES[current].ctaLink}
                className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-full font-black text-xs sm:text-sm shadow-xl transition-all transform hover:scale-105 active:scale-95 group text-white cursor-pointer"
              >
                <span>{SLIDES[current].ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="hidden sm:flex items-center gap-2 text-xs text-[#5A4537] font-medium bg-white/90 px-4 py-2 rounded-full border border-[#EADBCA] shadow-sm backdrop-blur-sm">
                <Coffee className="w-4 h-4 text-[#B86F1B]" />
                <span>100% Specialty Arabica</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={handleManualPrev}
        className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-25 p-3.5 bg-white/90 hover:bg-[#C3532C] text-[#261A12] hover:text-white rounded-full backdrop-blur-md border border-[#EADBCA] transition-all hover:scale-110 active:scale-95 shadow-lg select-none cursor-pointer"
        aria-label="Предыдущий слайд"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={handleManualNext}
        className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-25 p-3.5 bg-white/90 hover:bg-[#C3532C] text-[#261A12] hover:text-white rounded-full backdrop-blur-md border border-[#EADBCA] transition-all hover:scale-110 active:scale-95 shadow-lg select-none cursor-pointer"
        aria-label="Следующий слайд"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Cup-filling Autoplay Progress Indicators Bar */}
      <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-25 flex items-center gap-1.5 sm:gap-3 bg-white/90 backdrop-blur-md px-3 sm:px-4 py-1 sm:py-1.5 rounded-full border border-[#EADBCA] shadow-lg">
        {SLIDES.map((_, idx) => (
          <CupIndicator
            key={idx}
            index={idx}
            isActive={current === idx}
            isPast={current > idx}
            progressKey={progressKey}
            durationMs={AUTOPLAY_DURATION}
            onClick={() => jumpToSlide(idx)}
          />
        ))}
      </div>
    </section>
  );
};
