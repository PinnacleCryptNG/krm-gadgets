"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  addToCart,
  clearCart,
  getCartItemCount,
  getCartLines,
  getCartSnapshot,
  getCartSubtotal,
  getServerCartSnapshot,
  isCartEmpty,
  removeFromCart,
  setCartSnapshot,
  subscribeToCart,
  updateQuantity,
  type CartItem,
  type CartLine,
} from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  isEmpty: boolean;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  setItemQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const addItem = useCallback((productId: string, quantity = 1) => {
    setCartSnapshot(addToCart(getCartSnapshot(), productId, quantity));
  }, []);

  const removeItem = useCallback((productId: string) => {
    setCartSnapshot(removeFromCart(getCartSnapshot(), productId));
  }, []);

  const setItemQuantity = useCallback((productId: string, quantity: number) => {
    setCartSnapshot(updateQuantity(getCartSnapshot(), productId, quantity));
  }, []);

  const clear = useCallback(() => {
    setCartSnapshot(clearCart());
  }, []);

  const openCart = useCallback(() => setDrawerOpen(true), []);
  const closeCart = useCallback(() => setDrawerOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const lines = getCartLines(items);
    return {
      items,
      lines,
      itemCount: getCartItemCount(items),
      subtotal: getCartSubtotal(items),
      isEmpty: isCartEmpty(items),
      drawerOpen,
      setDrawerOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      setItemQuantity,
      clear,
    };
  }, [
    addItem,
    clear,
    closeCart,
    drawerOpen,
    items,
    openCart,
    removeItem,
    setItemQuantity,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
