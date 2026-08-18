'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FlyingItem {
  id: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  imageUrl: string;
}

interface FlyToCartContextType {
  triggerFlyToCart: (startElement: HTMLElement | null, imageUrl: string) => void;
  isCartBouncing: boolean;
}

const FlyToCartContext = createContext<FlyToCartContextType | undefined>(undefined);

export const FlyToCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [flyingItems, setFlyingItems] = useState<FlyingItem[]>([]);
  const [isCartBouncing, setIsCartBouncing] = useState(false);
  const bounceTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const triggerFlyToCart = useCallback((startElement: HTMLElement | null, imageUrl: string) => {
    let startX = typeof window !== 'undefined' ? window.innerWidth / 2 : 200;
    let startY = typeof window !== 'undefined' ? window.innerHeight / 2 : 400;

    if (startElement) {
      const rect = startElement.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        startX = rect.left + rect.width / 2;
        startY = rect.top + rect.height / 2;
      }
    }

    // Locate the navbar cart button with precise fallback
    const cartButton =
      document.getElementById('navbar-cart-btn') ||
      document.querySelector('[data-cart-button="true"]');

    let endX = typeof window !== 'undefined' ? window.innerWidth - 65 : 300;
    let endY = 36;

    if (cartButton) {
      const cartRect = cartButton.getBoundingClientRect();
      if (cartRect.width > 0 && cartRect.height > 0) {
        endX = cartRect.left + cartRect.width / 2;
        endY = cartRect.top + cartRect.height / 2;
      }
    }

    const id = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newItem: FlyingItem = { id, startX, startY, endX, endY, imageUrl };

    setFlyingItems((prev) => [...prev, newItem]);

    // Trigger cart bounce right as the item hits the cart (~560ms)
    setTimeout(() => {
      setIsCartBouncing(true);
      if (bounceTimeoutRef.current) clearTimeout(bounceTimeoutRef.current);
      bounceTimeoutRef.current = setTimeout(() => {
        setIsCartBouncing(false);
      }, 550);
    }, 550);

    // Remove flying item after trajectory completes
    setTimeout(() => {
      setFlyingItems((prev) => prev.filter((item) => item.id !== id));
    }, 750);
  }, []);

  return (
    <FlyToCartContext.Provider value={{ triggerFlyToCart, isCartBouncing }}>
      {children}

      {/* Render flying particle animations */}
      <AnimatePresence>
        {flyingItems.map((item) => {
          const dx = item.endX - item.startX;
          // Smooth arching midpoint that stays well within the visible header area
          const midX = item.startX + dx * 0.58;
          const midY = Math.max(20, Math.min(item.startY * 0.45, item.endY + 45));

          const RADIUS = 26; // Half of 52px

          return (
            <motion.div
              key={item.id}
              initial={{
                position: 'fixed',
                left: 0,
                top: 0,
                x: item.startX - RADIUS,
                y: item.startY - RADIUS,
                width: 52,
                height: 52,
                scale: 1,
                opacity: 1,
                zIndex: 9999,
                pointerEvents: 'none',
              }}
              animate={{
                x: [item.startX - RADIUS, midX - RADIUS, item.endX - RADIUS],
                y: [item.startY - RADIUS, midY - RADIUS, item.endY - RADIUS],
                scale: [1, 1.15, 0.25],
                opacity: [1, 1, 1, 0],
                rotate: [0, -10, 15],
              }}
              transition={{
                duration: 0.62,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.55, 0.88, 1],
              }}
              className="rounded-full overflow-hidden border-2 border-[#C3532C] bg-white flex items-center justify-center ring-4 ring-[#C3532C]/30 shadow-[0_0_25px_rgba(195,83,44,0.6)]"
            >
              {item.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={item.imageUrl}
                  alt="item"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-[#C3532C]" />
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </FlyToCartContext.Provider>
  );
};

export const useFlyToCart = () => {
  const context = useContext(FlyToCartContext);
  if (!context) {
    throw new Error('useFlyToCart must be used within a FlyToCartProvider');
  }
  return context;
};
