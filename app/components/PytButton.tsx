'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/i18n/LanguageContext';

interface PytButtonProps {
  onClick: () => void;
}

export default function PytButton({ onClick }: PytButtonProps) {
  const { t } = useLanguage();
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = () => {
    setIsPressed(true);
    onClick();
    setTimeout(() => setIsPressed(false), 150);
  };

  return (
    <div className="relative">
      {/* Emergency button - clean and simple */}
      <button
        onClick={handleClick}
        className={`
          relative
          w-64 h-64 md:w-80 md:h-80
          rounded-full
          bg-gradient-to-b from-red-500 to-red-700
          text-white text-6xl md:text-7xl font-black
          uppercase tracking-widest
          transition-all duration-150
          ${isPressed
            ? 'shadow-[inset_0_8px_20px_rgba(0,0,0,0.7)] translate-y-2'
            : 'shadow-[0_10px_0_rgb(139,0,0),0_15px_25px_rgba(0,0,0,0.4)] hover:translate-y-1 hover:shadow-[0_9px_0_rgb(139,0,0),0_14px_23px_rgba(0,0,0,0.4)]'
          }
        `}
        style={{
          textShadow: '0 4px 8px rgba(0,0,0,0.6)',
        }}
      >
        {/* Top shine for emergency button look */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 via-transparent to-transparent pointer-events-none"></div>

        {/* Text */}
        <span className="relative z-10 text-center leading-tight">
          {t('pytButton').length > 4
            ? t('pytButton').match(/.{1,4}/g)?.map((chunk, i) => (
                <span key={i} className="block">{chunk}</span>
              ))
            : t('pytButton')
          }
        </span>
      </button>
    </div>
  );
}
