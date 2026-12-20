import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { BRANDS, getProductsByBrand, PRODUCTS } from '../data/products';
import type { BrandName } from '../types/product';
import { formatINR } from '../utils/format';
import { getTransparentCutout } from '../utils/transparentCutout';
import { HologramShoeImage } from '../components/common/HologramShoeImage';
import { ParticleFieldBg } from '../components/common/ParticleFieldBg';

export const BrandsPage: React.FC = () => {
  const [hoveredBrand, setHoveredBrand] = useState<BrandName>('Nike');

  useEffect(() => {
    // Pre-warm transparent cutouts so hovering across brands swaps instantaneously
    PRODUCTS.forEach((p) => {
      void getTransparentCutout(p.image);
    });
  }, []);

  const activeProducts = getProductsByBrand(hoveredBrand);
  const previewProduct = activeProducts[0];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#090909] pt-28 pb-24 text-[#F4F1ED]">
      <ParticleFieldBg density={40} />
      <div className="pointer-events-none absolute inset-0 vignette-radial" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] tracking-[0.28em] text-[#1E78FF]">
            ARCHIVE INDEX · 10 HOUSES
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F4F1ED] sm:text-6xl">
            Curated Brands
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#999999]">
            Select any footwear house to launch its silhouettes inside the holographic showroom.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Oversized Luxury Typographic List */}
          <div className="divide-y divide-[#F4F1ED]/10 border-y border-[#F4F1ED]/10 lg:col-span-7">
            {BRANDS.map((brand) => {
              const isActive = hoveredBrand === brand.name;
              const items = getProductsByBrand(brand.name);
              return (
                <Link
                  key={brand.name}
                  to={`/showroom?brand=${encodeURIComponent(brand.name)}`}
                  onMouseEnter={() => setHoveredBrand(brand.name)}
                  onFocus={() => setHoveredBrand(brand.name)}
                  className="group flex items-center justify-between gap-4 py-5 transition sm:py-6"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`font-mono text-[10px] tracking-[0.2em] transition ${
                        isActive ? 'text-[#1E78FF]' : 'text-[#999999]'
                      }`}
                    >
                      {brand.code}
                    </span>
                    <div>
                      <h2
                        className={`font-display text-2xl font-semibold tracking-wide transition-all duration-300 sm:text-4xl ${
                          isActive
                            ? 'translate-x-2 text-[#F4F1ED] text-glow-blue'
                            : 'text-[#F4F1ED]/65 group-hover:translate-x-2 group-hover:text-[#F4F1ED]'
                        }`}
                      >
                        {brand.name}
                      </h2>
                      <p className="mt-1 hidden font-mono text-[10px] tracking-[0.16em] text-[#999999] sm:block">
                        {brand.origin.toUpperCase()} · {brand.tagline.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="hidden font-mono text-[10px] tracking-[0.16em] text-[#999999] md:inline">
                      {items.length} MODEL{items.length === 1 ? '' : 'S'}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        isActive
                          ? 'border-[#1E78FF] bg-[#1E78FF] text-[#F4F1ED]'
                          : 'border-[#F4F1ED]/15 text-[#999999] group-hover:border-[#1E78FF] group-hover:text-[#F4F1ED]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Right: Sticky Holographic Preview Chamber */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            {previewProduct && (
              <div className="holo-panel relative flex min-h-[490px] flex-col items-center justify-between overflow-hidden rounded-3xl p-8">
                <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.22em]">
                  <span className="text-[#1E78FF]">{hoveredBrand.toUpperCase()}</span>
                  <span className="text-[#999999]">{previewProduct.category.toUpperCase()}</span>
                </div>

                {/* Holographic Preview Stage */}
                <div className="relative flex h-[280px] w-full items-center justify-center">
                  <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#1E78FF]/20 blur-[80px]" />
                  <div
                    className="pointer-events-none absolute bottom-3 h-20 w-[78%] rounded-full border border-[#1E78FF]/55 animate-pulse-ring"
                    style={{ transform: 'rotateX(70deg)' }}
                  />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewProduct.id}
                      initial={{ opacity: 0, scale: 0.88, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94, y: -12 }}
                      transition={{ duration: 0.35 }}
                      className="flex h-full w-full items-center justify-center animate-float-slow"
                    >
                      <HologramShoeImage
                        src={previewProduct.image}
                        alt={previewProduct.name}
                        className="max-h-[92%] max-w-[92%] drop-shadow-[0_24px_38px_rgba(0,0,0,0.9)]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="w-full space-y-4 text-center">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F4F1ED]">
                      {previewProduct.name}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-[#1E78FF]">
                      {formatINR(previewProduct.priceInr)}
                    </p>
                  </div>
                  <Link
                    to={`/showroom?brand=${encodeURIComponent(hoveredBrand)}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E78FF] py-3 font-mono text-xs font-semibold tracking-[0.2em] text-[#F4F1ED] transition hover:bg-[#0B3FA8]"
                  >
                    OPEN {hoveredBrand.toUpperCase()} SHOWROOM
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
