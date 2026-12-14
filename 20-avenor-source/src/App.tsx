import { useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PageThemeKey } from './data/avenorData';
import { ShortlistProvider } from './context/ShortlistContext';
import { CollectionDrawer } from './components/CollectionDrawer';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import About from './pages/About';
import Collections from './pages/Collections';
import Contact from './pages/Contact';
import Explore from './pages/Explore';
import Home from './pages/Home';
import Services from './pages/Services';

const ROUTE_THEME_MAP: Record<string, { theme: PageThemeKey; darkHero: boolean }> = {
  '/': { theme: 'home', darkHero: true },
  '/explore': { theme: 'explore', darkHero: false },
  '/collections': { theme: 'collections', darkHero: true },
  '/services': { theme: 'services', darkHero: true },
  '/about': { theme: 'about', darkHero: false },
  '/contact': { theme: 'contact', darkHero: true },
};

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppLayout() {
  const location = useLocation();
  const routeInfo = ROUTE_THEME_MAP[location.pathname] ?? ROUTE_THEME_MAP['/'];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', routeInfo.theme);
  }, [routeInfo.theme]);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTopOnRoute />
      <CustomCursor />
      <Header hasDarkHero={routeInfo.darkHero} />

      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </div>

      <Footer />
      <CollectionDrawer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ShortlistProvider>
        <BrowserRouter>
          <AppLayout />
        </BrowserRouter>
      </ShortlistProvider>
    </MotionConfig>
  );
}
