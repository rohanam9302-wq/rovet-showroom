import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { getProductById, PRODUCTS } from '../data/products';
import { formatINR } from '../utils/format';
import { useCart } from '../context/CartContext';
import { SneakerStageCanvas, type CameraPreset } from '../components/three/SneakerStageCanvas';
import { HoloStudioChamber, type StudioAngle } from '../components/showroom/HoloStudioChamber';
import { ParticleFieldBg } from '../components/common/ParticleFieldBg';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, openBag } = useCart();

  const productIndex = PRODUCTS.findIndex((p) => p.id === id || p.slug === id);
  const product = productIndex >= 0 ? PRODUCTS[productIndex] : getProductById(id || '') || PRODUCTS[0];
  const prevProduct =
    PRODUCTS[(productIndex >= 0 ? productIndex - 1 + PRODUCTS.length : PRODUCTS.length - 1) % PRODUCTS.length];
  const nextProduct =
    PRODUCTS[(productIndex >= 0 ? productIndex + 1 : 1) % PRODUCTS.length];

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(product.sizesUk.includes(9) ? 9 : product.sizesUk[0]);
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState<'glb' | 'studio'>(
    product.modelType === 'glb-hero' ? 'glb' : 'studio'
  );
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('hero');
  const [studioAngle, setStudioAngle] = useState<StudioAngle>('hero');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedColorIdx(0);
    setSelectedSize(product.sizesUk.includes(9) ? 9 : product.sizesUk[0]);
    setQuantity(1);
    setViewMode(product.modelType === 'glb-hero' ? 'glb' : 'studio');
    setCameraPreset('hero');
    setStudioAngle('hero');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleAddToBag = () => {
    addItem(product, selectedSize, activeColor.name, activeColor.hex, quantity);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  const handleBuyNow = () => {
    addItem(product, selectedSize, activeColor.name, activeColor.hex, quantity);
    openBag();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#090909] pt-24 pb-20 text-[#F4F1ED]">
      <ParticleFieldBg density={38} />
      <div className="pointer-events-none absolute inset-0 vignette-radial" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Breadcrumb + Product Traversal */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <Link
            to="/showroom"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#999999] transition hover:text-[#F4F1ED]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#1E78FF]" />
            BACK TO SHOWROOM
          </Link>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate(`/product/${prevProduct.id}`)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F4F1ED]/15 bg-[#111111]/70 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#999999] transition hover:border-[#1E78FF] hover:text-[#F4F1ED]"
            >
              <ArrowLeft className="h-3 w-3" />
              <span className="hidden sm:inline">{prevProduct.brand.toUpperCase()}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate(`/product/${nextProduct.id}`)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F4F1ED]/15 bg-[#111111]/70 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#999999] transition hover:border-[#1E78FF] hover:text-[#F4F1ED]"
            >
              <span className="hidden sm:inline">{nextProduct.brand.toUpperCase()}</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* MAIN SPLIT PRESENTATION: 3D STAGE LEFT / HOLOGRAPHIC INFO PANEL RIGHT */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* LEFT: LARGE 3D SNEAKER CHAMBER */}
          <motion.div
            key={product.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative flex flex-col lg:col-span-7"
          >
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-[#1E78FF]/22 bg-[#070707]/85 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:h-[560px] lg:h-[640px]">
              {/* Corner holographic ticks */}
              <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-[#1E78FF]/70" />
              <span className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-[#1E78FF]/70" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-[#1E78FF]/70" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-[#1E78FF]/70" />

              {/* Top-left mode switcher */}
              <div className="absolute left-5 top-5 z-20 flex items-center gap-1 rounded-full border border-[#F4F1ED]/15 bg-[#090909]/85 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] transition ${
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
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] transition ${
                    viewMode === 'glb'
                      ? 'bg-[#1E78FF] text-[#F4F1ED]'
                      : 'text-[#999999] hover:text-[#F4F1ED]'
                  }`}
                >
                  <Box className="h-3 w-3" />
                  3D GLB 360°
                </button>
              </div>

              {/* Top-right SKU */}
              <div className="absolute right-5 top-6 z-20 hidden font-mono text-[10px] tracking-[0.2em] text-[#999999] sm:block">
                {product.sku} · {product.releaseYear}
              </div>

              {/* Active Stage */}
              {viewMode === 'glb' ? (
                <SneakerStageCanvas
                  upperTint={activeColor.glbTint}
                  soleTint={activeColor.glbSoleTint}
                  accentColor={activeColor.accentHex || '#1E78FF'}
                  cameraPreset={cameraPreset}
                  autoRotate={true}
                  interactive={true}
                  showPlatform={true}
                  showParticles={true}
                  fallbackImage={product.image}
                />
              ) : (
                <HoloStudioChamber
                  image={product.image}
                  alt={`${product.brand} ${product.name}`}
                  accentHex={activeColor.accentHex || '#1E78FF'}
                  angle={studioAngle}
                  onAngleChange={setStudioAngle}
                />
              )}

              {/* Bottom Angle Presets */}
              <div className="absolute bottom-5 left-5 z-20 flex flex-wrap items-center gap-1.5 rounded-full border border-[#F4F1ED]/14 bg-[#090909]/85 p-1 backdrop-blur-md">
                {viewMode === 'glb'
                  ? (['hero', 'side', 'rear', 'top', 'sole'] as CameraPreset[]).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setCameraPreset(p)}
                        className={`rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] transition ${
                          cameraPreset === p
                            ? 'bg-[#1E78FF] text-[#F4F1ED]'
                            : 'text-[#999999] hover:text-[#F4F1ED]'
                        }`}
                      >
                        {p}
                      </button>
                    ))
                  : (['hero', 'side', 'flip', 'macro', 'elevated'] as StudioAngle[]).map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setStudioAngle(a)}
                        className={`rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] transition ${
                          studioAngle === a
                            ? 'bg-[#1E78FF] text-[#F4F1ED]'
                            : 'text-[#999999] hover:text-[#F4F1ED]'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
              </div>
            </div>

            {/* Technical Spec Strip */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border border-[#F4F1ED]/10 bg-[#111111]/55 px-4 py-3"
                >
                  <p className="font-mono text-[9px] tracking-[0.2em] text-[#999999]">
                    {spec.label}
                  </p>
                  <p className="mt-1 font-display text-xs font-medium text-[#F4F1ED]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: FUTURISTIC PRODUCT INFORMATION PANEL */}
          <motion.div
            key={`info-${product.id}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="holo-panel rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <Link
                to={`/showroom?brand=${encodeURIComponent(product.brand)}`}
                className="font-mono text-xs tracking-[0.26em] text-[#1E78FF] hover:underline"
              >
                {product.brand.toUpperCase()}
              </Link>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] ${
                  product.stockStatus === 'LOW STOCK'
                    ? 'border-[#1E78FF]/70 bg-[#1E78FF]/15 text-[#1E78FF]'
                    : 'border-[#F4F1ED]/20 bg-[#F4F1ED]/5 text-[#F4F1ED]'
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E78FF]" />
                {product.stockStatus} ({product.stockCount})
              </span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold text-[#F4F1ED] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1 text-xs tracking-[0.16em] text-[#999999]">
              {product.edition} · {product.category}
            </p>

            {/* Price in INR */}
            <div className="mt-5 flex items-baseline gap-3.5 border-b border-[#F4F1ED]/10 pb-5">
              <span className="font-display text-3xl font-bold text-[#F4F1ED]">
                {formatINR(product.priceInr)}
              </span>
              {product.originalPriceInr && (
                <span className="font-mono text-sm text-[#999999] line-through">
                  {formatINR(product.originalPriceInr)}
                </span>
              )}
              <span className="ml-auto font-mono text-[10px] tracking-[0.16em] text-[#999999]">
                INCL. TAXES
              </span>
            </div>

            {/* Description */}
            <p className="mt-5 text-sm leading-relaxed text-[#999999]">
              {product.description}
            </p>

            {/* Available Colours */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em]">
                <span className="text-[#999999]">COLOURWAY</span>
                <span className="text-[#F4F1ED]">{activeColor.name.toUpperCase()}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((color, idx) => {
                  const selected = idx === selectedColorIdx;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 font-mono text-[10px] transition ${
                        selected
                          ? 'border-[#1E78FF] bg-[#1E78FF]/15 text-[#F4F1ED]'
                          : 'border-[#F4F1ED]/15 bg-[#090909]/70 text-[#999999] hover:border-[#F4F1ED]/40 hover:text-[#F4F1ED]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#F4F1ED]/35"
                        style={{
                          background: `linear-gradient(135deg, ${color.hex} 50%, ${color.accentHex} 50%)`,
                        }}
                      />
                      {color.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Available UK Shoe Sizes */}
            <div className="mt-6">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em]">
                <span className="text-[#999999]">SELECT SIZE (UK)</span>
                <span className="text-[#1E78FF]">UK {selectedSize}</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
                {product.sizesUk.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 rounded-lg border font-mono text-xs font-medium transition ${
                        active
                          ? 'border-[#1E78FF] bg-[#1E78FF] text-[#F4F1ED] shadow-[0_0_20px_rgba(30, 120, 255,0.35)]'
                          : 'border-[#F4F1ED]/15 bg-[#090909]/75 text-[#999999] hover:border-[#1E78FF]/60 hover:text-[#F4F1ED]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="mt-7 space-y-3">
              <div className="flex items-center gap-3">
                {/* Quantity Selector */}
                <div className="flex h-12 items-center rounded-full border border-[#F4F1ED]/15 bg-[#090909] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#999999] transition hover:text-[#F4F1ED]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono text-sm font-medium text-[#F4F1ED]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(product.stockCount, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-10 w-10 items-center justify-center rounded-full text-[#999999] transition hover:text-[#F4F1ED]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  type="button"
                  onClick={handleAddToBag}
                  className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-[#1E78FF] bg-[#1E78FF]/15 font-mono text-xs font-semibold tracking-[0.2em] text-[#F4F1ED] transition hover:bg-[#1E78FF]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      ADDED TO BAG
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      ADD TO BAG
                    </>
                  )}
                </button>
              </div>

              {/* Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1E78FF] font-mono text-xs font-semibold tracking-[0.22em] text-[#F4F1ED] shadow-[0_0_32px_rgba(30, 120, 255,0.36)] transition hover:bg-[#0B3FA8]"
              >
                <Zap className="h-4 w-4" />
                BUY NOW · {formatINR(product.priceInr * quantity)}
              </button>
            </div>

            {/* Materials */}
            <div className="mt-7 border-t border-[#F4F1ED]/10 pt-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#999999]">
                <span>MATERIAL ARCHITECTURE</span>
                <span>{product.weight}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.materials.map((mat) => (
                  <span
                    key={mat}
                    className="rounded-full border border-[#F4F1ED]/12 bg-[#090909]/80 px-3 py-1 font-mono text-[10px] text-[#F4F1ED]/85"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
