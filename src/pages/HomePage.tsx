import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Move3d, Sparkles } from 'lucide-react';
import { SneakerStageCanvas, type CameraPreset } from '../components/three/SneakerStageCanvas';
import { BRANDS, HERO_PRODUCT, PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import { HologramShoeImage } from '../components/common/HologramShoeImage';

const CAMERA_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: 'hero', label: '3/4 HERO' },
  { id: 'side', label: 'PROFILE' },
  { id: 'rear', label: 'HEEL' },
  { id: 'top', label: 'TOP' },
];

export const HomePage: React.FC = () => {
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const featuredProducts = PRODUCTS.slice(0, 5);
  const currentSpotlight = featuredProducts[spotlightIndex];

  const handleNext = () =>
    setSpotlightIndex((i) => (i + 1) % featuredProducts.length);
  const handlePrev = () =>
    setSpotlightIndex((i) => (i - 1 + featuredProducts.length) % featuredProducts.length);

  return (
    <div className="relative bg-[#090909] text-[#F4F1ED]">
      {/* FULL-SCREEN 3D HOLOGRAPHIC HERO */}
      <section className="relative h-screen min-h-[680px] w-full overflow-hidden">
        {/* Ambient radial cobalt studio glow */}
        <div className="pointer-events-none absolute inset-0 vignette-radial" />
        <div className="pointer-events-none absolute inset-0 noise-overlay opacity-40" />

        {/* Central full-bleed interactive 3D GLB Sneaker Canvas */}
        <div className="absolute inset-0 z-10">
          <SneakerStageCanvas
            upperTint={HERO_PRODUCT.colors[0].glbTint}
            soleTint={HERO_PRODUCT.colors[0].glbSoleTint}
            accentColor="#1E78FF"
            cameraPreset={cameraPreset}
            autoRotate={true}
            interactive={true}
            showPlatform={true}
            showParticles={true}
            fallbackImage={HERO_PRODUCT.image}
          />
        </div>

        {/* Minimal Left/Bottom Hero Typography Overlay */}
        <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pb-10 pt-28 sm:px-8 lg:px-12 lg:pb-14">
          {/* Top-left subtle vault indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-between"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#1E78FF]/35 bg-[#090909]/65 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1E78FF] animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#F4F1ED]">
                VAULT 01 · HOLOGRAPHIC EDITION
              </span>
            </div>

            <div className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#999999] sm:flex">
              <Move3d className="h-3.5 w-3.5 text-[#1E78FF]" />
              <span>DRAG TO ROTATE · SCROLL TO ZOOM</span>
            </div>
          </motion.div>

          {/* Bottom overlay: Headline + Buttons + Camera Presets */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl"
            >
              <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#F4F1ED] sm:text-6xl lg:text-[72px]">
                STEP INTO THE{' '}
                <span className="text-[#1E78FF] text-glow-blue">FUTURE.</span>
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#999999] sm:text-base">
                Discover the next generation of sneaker culture.
              </p>

              <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/showroom"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#1E78FF] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.2em] text-[#F4F1ED] shadow-[0_0_32px_rgba(30, 120, 255,0.38)] transition hover:bg-[#0B3FA8]"
                >
                  EXPLORE COLLECTION
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4F1ED]/22 bg-[#090909]/70 px-7 py-3.5 font-mono text-xs tracking-[0.2em] text-[#F4F1ED] backdrop-blur-md transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
                >
                  DISCOVER ROVET
                </Link>
              </div>
            </motion.div>

            {/* Camera Angle Controls */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="pointer-events-auto flex flex-col items-start gap-2.5 lg:items-end"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                CAMERA PERSPECTIVE
              </span>
              <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#F4F1ED]/12 bg-[#090909]/75 p-1 backdrop-blur-md">
                {CAMERA_PRESETS.map((preset) => {
                  const active = cameraPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCameraPreset(preset.id)}
                      className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] transition ${
                        active
                          ? 'bg-[#1E78FF] text-[#F4F1ED]'
                          : 'text-[#999999] hover:text-[#F4F1ED]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BRAND ARCHIVE STRIP (All 10 Required Brands) */}
      <section className="relative border-y border-[#F4F1ED]/10 bg-[#050505]/90 py-5 overflow-hidden">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 sm:px-8 lg:justify-between lg:px-12">
          {BRANDS.map((brand) => (
            <Link
              key={brand.name}
              to={`/showroom?brand=${encodeURIComponent(brand.name)}`}
              className="font-display text-xs font-medium tracking-[0.22em] text-[#999999] uppercase transition hover:text-[#1E78FF]"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </section>

      {/* NON-GRID HOLOGRAPHIC SPOTLIGHT EXHIBITION */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1E78FF]/12 blur-[140px]" />

        <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[0.26em] text-[#1E78FF]">
                CURATED EXHIBITION
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F1ED] sm:text-5xl">
                Floating Vault Icons
              </h2>
            </div>

            <Link
              to="/showroom"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#F4F1ED] transition hover:text-[#1E78FF]"
            >
              ENTER FULL SHOWROOM
              <ArrowRight className="h-4 w-4 text-[#1E78FF]" />
            </Link>
          </div>

          {/* Spatial floating spotlight stage — NOT rectangular cards */}
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Floating Sneaker Pedestal */}
            <div className="relative flex min-h-[340px] items-center justify-center sm:min-h-[440px] lg:col-span-7">
              {/* Concentric holographic scanner rings */}
              <div
                className="pointer-events-none absolute bottom-6 left-1/2 h-32 w-[82%] max-w-[520px] -translate-x-1/2"
                style={{ transform: 'translateX(-50%) rotateX(72deg)' }}
              >
                <div className="absolute inset-0 rounded-full border border-[#1E78FF]/50 animate-pulse-ring" />
                <div className="absolute inset-[14%] rounded-full border border-dashed border-[#F4F1ED]/20 animate-spin-slow" />
              </div>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous sneaker"
                className="absolute left-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1ED]/15 bg-[#090909]/80 text-[#F4F1ED] backdrop-blur-md transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <Link
                to={`/product/${currentSpotlight.id}`}
                className="group relative z-10 flex h-[320px] w-full max-w-[600px] items-center justify-center sm:h-[400px]"
              >
                <motion.div
                  key={currentSpotlight.id}
                  initial={{ opacity: 0, scale: 0.9, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full w-full items-center justify-center animate-float-slow"
                >
                  <HologramShoeImage
                    src={currentSpotlight.image}
                    alt={`${currentSpotlight.brand} ${currentSpotlight.name}`}
                    className="max-h-[90%] max-w-[88%] drop-shadow-[0_32px_50px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              </Link>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next sneaker"
                className="absolute right-0 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F4F1ED]/15 bg-[#090909]/80 text-[#F4F1ED] backdrop-blur-md transition hover:border-[#1E78FF] hover:text-[#1E78FF]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Right: Minimalist Typographic Spec Readout */}
            <div className="lg:col-span-5">
              <motion.div
                key={currentSpotlight.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em]">
                  <span className="text-[#1E78FF]">{currentSpotlight.brand.toUpperCase()}</span>
                  <span className="h-1 w-1 rounded-full bg-[#999999]" />
                  <span className="text-[#999999]">{currentSpotlight.category.toUpperCase()}</span>
                </div>

                <h3 className="font-display text-3xl font-semibold text-[#F4F1ED] sm:text-4xl">
                  {currentSpotlight.name}
                </h3>

                <p className="text-sm leading-relaxed text-[#999999]">
                  {currentSpotlight.description}
                </p>

                <div className="flex items-baseline gap-4 border-y border-[#F4F1ED]/10 py-4">
                  <span className="font-display text-2xl font-semibold text-[#F4F1ED]">
                    {formatINR(currentSpotlight.priceInr)}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#1E78FF]">
                    {currentSpotlight.stockStatus}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={`/product/${currentSpotlight.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1E78FF] bg-[#1E78FF]/15 px-6 py-3 font-mono text-xs tracking-[0.2em] text-[#F4F1ED] transition hover:bg-[#1E78FF]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    INSPECT MODEL
                  </Link>
                  <div className="flex items-center gap-2">
                    {featuredProducts.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSpotlightIndex(idx)}
                        aria-label={`View ${p.brand} ${p.name}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === spotlightIndex
                            ? 'w-8 bg-[#1E78FF]'
                            : 'w-2 bg-[#F4F1ED]/25 hover:bg-[#F4F1ED]/55'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
