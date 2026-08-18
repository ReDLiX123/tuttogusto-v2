'use client';

import React, { useEffect } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = React.memo(
  ({ value, className = '', prefix = '', suffix = '' }) => {
    const springValue = useSpring(value, {
      mass: 0.8,
      stiffness: 75,
      damping: 15,
    });

    const display = useTransform(springValue, (current) =>
      Math.round(current).toLocaleString('ru-RU')
    );

    useEffect(() => {
      springValue.set(value);
    }, [value, springValue]);

    return (
      <span className={`inline-flex items-baseline font-inherit tabular-nums ${className}`}>
        {prefix && <span>{prefix}</span>}
        <motion.span>{display}</motion.span>
        {suffix && <span>{suffix}</span>}
      </span>
    );
  }
);

AnimatedCounter.displayName = 'AnimatedCounter';
