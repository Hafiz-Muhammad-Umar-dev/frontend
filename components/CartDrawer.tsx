"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useStore } from "./StoreProvider";
import { getProduct, formatPrice } from "@/lib/products";

export default function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, subtotal, updateQty, removeFromCart } = useStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawerOpen]);

  return (
    <div className={`fixed inset-0 z-50 ${drawerOpen ? "" : "pointer-events-none"}`} aria-hidden={!drawerOpen}>
      <div onClick={() => setDrawerOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`} />
      <aside role="dialog" aria-label="Shopping cart" className={`absolute right-0 top-0 h-full w-full max-w-[420px] bg-cream flex flex-col transition-transform duration-300 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-[#EDE7DF]">
          <h2 className="font-serif text-xl">Your cart</h2>
          <button onClick={() => setDrawerOpen(false)} className="text-sm">Close</button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="text-center mt-20">
              <p className="text-sm text-[#746B63]">Your cart is empty.</p>
              <Link href="/shop" onClick={() => setDrawerOpen(false)} className="inline-block mt-6 editorial-link text-sm">Start shopping</Link>
            </div>
          ) : (
            cart.map((item) => {
              const p = getProduct(item.id)!;
              return (
                <div key={`${item.id}-${item.size}`} className="flex gap-4 py-4 border-b border-[#EDE7DF]">
                  <div className="relative w-20 aspect-[3/4] bg-[#ECE7E0] shrink-0">
                    <Image src={p.image} alt={p.name} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-serif">{p.name}</p>
                    <p className="text-xs text-[#746B63] mt-1">Size {item.size}</p>
                    <p className="mt-1 font-semibold">{formatPrice(p.price)}</p>
                    <div className="flex items-center gap-4 mt-3">
                      <div className="flex items-center border border-[#DDD5CB]">
                        <button className="w-8 h-8" aria-label="Decrease quantity" onClick={() => updateQty(item.id, item.size, item.qty - 1)}>−</button>
                        <span className="w-8 text-center">{item.qty}</span>
                        <button className="w-8 h-8" aria-label="Increase quantity" onClick={() => updateQty(item.id, item.size, item.qty + 1)}>+</button>
                      </div>
                      <button className="text-xs underline" onClick={() => removeFromCart(item.id, item.size)}>Remove</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-[#EDE7DF] p-6">
            <div className="flex justify-between text-sm mb-4"><span>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
            <Link href="/checkout" onClick={() => setDrawerOpen(false)} className="block text-center bg-cocoa text-white py-4 text-sm hover:bg-rose transition-colors">Go to checkout</Link>
            <Link href="/cart" onClick={() => setDrawerOpen(false)} className="block text-center mt-3 text-sm editorial-link w-fit mx-auto">View full cart</Link>
          </div>
        )}
      </aside>
    </div>
  );
}
