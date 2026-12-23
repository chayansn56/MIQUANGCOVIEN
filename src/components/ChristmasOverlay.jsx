import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Gift } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  size: `${(i % 3) * 2 + 4}px`,
  duration: `${8 + (i % 7) * 2}s`,
  delay: `${-(i % 10) * 1.1}s`,
  opacity: 0.35 + (i % 4) * 0.15,
}));

export default function ChristmasOverlay({ festiveEnabled = true }) {
  const { t } = useLanguage();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [cardOpen, setCardOpen] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const lastSparkleTime = useRef(0);

  useEffect(() => {
    if (!festiveEnabled) return;

    const handleMouseMove = (e) => {
      const now = Date.now();
      if (now - lastSparkleTime.current < 45) return;
      lastSparkleTime.current = now;

      const id = `${now}-${Math.random()}`;
      setSparkles((prev) => [...prev.slice(-14), { id, x: e.clientX, y: e.clientY }]);

      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== id));
      }, 700);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [festiveEnabled]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCardOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {festiveEnabled && (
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

          {/* Santa & Reindeer Sleigh Flying Across the Sky */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed top-24 left-0 z-40 santa-sleigh flex items-center gap-2 select-none"
          >
            <div className="flex items-center gap-1.5 bg-brand-black/80 backdrop-blur-md border border-turmeric-500/50 rounded-full px-3.5 py-1.5 shadow-lg shadow-amber-950/40">
              <span className="text-base sm:text-lg" role="img" aria-label="Santa Sleigh">
                🛷🎅
              </span>
              <span className="text-base sm:text-lg" role="img" aria-label="Reindeer">
                🦌🦌✨
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-turmeric-300 hidden sm:inline pl-1">
                Merry Christmas!
              </span>
            </div>
          </div>

          {/* Golden Stardust Cursor Trail */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden hidden md:block">
            {sparkles.map((s) => (
              <span
                key={s.id}
                className="stardust-particle absolute w-2 h-2 rounded-full bg-turmeric-400 shadow-[0_0_8px_rgba(251,191,36,0.9)]"
                style={{ left: s.x, top: s.y }}
              />
            ))}
          </div>
        </>
      )}

      {/* Festive Merry Christmas Top Banner */}
      {bannerVisible && (
        <div className="relative z-50 bg-gradient-to-r from-emerald-950 via-brand-black to-red-950 border-b border-turmeric-500/40 text-white px-4 py-2.5 text-center">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-medium pr-8">
            <Sparkles className="w-4 h-4 text-turmeric-400 flex-shrink-0 animate-pulse" />
            <span>
              <strong className="text-turmeric-300 font-serif tracking-wide">
                {t('Merry Christmas & Happy Holidays!', 'Chúc Mừng Giáng Sinh An Lành!')}
              </strong>{' '}
              <span className="text-stone-200 hidden md:inline">
                {t(
                  'Warm wishes from Mì Quảng Cô Viên — celebrating the season with golden turmeric warmth.',
                  'Mì Quảng Cô Viên kính chúc quý khách mùa lễ hội ấm áp và trọn vẹn hương vị.'
                )}
              </span>
            </span>
            <button
              onClick={() => setCardOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-turmeric-500/20 hover:bg-turmeric-500 text-turmeric-300 hover:text-brand-black border border-turmeric-500/50 text-[10px] font-bold uppercase tracking-wider transition-all"
            >
              <Gift className="w-3 h-3" />
              <span>{t('Holiday Card', 'Thiệp Giáng Sinh')}</span>
            </button>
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

      {/* Luxury Season's Greetings Card Modal */}
      {cardOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="christmas-card-title"
          onClick={() => setCardOpen(false)}
        >
          <div
            className="relative max-w-lg w-full rounded-3xl bg-gradient-to-br from-brand-black via-emerald-950/90 to-brand-espresso border-2 border-turmeric-500/70 p-8 sm:p-10 text-center text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCardOpen(false)}
              aria-label={t('Close card', 'Đóng thiệp')}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-turmeric-500 hover:text-brand-black flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-turmeric-500/20 border border-turmeric-400/60 mb-5 text-2xl">
              🎄
            </div>
            <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-turmeric-400 mb-2">
              {t("Season's Greetings", 'Lời Chúc Mùa Lễ Hội')}
            </span>
            <h2 id="christmas-card-title" className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              {t('Merry Christmas!', 'Giáng Sinh An Lành!')}
            </h2>
            <p className="text-stone-200 text-sm leading-relaxed mb-6 font-light">
              {t(
                'May your holidays be filled with warmth, joy, and unforgettable gatherings around the table. Thank you for being part of the Mì Quảng Cô Viên family.',
                'Kính chúc quý khách và gia đình một mùa Giáng Sinh ấm áp, hạnh phúc và những bữa ăn sum vầy trọn vẹn hương vị tại Mì Quảng Cô Viên.'
              )}
            </p>
            <div className="pt-5 border-t border-turmeric-500/30 text-xs text-turmeric-300 space-y-1">
              <p className="font-semibold tracking-wide uppercase">
                Mì Quảng Cô Viên Culinary House
              </p>
              <p className="text-stone-400 text-[11px]">
                Founder Pran Nath Soni &middot; Co-Founder Cô Viên &middot; Director &amp; CEO Chayan Soni
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
