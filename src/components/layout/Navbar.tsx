import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';

const NAV_LINKS = [
  { label: 'SHOWROOM', to: '/showroom' },
  { label: 'BRANDS', to: '/brands' },
  { label: 'ABOUT', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { totalCount, openBag } = useCart();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#1E78FF]/20 bg-[#090909]/85 backdrop-blur-xl'
            : 'bg-gradient-to-b from-[#090909]/85 via-[#090909]/40 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-sm border border-[#1E78FF]/60 bg-[#1E78FF]/10">
              <span className="h-2 w-2 rotate-45 bg-[#1E78FF] transition-transform duration-300 group-hover:scale-125" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-lg font-bold tracking-[0.28em] text-[#F4F1ED]">
                ROVET
              </span>
              <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-[#999999]">
                FUTURE OF FOOTWEAR
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-10 md:flex">
            {NAV_LINKS.map((link) => {
              const active = location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative font-mono text-xs tracking-[0.22em] transition-colors ${
                    active ? 'text-[#F4F1ED]' : 'text-[#999999] hover:text-[#F4F1ED]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-[#1E78FF] shadow-[0_0_12px_rgba(30, 120, 255,0.8)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openBag}
              className="group relative flex items-center gap-2.5 rounded-full border border-[#F4F1ED]/15 bg-[#111111]/80 px-4 py-2 font-mono text-[11px] tracking-[0.18em] text-[#F4F1ED] transition-all hover:border-[#1E78FF]/70 hover:bg-[#1E78FF]/10"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#1E78FF] transition-transform group-hover:scale-110" />
              <span className="hidden sm:inline">BAG</span>
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[10px] font-semibold transition-colors ${
                  totalCount > 0
                    ? 'bg-[#1E78FF] text-[#F4F1ED]'
                    : 'bg-[#F4F1ED]/10 text-[#999999]'
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F1ED]/15 bg-[#111111]/80 text-[#F4F1ED] md:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-20 z-40 border-b border-[#1E78FF]/30 bg-[#090909]/95 px-6 py-8 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-6">
              <Link
                to="/"
                className="font-display text-2xl font-medium tracking-[0.14em] text-[#F4F1ED]"
              >
                HOME
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-display text-2xl font-medium tracking-[0.14em] ${
                    location.pathname.startsWith(link.to)
                      ? 'text-[#1E78FF]'
                      : 'text-[#F4F1ED]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <p className="mt-8 border-t border-[#F4F1ED]/10 pt-5 font-mono text-[10px] tracking-[0.2em] text-[#999999]">
              THE FUTURE OF FOOTWEAR · 3D HOLOGRAPHIC SHOWROOM
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
