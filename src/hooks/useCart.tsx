import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem, Product, ProductSize } from '@/types/store';

const STORAGE_KEY = 'mg_foundation_demo_bag_v1';

interface CartContextValue {
  items: CartItem[];
  isBagOpen: boolean;
  totalItems: number;
  subtotalInr: number;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  addToBag: (product: Product, size: ProductSize, quantity?: number) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  clearBag: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function readInitialBag(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readInitialBag);
  const [isBagOpen, setIsBagOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in restricted browser modes
    }
  }, [items]);

  const openBag = useCallback(() => setIsBagOpen(true), []);
  const closeBag = useCallback(() => setIsBagOpen(false), []);
  const toggleBag = useCallback(() => setIsBagOpen((prev) => !prev), []);

  const addToBag = useCallback((product: Product, size: ProductSize, quantity = 1) => {
    const cartItemId = `${product.id}__${size}`;

    setItems((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      const nextItem: CartItem = {
        id: cartItemId,
        productId: product.id,
        slug: product.slug,
        name: product.name,
        colorName: product.colorName,
        size,
        priceInr: product.priceInr,
        quantity,
        image: product.images[0],
      };
      return [...prev, nextItem];
    });

    setIsBagOpen(true);
  }, []);

  const updateQuantity = useCallback((cartItemId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalInr = useMemo(
    () => items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isBagOpen,
      totalItems,
      subtotalInr,
      openBag,
      closeBag,
      toggleBag,
      addToBag,
      updateQuantity,
      removeItem,
      clearBag,
    }),
    [
      items,
      isBagOpen,
      totalItems,
      subtotalInr,
      openBag,
      closeBag,
      toggleBag,
      addToBag,
      updateQuantity,
      removeItem,
      clearBag,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
