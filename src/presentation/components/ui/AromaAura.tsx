import React from 'react';

interface AromaAuraProps {
  type: 'DRINK' | 'BAKERY' | 'HOT';
  className?: string;
}

export const AromaAura: React.FC<AromaAuraProps> = React.memo(({ type, className = '' }) => {
  const isCoffee = type === 'DRINK';
  const gradId = `aromaGrad-${type}-${isCoffee ? 'c' : 'b'}`;

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden rounded-2xl ${className}`}
      aria-hidden="true"
    >
      {/* 1. Primary Warm Breathing Halo in the top corner (Pure GPU CSS animation) */}
      <div
        className={`absolute -top-6 -right-6 w-36 h-36 rounded-full pointer-events-none ${
          isCoffee ? 'animate-aura-halo-coffee' : 'animate-aura-halo-bakery'
        }`}
        style={{
          background: isCoffee
            ? 'radial-gradient(circle, rgba(184, 111, 27, 0.32) 0%, rgba(195, 83, 44, 0.18) 35%, rgba(195, 83, 44, 0) 70%)'
            : 'radial-gradient(circle, rgba(219, 106, 67, 0.30) 0%, rgba(184, 111, 27, 0.16) 35%, rgba(184, 111, 27, 0) 70%)',
        }}
      />

      {/* 2. Secondary Ambient Oven/Brewer Light Glow across the top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-16 pointer-events-none opacity-40 group-hover:opacity-75 transition-opacity duration-700"
        style={{
          background: isCoffee
            ? 'linear-gradient(180deg, rgba(184, 111, 27, 0.12) 0%, rgba(195, 83, 44, 0.04) 60%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(195, 83, 44, 0.14) 0%, rgba(184, 111, 27, 0.05) 60%, transparent 100%)',
        }}
      />

      {/* 3. Delicate Abstract Heat Wave / Vapor SVG lines (GPU float) */}
      <div className="absolute top-2 right-3 w-12 h-14 opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none">
        <svg
          viewBox="0 0 40 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor={isCoffee ? '#B86F1B' : '#C3532C'} stopOpacity="0.85" />
              <stop offset="60%" stopColor={isCoffee ? '#DDA15E' : '#E07A5F'} stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Wave 1 */}
          <path
            d="M12 44C10 36 16 30 14 22C12 14 18 8 16 2"
            stroke={`url(#${gradId})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            className="animate-aura-wave-1"
          />

          {/* Wave 2 */}
          <path
            d="M24 46C22 37 28 32 26 24C24 16 30 10 28 4"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            strokeLinecap="round"
            className="animate-aura-wave-2"
          />
        </svg>
      </div>
    </div>
  );
});

AromaAura.displayName = 'AromaAura';
