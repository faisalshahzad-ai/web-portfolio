import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, NavItem } from '../data/avenorData';
import { BrandMark } from './BrandMark';
import { MegaMenu } from './MegaMenu';

interface HeaderProps {
  hasDarkHero: boolean;
}

export function Header({ hasDarkHero }: HeaderProps) {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [megaItem, setMegaItem] = useState<NavItem | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaItem(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaItem(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaItem(null);
    }, 160);
  };

  const handleMouseEnter = (item: NavItem) => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (item.subLinks && item.subLinks.length > 0) {
      setMegaItem(item);
    } else {
      setMegaItem(null);
    }
  };

  const cancelClose = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const overDarkHero = !isScrolled && hasDarkHero && !megaItem && !mobileOpen;

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={cancelClose}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: overDarkHero
          ? 'rgba(23, 21, 19, 0.22)'
          : 'var(--av-header-solid)',
        color: overDarkHero ? '#F4F0E8' : 'var(--av-header-fg)',
        borderBottom: overDarkHero
          ? '1px solid rgba(255, 255, 255, 0.12)'
          : '1px solid var(--av-header-border)',
        backdropFilter: overDarkHero ? 'blur(8px)' : 'blur(14px)',
      }}
    >
      <div className="mx-auto max-w-[1320px] h-16 px-4 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="AVENOR Home"
          className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
        >
          <BrandMark />
        </Link>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.path);
            const hasSub = Boolean(item.subLinks && item.subLinks.length > 0);
            const isMegaOpen = megaItem?.path === item.path;

            return (
              <div
                key={item.path}
                onMouseEnter={() => handleMouseEnter(item)}
                className="relative flex items-center gap-1"
              >
                <Link
                  to={item.path}
                  data-active={isActive}
                  aria-current={isActive ? 'page' : undefined}
                  className="text-sm font-medium tracking-wide whitespace-nowrap shrink-0 av-underline-link py-1 transition-opacity duration-200 hover:opacity-100"
                  style={{ opacity: isActive ? 1 : 0.84 }}
                >
                  {item.label}
                </Link>
                {hasSub && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} preview menu`}
                    aria-expanded={isMegaOpen}
                    onClick={() =>
                      setMegaItem((prev) =>
                        prev?.path === item.path ? null : item
                      )
                    }
                    className="p-1 opacity-65 hover:opacity-100 transition-transform duration-200"
                    style={{
                      transform: isMegaOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    }}
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-md transition-all duration-200 whitespace-nowrap shrink-0"
            style={{
              backgroundColor: overDarkHero ? '#F4F0E8' : 'var(--av-accent)',
              color: overDarkHero ? '#171513' : 'var(--av-accent-fg)',
            }}
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-current/20 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <MegaMenu activeItem={megaItem} onClose={() => setMegaItem(null)} />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t"
            style={{
              backgroundColor: 'var(--av-header-solid)',
              color: 'var(--av-header-fg)',
              borderColor: 'var(--av-header-border)',
            }}
          >
            <nav aria-label="Mobile navigation" className="px-6 py-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 px-2 border-b border-current/10 text-lg font-display font-medium"
                  >
                    <span className="flex items-center gap-3">
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-xs font-sans tracking-wider uppercase opacity-65">
                          Current
                        </span>
                      )}
                    </span>
                    <ArrowUpRight className="w-4 h-4 opacity-60" />
                  </Link>
                );
              })}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold tracking-wider uppercase rounded-md"
                style={{
                  backgroundColor: 'var(--av-accent)',
                  color: 'var(--av-accent-fg)',
                }}
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
