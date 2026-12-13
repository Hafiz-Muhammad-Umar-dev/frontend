"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { getProduct } from "@/lib/products";

export type CartItem = { id: number; size: string; qty: number };

type Store = {
  cart: CartItem[]; wishlist: number[]; drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  addToCart: (id: number, size: string) => void;
  updateQty: (id: number, size: string, qty: number) => void;
  removeFromCart: (id: number, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (id: number) => void;
  count: number; subtotal: number;
};

const Ctx = createContext<Store | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("imp-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("imp-wish") || "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem("imp-cart", JSON.stringify(cart));
    localStorage.setItem("imp-wish", JSON.stringify(wishlist));
  }, [cart, wishlist, ready]);

  const value = useMemo<Store>(() => ({
    cart, wishlist, drawerOpen, setDrawerOpen,
    addToCart: (id, size) => {
      setCart((prev) => {
        const found = prev.find((i) => i.id === id && i.size === size);
        return found ? prev.map((i) => (i === found ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { id, size, qty: 1 }];
      });
      setDrawerOpen(true);
    },
    updateQty: (id, size, qty) =>
      setCart((prev) => prev.map((i) => (i.id === id && i.size === size ? { ...i, qty: Math.max(1, qty) } : i))),
    removeFromCart: (id, size) => setCart((prev) => prev.filter((i) => !(i.id === id && i.size === size))),
    clearCart: () => setCart([]),
    toggleWishlist: (id) => setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    count: cart.reduce((s, i) => s + i.qty, 0),
    subtotal: cart.reduce((s, i) => s + (getProduct(i.id)?.price ?? 0) * i.qty, 0),
  }), [cart, wishlist, drawerOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
