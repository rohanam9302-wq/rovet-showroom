import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, SneakerProduct } from '../types/product';

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalCount: number;
  subtotalInr: number;
  toast: string | null;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  addItem: (
    product: SneakerProduct,
    sizeUk: number,
    colorName: string,
    colorHex: string,
    quantity?: number
  ) => void;
  removeItem: (sku: string, sizeUk: number, colorName: string) => void;
  updateQuantity: (sku: string, sizeUk: number, colorName: string, quantity: number) => void;
  updateSize: (sku: string, oldSize: number, colorName: string, newSize: number) => void;
  clearBag: () => void;
  dismissToast: () => void;
}

const STORAGE_KEY = 'rovet_bag_v1';

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [isOpen, setIsOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const addItem = (
    product: SneakerProduct,
    sizeUk: number,
    colorName: string,
    colorHex: string,
    quantity = 1
  ) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.sku === product.sku &&
          item.sizeUk === sizeUk &&
          item.colorName === colorName
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: Math.min(10, next[existingIndex].quantity + quantity),
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          brand: product.brand,
          name: product.name,
          image: product.image,
          priceInr: product.priceInr,
          sizeUk,
          colorName,
          colorHex,
          quantity,
          sku: product.sku,
        },
      ];
    });
    setToast(`${product.brand} ${product.name} · UK ${sizeUk} added to bag`);
  };

  const removeItem = (sku: string, sizeUk: number, colorName: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.sku === sku && item.sizeUk === sizeUk && item.colorName === colorName)
      )
    );
  };

  const updateQuantity = (
    sku: string,
    sizeUk: number,
    colorName: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeItem(sku, sizeUk, colorName);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.sku === sku && item.sizeUk === sizeUk && item.colorName === colorName
          ? { ...item, quantity: Math.min(10, quantity) }
          : item
      )
    );
  };

  const updateSize = (
    sku: string,
    oldSize: number,
    colorName: string,
    newSize: number
  ) => {
    if (oldSize === newSize) return;
    setItems((prev) => {
      const current = prev.find(
        (i) => i.sku === sku && i.sizeUk === oldSize && i.colorName === colorName
      );
      if (!current) return prev;
      const targetExists = prev.find(
        (i) => i.sku === sku && i.sizeUk === newSize && i.colorName === colorName
      );
      if (targetExists) {
        return prev
          .filter((i) => !(i.sku === sku && i.sizeUk === oldSize && i.colorName === colorName))
          .map((i) =>
            i.sku === sku && i.sizeUk === newSize && i.colorName === colorName
              ? { ...i, quantity: Math.min(10, i.quantity + current.quantity) }
              : i
          );
      }
      return prev.map((i) =>
        i.sku === sku && i.sizeUk === oldSize && i.colorName === colorName
          ? { ...i, sizeUk: newSize }
          : i
      );
    });
  };

  const clearBag = () => setItems([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotalInr: items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
      toast,
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
      toggleBag: () => setIsOpen((v) => !v),
      addItem,
      removeItem,
      updateQuantity,
      updateSize,
      clearBag,
      dismissToast: () => setToast(null),
    }),
    [items, isOpen, toast]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
