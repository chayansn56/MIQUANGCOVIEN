import React, { useState } from 'react';
import { Menu, X, Globe, Snowflake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const FAIRY_LIGHTS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  delay: `${(i % 5) * 0.45}s`,
  color: i % 3 === 0 ? 'bg-turmeric-400' : i % 3 === 1 ? 'bg-amber-300' : 'bg-emerald-400',
}));

export default function Header({ currentTab, setCurrentTab, festiveEnabled = true, onToggleFestive }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  const navItems = [
    { id: 'home', label: t('Home', 'Trang Chủ') },
    { id: 'heritage', label: t('Heritage', 'Di Sản') },
    { id: 'craft', label: t('The Craft', 'Tinh Hoa') },
    { id: 'dishes', label: t('Dishes', 'Thực Đơn') },
    { id: 'leadership', label: t('Leadership', 'Lãnh Đạo') },
    { id: 'locations', label: t('Locations', 'Chi Nhánh') },
    { id: 'corporate', label: t('Corporate', 'Doanh Nghiệp') },
  ];

  const handleNavClick = (id) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-black/95 backdrop-blur-md border-b border-brand-charcoal text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Insignia */}
        <button 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 flex-shrink-0 text-left group focus:outline-none"
        >
          <div className="relative w-11 h-11 rounded-full border border-turmeric-500 overflow-visible p-0.5 bg-white shadow-md flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
            <img src="/assets/logo.png" alt="Mì Quảng Cô Viên Logo" className="w-full h-full object-contain rounded-full" />
            {festiveEnabled && (
              <span
                aria-hidden="true"
                className="absolute -top-2.5 -right-1.5 text-sm rotate-12 drop-shadow"
              >
                🎅
              </span>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-white leading-tight">
              MÌ QUẢNG CÔ VIÊN
            </span>
            <span className="text-[8px] uppercase tracking-[0.25em] text-turmeric-400 font-bold hidden sm:block">
              {t('Central Vietnam Heritage', 'Di Sản Ẩm Thực Miền Trung')}
            </span>
          </div>
        </button>

        {/* Desktop Nav Links */}
        <nav className="hidden xl:flex items-center gap-6 2xl:gap-8 text-xs font-semibold tracking-[0.12em] uppercase" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              aria-current={currentTab === item.id ? 'page' : undefined}
              className={`transition-colors py-1 focus:outline-none ${
                currentTab === item.id
                  ? 'text-turmeric-400 border-b-2 border-turmeric-500 font-bold'
                  : 'text-stone-300 hover:text-turmeric-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action & Language Switcher */}
        <div className="hidden sm:flex items-center gap-2.5 flex-shrink-0">
          {onToggleFestive && (
            <button
              onClick={onToggleFestive}
              aria-label={t('Toggle festive effects', 'Bật/tắt hiệu ứng Giáng Sinh')}
              title={t('Toggle festive effects', 'Bật/tắt hiệu ứng Giáng Sinh')}
              className={`p-2 rounded-full border transition-all ${
                festiveEnabled
                  ? 'border-turmeric-500/60 bg-turmeric-500/15 text-turmeric-300'
                  : 'border-stone-700 bg-brand-espresso text-stone-400 hover:text-stone-200'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={toggleLang}
            aria-label={t('Switch to Vietnamese', 'Chuyển sang Tiếng Anh')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-stone-700 bg-brand-espresso text-stone-200 hover:border-turmeric-500 hover:text-turmeric-400 text-[11px] font-bold tracking-[0.12em] uppercase transition-all"
          >
            <Globe className="w-3.5 h-3.5 text-turmeric-400" />
            <span>{lang === 'en' ? 'VI' : 'EN'}</span>
          </button>
          <button
            onClick={() => handleNavClick('locations')}
            className="px-5 py-2 rounded-full bg-turmeric-500 text-brand-black text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-turmeric-400 transition-all duration-300 shadow-md"
          >
            {t('Find Hubs', 'Tìm Chi Nhánh')}
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label="Toggle Navigation"
          className="xl:hidden p-2 text-stone-300 hover:text-turmeric-400 flex-shrink-0 focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div id="mobile-nav-menu" className="xl:hidden bg-brand-black border-b border-brand-charcoal px-6 py-6 space-y-3 text-xs uppercase tracking-[0.18em]">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`block w-full text-left py-2 focus:outline-none ${
                currentTab === item.id
                  ? 'text-turmeric-400 font-bold'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 border-t border-brand-charcoal flex items-center justify-between">
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-stone-700 bg-brand-espresso text-stone-200 text-[11px] font-bold tracking-[0.12em] uppercase"
            >
              <Globe className="w-3.5 h-3.5 text-turmeric-400" />
              <span>{lang === 'en' ? 'Tiếng Việt (VI)' : 'English (EN)'}</span>
            </button>
            <button
              onClick={() => handleNavClick('locations')}
              className="px-4 py-2 rounded-full bg-turmeric-500 text-brand-black text-[11px] font-bold tracking-[0.12em] uppercase"
            >
              {t('Find Hubs', 'Tìm Chi Nhánh')}
            </button>
          </div>
        </div>
      )}
      {/* Twinkling Golden Fairy Lights */}
      {festiveEnabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-around px-2 translate-y-1/2"
        >
          {FAIRY_LIGHTS.map((light) => (
            <span
              key={light.id}
              className={`fairy-light w-1.5 h-1.5 rounded-full ${light.color} shadow-[0_0_8px_rgba(251,191,36,0.8)]`}
              style={{ animationDelay: light.delay }}
            />
          ))}
        </div>
      )}
    </header>
  );
}
