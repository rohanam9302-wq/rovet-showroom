import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Rotate3d,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BRANDS,
  CATEGORIES,
  COLOR_FILTERS,
  PRODUCTS,
  UK_SIZES,
} from '../data/products';
import type { BrandName, ColorFilter, SneakerCategory } from '../types/product';
import { formatINR } from '../utils/format';
import { HoloStudioChamber, type StudioAngle } from '../components/showroom/HoloStudioChamber';
import { SneakerStageCanvas } from '../components/three/SneakerStageCanvas';
import { HologramShoeImage } from '../components/common/HologramShoeImage';
import { ParticleFieldBg } from '../components/common/ParticleFieldBg';

export const ShowroomPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialBrand = (searchParams.get('brand') as BrandName | null) || 'ALL';

  const [brandFilter, setBrandFilter] = useState<BrandName | 'ALL'>(
    BRANDS.some((b) => b.name === initialBrand) ? initialBrand : 'ALL'
  );
  const [categoryFilter, setCategoryFilter] = useState<SneakerCategory | 'ALL'>('ALL');
  const [colorFilter, setColorFilter] = useState<ColorFilter | 'ALL'>('ALL');
  const [sizeFilter, setSizeFilter] = useState<number | 'ALL'>('ALL');
  const [maxPrice, setMaxPrice] = useState<number>(20000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'studio' | 'glb'>('studio');
  const [studioAngle, setStudioAngle] = useState<StudioAngle>('hero');

  useEffect(() => {
    const paramBrand = searchParams.get('brand') as BrandName | null;
    if (paramBrand && BRANDS.some((b) => b.name === paramBrand)) {
      setBrandFilter(paramBrand);
      setActiveIndex(0);
    }
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (brandFilter !== 'ALL' && product.brand !== brandFilter) return false;
      if (categoryFilter !== 'ALL' && product.category !== categoryFilter) return false;
      if (
        colorFilter !== 'ALL' &&
        !product.colors.some((c) => c.filterGroup === colorFilter)
      ) {
        return false;
      }
      if (sizeFilter !== 'ALL' && !product.sizesUk.includes(sizeFilter)) return false;
      if (product.priceInr > maxPrice) return false;
      return true;
    });
  }, [brandFilter, categoryFilter, colorFilter, sizeFilter, maxPrice]);

  useEffect(() => {
    if (activeIndex >= filteredProducts.length) {
      setActiveIndex(0);
    }
  }, [filteredProducts.length, activeIndex]);

  const activeProduct = filteredProducts[activeIndex] ?? null;

  const activeFilterCount =
    (brandFilter !== 'ALL' ? 1 : 0) +
    (categoryFilter !== 'ALL' ? 1 : 0) +
    (colorFilter !== 'ALL' ? 1 : 0) +
    (sizeFilter !== 'ALL' ? 1 : 0) +
    (maxPrice < 20000 ? 1 : 0);

  const resetFilters = () => {
    setBrandFilter('ALL');
    setCategoryFilter('ALL');
    setColorFilter('ALL');
    setSizeFilter('ALL');
    setMaxPrice(20000);
    setSearchParams({});
    setActiveIndex(0);
  };

  const handleSelectBrand = (brand: BrandName | 'ALL') => {
    setBrandFilter(brand);
    setActiveIndex(0);
    if (brand === 'ALL') {
      searchParams.delete('brand');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ brand });
    }
  };

  const handlePrev = () => {
    if (filteredProducts.length < 2) return;
    setActiveIndex((i) => (i - 1 + filteredProducts.length) % filteredProducts.length);
  };

  const handleNext = () => {
    if (filteredProducts.length < 2) return;
    setActiveIndex((i) => (i + 1) % filteredProducts.length);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#090909] pt-20 pb-14 text-[#F4F1ED]">
      <ParticleFieldBg density={46} />
      <div className="pointer-events-none absolute inset-0 vignette-radial" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Exhibition Header & Filter Trigger */}
        <div className="flex flex-col gap-4 pt-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.28em] text-[#1E78FF]">
              3D EXHIBITION HALL · {filteredProducts.length} / {PRODUCTS.length} MODELS
            </p>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F4F1ED] sm:text-4xl lg:text-[42px]">
              Holographic Showroom
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Toggle: Distinct Studio Silhouette vs Live 3D GLB */}
            <div className="flex items-center rounded-full border border-[#F4F1ED]/15 bg-[#111111]/85 p-1 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setViewMode('studio')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] transition ${
                  viewMode === 'studio'
                    ? 'bg-[#1E78FF] text-[#F4F1ED]'
                    : 'text-[#999999] hover:text-[#F4F1ED]'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                SILHOUETTE
              </button>
              <button
                type="button"
                onClick={() => setViewMode('glb')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] transition ${
                  viewMode === 'glb'
                    ? 'bg-[#1E78FF] text-[#F4F1ED]'
                    : 'text-[#999999] hover:text-[#F4F1ED]'
                }`}
              >
                <Box className="h-3 w-3" />
                3D GLB
              </button>
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[10px] tracking-[0.2em] backdrop-blur-md transition ${
                filtersOpen || activeFilterCount > 0
                  ? 'border-[#1E78FF] bg-[#1E78FF]/15 text-[#F4F1ED]'
                  : 'border-[#F4F1ED]/15 bg-[#111111]/80 text-[#999999] hover:border-[#F4F1ED]/40 hover:text-[#F4F1ED]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              FILTERS
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#1E78FF] px-1 text-[9px] text-[#F4F1ED]">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sleek Horizontal Brand Selector Pills */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-2">
          <button
            type="button"
            onClick={() => handleSelectBrand('ALL')}
            className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] transition ${
              brandFilter === 'ALL'
                ? 'border-[#1E78FF] bg-[#1E78FF] text-[#F4F1ED]'
                : 'border-[#F4F1ED]/15 text-[#999999] hover:border-[#1E78FF]/60 hover:text-[#F4F1ED]'
            }`}
          >
            ALL BRANDS
          </button>
          {BRANDS.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => handleSelectBrand(brand.name)}
              className={`shrink-0 rounded-full border px-4 py-1.5 font-mono text-[10px] tracking-[0.18em] transition ${
                brandFilter === brand.name
                  ? 'border-[#1E78FF] bg-[#1E78FF] text-[#F4F1ED]'
                  : 'border-[#F4F1ED]/15 text-[#999999] hover:border-[#1E78FF]/60 hover:text-[#F4F1ED]'
              }`}
            >
              {brand.name.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Collapsible Futuristic Filter Panel */}
        <AnimatePresence>
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="holo-panel mt-4 grid gap-6 rounded-2xl p-6 sm:grid-cols-2 lg:grid-cols-4">
                {/* Category */}
                <div>
                  <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                    CATEGORY
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['ALL', ...CATEGORIES] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          setCategoryFilter(cat);
                          setActiveIndex(0);
                        }}
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] transition ${
                          categoryFilter === cat
                            ? 'border-[#1E78FF] bg-[#1E78FF]/20 text-[#F4F1ED]'
                            : 'border-[#F4F1ED]/12 text-[#999999] hover:text-[#F4F1ED]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Colour */}
                <div>
                  <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                    COLOUR
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setColorFilter('ALL');
                        setActiveIndex(0);
                      }}
                      className={`rounded-full border px-3 py-1 font-mono text-[10px] transition ${
                        colorFilter === 'ALL'
                          ? 'border-[#1E78FF] bg-[#1E78FF]/20 text-[#F4F1ED]'
                          : 'border-[#F4F1ED]/12 text-[#999999]'
                      }`}
                    >
                      All
                    </button>
                    {COLOR_FILTERS.map((col) => (
                      <button
                        key={col.name}
                        type="button"
                        onClick={() => {
                          setColorFilter(col.name);
                          setActiveIndex(0);
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] transition ${
                          colorFilter === col.name
                            ? 'border-[#1E78FF] bg-[#1E78FF]/20 text-[#F4F1ED]'
                            : 'border-[#F4F1ED]/12 text-[#999999] hover:text-[#F4F1ED]'
                        }`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full border border-[#F4F1ED]/30"
                          style={{ backgroundColor: col.hex }}
                        />
                        {col.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* UK Size */}
                <div>
                  <p className="mb-3 font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                    UK SHOE SIZE
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setSizeFilter('ALL');
                        setActiveIndex(0);
                      }}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[10px] transition ${
                        sizeFilter === 'ALL'
                          ? 'border-[#1E78FF] bg-[#1E78FF]/20 text-[#F4F1ED]'
                          : 'border-[#F4F1ED]/12 text-[#999999]'
                      }`}
                    >
                      ALL
                    </button>
                    {UK_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setSizeFilter(sz);
                          setActiveIndex(0);
                        }}
                        className={`h-7 w-9 rounded-md border font-mono text-[10px] transition ${
                          sizeFilter === sz
                            ? 'border-[#1E78FF] bg-[#1E78FF] text-[#F4F1ED]'
                            : 'border-[#F4F1ED]/12 text-[#999999] hover:border-[#F4F1ED]/40 hover:text-[#F4F1ED]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Max Price */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                      <span className="text-[#999999]">MAX PRICE</span>
                      <span className="text-[#1E78FF]">{formatINR(maxPrice)}</span>
                    </div>
                    <input
                      type="range"
                      min={4000}
                      max={20000}
                      step={500}
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(Number(e.target.value));
                        setActiveIndex(0);
                      }}
                      className="w-full accent-[#1E78FF]"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[9px] text-[#999999]">
                      <span>₹4,000</span>
                      <span>₹20,000</span>
                    </div>
                  </div>

                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 inline-flex items-center gap-1.5 self-start font-mono text-[10px] tracking-[0.2em] text-[#1E78FF] hover:underline"
                    >
                      <X className="h-3 w-3" />
                      RESET FILTERS
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CENTRAL HOLOGRAPHIC EXHIBITION STAGE */}
        {!activeProduct ? (
          <div className="holo-panel mt-14 flex min-h-[420px] flex-col items-center justify-center rounded-3xl p-10 text-center">
            <p className="font-display text-2xl text-[#F4F1ED]">
              NO SILHOUETTES MATCH THIS FILTER
            </p>
            <p className="mt-2 text-sm text-[#999999]">
              Expand your brand, size, or price parameters to reveal vault models.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-full bg-[#1E78FF] px-6 py-3 font-mono text-xs tracking-[0.2em] text-[#F4F1ED] hover:bg-[#0B3FA8]"
            >
              RESET SHOWROOM
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <div className="relative grid min-h-[430px] items-center gap-6 lg:min-h-[480px] lg:grid-cols-12">
              {/* Left Floating Product Readout */}
              <div className="order-2 flex flex-col justify-center space-y-5 lg:order-1 lg:col-span-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.24em]">
                      <span className="text-[#1E78FF]">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(filteredProducts.length).padStart(2, '0')}
                      </span>
                      <span className="h-[1px] w-8 bg-[#1E78FF]/50" />
                      <span className="text-[#999999]">{activeProduct.sku}</span>
                    </div>

                    <div>
                      <p className="font-mono text-xs tracking-[0.26em] text-[#999999]">
                        {activeProduct.brand.toUpperCase()}
                      </p>
                      <h2 className="mt-1 font-display text-4xl font-semibold leading-tight text-[#F4F1ED] sm:text-5xl">
                        {activeProduct.name}
                      </h2>
                      <p className="mt-1 text-xs tracking-[0.14em] text-[#1E78FF]">
                        {activeProduct.edition}
                      </p>
                    </div>

                    <p className="max-w-sm text-sm leading-relaxed text-[#999999]">
                      {activeProduct.description}
                    </p>

                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-3xl font-semibold text-[#F4F1ED]">
                        {formatINR(activeProduct.priceInr)}
                      </span>
                      {activeProduct.originalPriceInr && (
                        <span className="font-mono text-sm text-[#999999] line-through">
                          {formatINR(activeProduct.originalPriceInr)}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={`/product/${activeProduct.id}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#1E78FF] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#F4F1ED] shadow-[0_0_28px_rgba(30, 120, 255,0.34)] transition hover:bg-[#0B3FA8]"
                      >
                        SELECT & INSPECT
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#999999]">
                        {activeProduct.stockStatus}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Center/Right Interactive Floating Chamber */}
              <div className="order-1 relative h-[360px] sm:h-[430px] lg:order-2 lg:col-span-8 lg:h-[480px]">
                {/* Prev / Next Orbital Nav */}
                {filteredProducts.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous model"
                      className="absolute left-0 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1ED]/18 bg-[#090909]/80 text-[#F4F1ED] backdrop-blur-md transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next model"
                      className="absolute right-0 top-1/2 z-30 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1ED]/18 bg-[#090909]/80 text-[#F4F1ED] backdrop-blur-md transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                {viewMode === 'glb' ? (
                  <SneakerStageCanvas
                    upperTint={activeProduct.colors[0].glbTint}
                    soleTint={activeProduct.colors[0].glbSoleTint}
                    accentColor="#1E78FF"
                    cameraPreset="hero"
                    autoRotate={true}
                    interactive={true}
                    showPlatform={true}
                    showParticles={true}
                    fallbackImage={activeProduct.image}
                  />
                ) : (
                  <HoloStudioChamber
                    image={activeProduct.image}
                    alt={`${activeProduct.brand} ${activeProduct.name}`}
                    accentHex={activeProduct.colors[0].accentHex}
                    angle={studioAngle}
                    onAngleChange={setStudioAngle}
                  />
                )}

                {/* Bottom-left angle hint & switcher */}
                <div className="absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-2">
                  {viewMode === 'studio' ? (
                    <div className="flex items-center gap-1 rounded-full border border-[#F4F1ED]/14 bg-[#090909]/80 p-1 backdrop-blur-md">
                      {(['hero', 'side', 'flip', 'macro'] as StudioAngle[]).map((ang) => (
                        <button
                          key={ang}
                          type="button"
                          onClick={() => setStudioAngle(ang)}
                          className={`rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] transition ${
                            studioAngle === ang
                              ? 'bg-[#1E78FF] text-[#F4F1ED]'
                              : 'text-[#999999] hover:text-[#F4F1ED]'
                          }`}
                        >
                          {ang}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#F4F1ED]/14 bg-[#090909]/80 px-3.5 py-1.5 font-mono text-[9px] tracking-[0.18em] text-[#999999] backdrop-blur-md">
                      <Rotate3d className="h-3 w-3 text-[#1E78FF]" />
                      REAL-TIME PBR 3D · {activeProduct.colors[0].name.toUpperCase()}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* FLOATING ORBITAL MODEL RAIL (NO RECTANGULAR CARDS!) */}
            <div className="mt-12 border-t border-[#F4F1ED]/10 pt-8">
              <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                <span>SELECT FLOATING SPECIMEN</span>
                <span className="hidden sm:inline">CLICK TO STAGE · DOUBLE-CLICK TO INSPECT</span>
              </div>

              <div className="no-scrollbar flex items-end gap-5 overflow-x-auto pb-4 pt-2">
                {filteredProducts.map((product, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      onDoubleClick={() => navigate(`/product/${product.id}`)}
                      className="group relative flex w-[176px] shrink-0 flex-col items-center focus:outline-none sm:w-[196px]"
                    >
                      <div className="relative flex h-28 w-full items-center justify-center sm:h-32">
                        {/* Holographic ellipse base ring (no box!) */}
                        <div
                          className={`pointer-events-none absolute bottom-1 h-7 w-[82%] rounded-full border transition-all duration-300 ${
                            isActive
                              ? 'border-[#1E78FF] bg-[#1E78FF]/18 shadow-[0_0_24px_rgba(30, 120, 255,0.45)]'
                              : 'border-[#F4F1ED]/15 bg-transparent group-hover:border-[#1E78FF]/55'
                          }`}
                          style={{ transform: 'rotateX(68deg)' }}
                        />
                        <HologramShoeImage
                          src={product.image}
                          alt={`${product.brand} ${product.name}`}
                          className={`relative z-10 max-h-[86%] max-w-[90%] transition-all duration-300 ${
                            isActive
                              ? '-translate-y-2.5 scale-110 opacity-100 drop-shadow-[0_18px_22px_rgba(0,0,0,0.9)]'
                              : 'opacity-55 group-hover:-translate-y-1.5 group-hover:opacity-100'
                          }`}
                        />
                      </div>
                      <span
                        className={`mt-2 font-mono text-[9px] tracking-[0.22em] transition ${
                          isActive ? 'text-[#1E78FF]' : 'text-[#999999] group-hover:text-[#F4F1ED]'
                        }`}
                      >
                        {product.brand.toUpperCase()}
                      </span>
                      <span className="mt-0.5 max-w-full truncate font-display text-xs text-[#F4F1ED]">
                        {product.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
