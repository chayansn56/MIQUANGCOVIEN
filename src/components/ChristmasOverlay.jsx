import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  size: `${(i % 3) * 2 + 4}px`,
  duration: `${8 + (i % 7) * 2}s`,
  delay: `${-(i % 10) * 1.1}s`,
  opacity: 0.35 + (i % 4) * 0.15,
}));

export default function ChristmasOverlay() {
  const { t } = useLanguage();
  const [bannerVisible, setBannerVisible] = useState(true);

  return (
    <>
      {/* Gentle Falling Snow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className="snowflake absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]"
            style={{
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
            }}
          />
        ))}
      </div>

      {/* Festive Merry Christmas Top Banner */}
      {bannerVisible && (
        <div className="relative z-50 bg-gradient-to-r from-emerald-950 via-brand-black to-red-950 border-b border-turmeric-500/40 text-white px-4 py-2.5 text-center">
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2.5 text-xs sm:text-sm font-medium pr-8">
            <Sparkles className="w-4 h-4 text-turmeric-400 flex-shrink-0 animate-pulse" />
            <span>
              <strong className="text-turmeric-300 font-serif tracking-wide">
                {t('Merry Christmas & Happy Holidays!', 'Chúc Mừng Giáng Sinh An Lành!')}
              </strong>{' '}
              <span className="text-stone-200 hidden sm:inline">
                {t(
                  'Warm wishes from Mì Quảng Cô Viên — celebrating the season with golden turmeric warmth.',
                  'Mì Quảng Cô Viên kính chúc quý khách mùa lễ hội ấm áp và trọn vẹn hương vị.'
                )}
              </span>
            </span>
            <Sparkles className="w-4 h-4 text-turmeric-400 flex-shrink-0 animate-pulse hidden sm:inline" />
          </div>
          <button
            onClick={() => setBannerVisible(false)}
            aria-label={t('Dismiss holiday banner', 'Đóng thông báo Giáng Sinh')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
