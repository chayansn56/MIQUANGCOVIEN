import React, { useState, useEffect, useCallback } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Dishes from './components/Dishes';
import Heritage from './components/Heritage';
import Craft from './components/Craft';
import Leadership from './components/Leadership';
import Locations from './components/Locations';
import Corporate from './components/Corporate';
import Footer from './components/Footer';
import ZaloWidget from './components/ZaloWidget';
import ChristmasOverlay from './components/ChristmasOverlay';

const VALID_TABS = new Set([
  'home',
  'heritage',
  'craft',
  'dishes',
  'leadership',
  'locations',
  'corporate',
]);

const TAB_TITLES = {
  home: 'MÌ QUẢNG CÔ VIÊN | Authentic Turmeric Gold Central Vietnamese Cuisine',
  heritage: 'Our Heritage | MÌ QUẢNG CÔ VIÊN',
  craft: 'The Craft | MÌ QUẢNG CÔ VIÊN',
  dishes: 'Culinary Portfolio & Menu | MÌ QUẢNG CÔ VIÊN',
  leadership: 'Leadership | MÌ QUẢNG CÔ VIÊN',
  locations: 'Three Establishments | MÌ QUẢNG CÔ VIÊN',
  corporate: 'Corporate & Governance | MÌ QUẢNG CÔ VIÊN',
};

function getTabFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return VALID_TABS.has(raw) ? raw : 'home';
}

export default function App() {
  const [currentTab, setCurrentTab] = useState(getTabFromHash);
  const [festiveEnabled, setFestiveEnabled] = useState(true);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentTab(getTabFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = TAB_TITLES[currentTab] || TAB_TITLES.home;
  }, [currentTab]);

  const navigateTo = useCallback((tab) => {
    const target = VALID_TABS.has(tab) ? tab : 'home';
    const nextHash = target === 'home' ? '#/' : `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setCurrentTab(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-brand-paper font-sans text-stone-900 flex flex-col selection:bg-turmeric-400 selection:text-brand-black">
        {/* Festive Christmas Banner & Snowfall */}
        <ChristmasOverlay festiveEnabled={festiveEnabled} />

        {/* Sticky Header with Navigation */}
        <Header
          currentTab={currentTab}
          setCurrentTab={navigateTo}
          festiveEnabled={festiveEnabled}
          onToggleFestive={() => setFestiveEnabled((prev) => !prev)}
        />

        {/* Main Content Area based on currentTab */}
        <main className="flex-grow">
          {currentTab === 'home' && (
            <>
              <Hero
                onExploreHeritage={() => navigateTo('heritage')}
                onExploreLocations={() => navigateTo('locations')}
              />
              {/* Curated Dishes Portfolio on Home */}
              <Dishes onExploreLocations={() => navigateTo('locations')} />
              {/* Establishments Teaser on Home */}
              <Locations />
            </>
          )}

          {currentTab === 'heritage' && <Heritage />}
          {currentTab === 'craft' && <Craft />}
          {currentTab === 'dishes' && <Dishes onExploreLocations={() => navigateTo('locations')} />}
          {currentTab === 'leadership' && <Leadership />}
          {currentTab === 'locations' && <Locations />}
          {currentTab === 'corporate' && <Corporate />}
        </main>

        {/* Persistent Footer */}
        <Footer currentTab={currentTab} setCurrentTab={navigateTo} />

        {/* Quick Zalo Connect Floating Button */}
        <ZaloWidget />
      </div>
    </LanguageProvider>
  );
}
