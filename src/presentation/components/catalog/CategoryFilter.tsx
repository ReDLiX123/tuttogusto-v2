'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Category } from '@/domain/entities/Category';
import { Utensils, Coffee, Cake, LayoutGrid } from 'lucide-react';

export interface CategoryFilterItem {
  id: string;
  name: string;
  slug?: string;
}

interface CategoryFilterProps {
  categories: (Category | CategoryFilterItem)[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategoryId,
  onSelectCategory,
}) => {
  const getCategoryIcon = (slug?: string) => {
    switch (slug) {
      case 'kitchen':
        return <Utensils className="w-4 h-4" />;
      case 'drinks':
        return <Coffee className="w-4 h-4" />;
      case 'bakery':
        return <Cake className="w-4 h-4" />;
      default:
        return <LayoutGrid className="w-4 h-4" />;
    }
  };

  const allItems = [
    { id: 'all', name: 'Всё меню', slug: 'all' },
    ...categories,
  ];

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full">
        {allItems.map((cat) => {
          const isActive = activeCategoryId === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs font-black transition-colors flex items-center gap-2 select-none min-h-[42px] shrink-0 cursor-pointer ${
                isActive ? 'text-white' : 'text-[#5A4537] hover:text-[#261A12]'
              }`}
            >
              {/* Morphing pill background indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 bg-gradient-to-r from-[#C3532C] to-[#B86F1B] rounded-full shadow-md shadow-[#C3532C]/20"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}

              {/* Non-active background border */}
              {!isActive && (
                <div className="absolute inset-0 bg-white rounded-full border border-[#EADBCA] hover:border-[#C3532C]/40 transition-colors shadow-sm" />
              )}

              <span className="relative z-10 shrink-0">
                {getCategoryIcon(cat.slug)}
              </span>
              <span className="relative z-10 font-bold tracking-wide">
                {cat.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
