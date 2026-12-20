import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/format';
import { UK_SIZES } from '../../data/products';
import { HologramShoeImage } from '../common/HologramShoeImage';

export const BagDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    subtotalInr,
    totalCount,
    closeBag,
    removeItem,
    updateQuantity,
    updateSize,
    clearBag,
  } = useCart();

  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      clearBag();
      setCheckedOut(false);
      closeBag();
    }, 2600);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBag}
            className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm"
          />

          {/* Futuristic Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 310 }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-[460px] flex-col border-l border-[#1E78FF]/30 bg-[#090909]/96 shadow-[-20px_0_80px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#F4F1ED]/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#1E78FF]" />
                <span className="font-display text-sm font-semibold tracking-[0.22em] text-[#F4F1ED]">
                  YOUR BAG
                </span>
                <span className="rounded-full border border-[#1E78FF]/40 bg-[#1E78FF]/15 px-2 py-0.5 font-mono text-[10px] text-[#1E78FF]">
                  {totalCount}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4F1ED]/10 text-[#999999] transition hover:border-[#1E78FF]/50 hover:text-[#F4F1ED]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            {checkedOut ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#1E78FF]/60 bg-[#1E78FF]/15">
                  <CheckCircle2 className="h-8 w-8 text-[#1E78FF]" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-wide text-[#F4F1ED]">
                  ORDER RESERVED
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#999999]">
                  Demo reservation confirmed. Your ROVET vault allocation has been logged locally.
                </p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#F4F1ED]/10 bg-[#111111]">
                  <ShoppingBag className="h-7 w-7 text-[#999999]" />
                </div>
                <p className="font-display text-lg tracking-[0.12em] text-[#F4F1ED]">
                  BAG IS EMPTY
                </p>
                <p className="mt-2 max-w-[260px] text-xs leading-relaxed text-[#999999]">
                  Enter the holographic showroom to inspect and reserve your next silhouette.
                </p>
                <Link
                  to="/showroom"
                  onClick={closeBag}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#1E78FF] bg-[#1E78FF]/15 px-6 py-3 font-mono text-[11px] tracking-[0.2em] text-[#F4F1ED] transition hover:bg-[#1E78FF]"
                >
                  EXPLORE SHOWROOM
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
                  {items.map((item) => (
                    <div
                      key={`${item.sku}-${item.sizeUk}-${item.colorName}`}
                      className="group relative flex gap-4 rounded-xl border border-[#F4F1ED]/10 bg-[#111111]/70 p-3.5 transition hover:border-[#1E78FF]/35"
                    >
                      <Link
                        to={`/product/${item.productId}`}
                        onClick={closeBag}
                        className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-[#090909] p-1.5"
                      >
                        <div className="absolute inset-0 rounded-lg bg-gradient-to-tr from-[#1E78FF]/15 via-transparent to-transparent" />
                        <HologramShoeImage
                          src={item.image}
                          alt={item.name}
                          className="relative z-10 h-full w-full"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#1E78FF]">
                              {item.brand.toUpperCase()}
                            </p>
                            <Link
                              to={`/product/${item.productId}`}
                              onClick={closeBag}
                              className="mt-0.5 block truncate font-display text-sm font-medium text-[#F4F1ED] hover:text-[#1E78FF]"
                            >
                              {item.name}
                            </Link>
                            <div className="mt-1 flex items-center gap-2 text-[11px] text-[#999999]">
                              <span
                                className="inline-block h-2.5 w-2.5 rounded-full border border-[#F4F1ED]/30"
                                style={{ backgroundColor: item.colorHex }}
                              />
                              <span className="truncate">{item.colorName}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.sku, item.sizeUk, item.colorName)}
                            aria-label="Remove item"
                            className="text-[#999999] transition hover:text-[#1E78FF]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {/* Inline UK size switch */}
                            <select
                              value={item.sizeUk}
                              onChange={(e) =>
                                updateSize(
                                  item.sku,
                                  item.sizeUk,
                                  item.colorName,
                                  Number(e.target.value)
                                )
                              }
                              aria-label="Select UK shoe size"
                              className="rounded-md border border-[#F4F1ED]/15 bg-[#090909] px-2 py-1 font-mono text-[10px] text-[#F4F1ED] focus:border-[#1E78FF] focus:outline-none"
                            >
                              {UK_SIZES.map((sz) => (
                                <option key={sz} value={sz}>
                                  UK {sz}
                                </option>
                              ))}
                            </select>

                            {/* Qty control */}
                            <div className="flex items-center rounded-md border border-[#F4F1ED]/15 bg-[#090909]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.sku,
                                    item.sizeUk,
                                    item.colorName,
                                    item.quantity - 1
                                  )
                                }
                                aria-label="Decrease quantity"
                                className="flex h-6 w-6 items-center justify-center text-[#999999] hover:text-[#F4F1ED]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center font-mono text-[11px] text-[#F4F1ED]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuantity(
                                    item.sku,
                                    item.sizeUk,
                                    item.colorName,
                                    item.quantity + 1
                                  )
                                }
                                aria-label="Increase quantity"
                                className="flex h-6 w-6 items-center justify-center text-[#999999] hover:text-[#F4F1ED]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                          </div>

                          <span className="font-mono text-xs font-medium text-[#F4F1ED]">
                            {formatINR(item.priceInr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer / Subtotal */}
                <div className="border-t border-[#1E78FF]/25 bg-[#050505]/90 px-6 py-5 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#999999]">
                      <span>Vault Shipping</span>
                      <span className="font-mono text-[#F4F1ED]">COMPLIMENTARY</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.18em] text-[#999999]">
                        SUBTOTAL
                      </span>
                      <span className="font-display text-xl font-semibold text-[#F4F1ED]">
                        {formatINR(subtotalInr)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1E78FF] py-3.5 font-mono text-xs font-semibold tracking-[0.22em] text-[#F4F1ED] shadow-[0_0_28px_rgba(30, 120, 255,0.35)] transition hover:bg-[#0B3FA8]"
                  >
                    PROCEED TO CHECKOUT
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center font-mono text-[9px] tracking-[0.16em] text-[#999999]">
                    DEMO INVENTORY · CART SAVED LOCALLY
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
