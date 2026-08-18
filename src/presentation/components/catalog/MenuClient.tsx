'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { CategoryFilter } from '@/presentation/components/catalog/CategoryFilter';
import { ProductCard } from '@/presentation/components/catalog/ProductCard';
import { ProductProps } from '@/domain/entities/Product';
import { Search, UtensilsCrossed, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { SchemaOrg } from '@/presentation/components/seo/SchemaOrg';

interface CategoryItem {
  id: string;
  name: string;
  slug?: string;
}

interface MenuClientProps {
  initialCategories: CategoryItem[];
  initialProducts: (ProductProps & { finalPrice?: number; badgeText?: string })[];
}

const ITEMS_PER_PAGE = 8;

export const MenuClient: React.FC<MenuClientProps> = ({
  initialCategories,
  initialProducts,
}) => {
  const [categories] = useState<CategoryItem[]>(initialCategories);
  const [products, setProducts] = useState<typeof initialProducts>(initialProducts);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  React.useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      fetch('/api/products')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setProducts(data);
          }
        })
        .catch(() => {});
    }
  }, [initialProducts]);

  // Reset to page 1 whenever category or search filter changes
  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.categoryId === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate pagination
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 160, behavior: 'smooth' });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20, scale: 0.98 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="space-y-8 py-6">
      <SchemaOrg products={products} categories={categories} />

      {/* Page Header with Italian elegance */}
      <div className="space-y-2.5">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C3532C] uppercase tracking-widest bg-[#FBECE6] px-3.5 py-1 rounded-full border border-[#C3532C]/20">
          <BookOpen className="w-3.5 h-3.5 text-[#C3532C]" />
          <span>Меню кофейни</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-[#261A12] tracking-tight">
          Меню & Каталог блюд
        </h1>
        <p className="text-sm text-[#5A4537] max-w-2xl leading-relaxed">
          Выберите авторский спешелти кофе, сытные горячие блюда кухни или свежевыпеченные круассаны. Оформите быстрый онлайн-предзаказ и заберите готовым без ожидания в очереди!
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 trattoria-panel p-4 sm:p-5 rounded-3xl border border-[#EADBCA] w-full overflow-hidden shadow-md bg-white">
        <div className="flex-1 min-w-0">
          <CategoryFilter
            categories={categories}
            activeCategoryId={activeCategory}
            onSelectCategory={handleCategoryChange}
          />
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-auto lg:min-w-[280px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C3532C]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Поиск по названию или составу..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAF7F2] border border-[#EADBCA] rounded-full text-xs text-[#261A12] placeholder-[#847163] focus:outline-none focus:border-[#C3532C] transition-all shadow-inner"
            aria-label="Поиск по меню"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-24 trattoria-panel rounded-3xl border border-[#EADBCA] space-y-3 bg-white"
        >
          <UtensilsCrossed className="w-12 h-12 mx-auto text-[#847163]" />
          <h3 className="text-lg font-bold text-[#261A12]">Блюда не найдены</h3>
          <p className="text-xs text-[#847163]">Попробуйте изменить категорию или поисковый запрос</p>
        </motion.div>
      ) : (
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${searchQuery}-${currentPage}`}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {paginatedProducts.map((product) => (
                <motion.div key={product.id} variants={cardVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Styled Animated Pagination Bar */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#EADBCA]">
              <span className="text-xs text-[#5A4537] font-medium">
                Показано <strong className="text-[#261A12]">{startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, filteredProducts.length)}</strong> из <strong className="text-[#261A12]">{filteredProducts.length}</strong> блюд
              </span>

              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                    currentPage === 1
                      ? 'bg-stone-100 text-stone-300 border-transparent cursor-not-allowed'
                      : 'bg-white hover:bg-[#C3532C] text-[#261A12] hover:text-white border-[#EADBCA] shadow-sm'
                  }`}
                  aria-label="Предыдущая страница"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>

                <div className="flex items-center gap-1.5 px-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <motion.button
                      key={page}
                      whileHover={{ scale: 1.08 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => goToPage(page)}
                      className={`w-9 h-9 rounded-full text-xs font-black transition-all flex items-center justify-center cursor-pointer ${
                        currentPage === page
                          ? 'bg-gradient-to-r from-[#C3532C] to-[#B86F1B] text-white shadow-md ring-2 ring-[#C3532C]/30'
                          : 'bg-white hover:bg-[#FAF7F2] text-[#5A4537] border border-[#EADBCA] hover:border-[#C3532C]/40 shadow-sm'
                      }`}
                    >
                      {page}
                    </motion.button>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                    currentPage === totalPages
                      ? 'bg-stone-100 text-stone-300 border-transparent cursor-not-allowed'
                      : 'bg-white hover:bg-[#C3532C] text-[#261A12] hover:text-white border-[#EADBCA] shadow-sm'
                  }`}
                  aria-label="Следующая страница"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
