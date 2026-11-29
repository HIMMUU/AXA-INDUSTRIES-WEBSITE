'use client';

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import type { Product } from '@axa/types';

const CART_STORAGE_KEY = 'axa-store-cart';
const EMPTY_ITEMS: CartItem[] = [];

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addItem: (product: Product) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const listeners = new Set<() => void>();
let cachedSerializedItems: string | null | undefined;
let cachedItems: CartItem[] = EMPTY_ITEMS;
let storageUnavailable = false;

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.productId === 'string' &&
    typeof item.slug === 'string' &&
    typeof item.name === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    Number.isInteger(item.quantity) &&
    (item.quantity as number) >= 1 &&
    (item.quantity as number) <= 99 &&
    (item.image === undefined || typeof item.image === 'string')
  );
}

function readStoredItems(): CartItem[] {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

function getStoredItems(): CartItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS;

  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (storageUnavailable && stored === null) return cachedItems;
    if (stored === cachedSerializedItems) return cachedItems;

    cachedSerializedItems = stored;
    cachedItems = stored ? readStoredItems() : EMPTY_ITEMS;
    storageUnavailable = false;
    return cachedItems;
  } catch {
    storageUnavailable = true;
    return cachedItems;
  }
}

function subscribeToCart(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

function updateStoredItems(update: (current: CartItem[]) => CartItem[]): void {
  const nextItems = update(getStoredItems());
  cachedItems = nextItems;

  try {
    cachedSerializedItems = JSON.stringify(nextItems);
    window.localStorage.setItem(CART_STORAGE_KEY, cachedSerializedItems);
    storageUnavailable = false;
  } catch {
    storageUnavailable = true;
  }

  listeners.forEach((listener) => listener());
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribeToCart, getStoredItems, () => EMPTY_ITEMS);

  const addItem = useCallback((product: Product) => {
    updateStoredItems((current) => {
      const existing = current.find((item) => item.productId === product.id);
      if (existing) {
        return current.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: Math.min(99, item.quantity + 1) }
            : item
        );
      }
      return [
        ...current,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          price: Number(product.price),
          image: product.images?.[0]?.url,
          quantity: 1
        }
      ];
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) return;
    updateStoredItems((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    updateStoredItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => updateStoredItems(() => EMPTY_ITEMS), []);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
      addItem,
      setQuantity,
      removeItem,
      clearCart
    }),
    [items, addItem, setQuantity, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
