"use client";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/components/StoreProvider";
import { getProduct, formatPrice } from "@/lib/products";

export default function CartPage() {
  const { cart, subtotal, updateQty, removeFromCart } = useStore();
  const shipping = subtotal >= 15000 || subtotal === 0 ? 0 : 350;

  return (
    <div className="max-w-[1100px] mx-auto px-6 lg:px-12 py-14">
      <h1 className="font-serif text-4xl sm:text-5xl">Your cart</h1>
      {cart.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-[#746B63]">Your cart is empty.</p>
          <Link href="/shop" className="inline-block mt-6 px-8 py-4 bg-cocoa text-white text-sm hover:bg-rose transition-colors">Continue shopping</Link>
        </div>
      ) : (
        <div className="mt-10 grid lg:grid-cols-[1fr_340px] gap-12">
          <div>
            {cart.map((item) => {
              const p = getProduct(item.id)!;
              return (
                <div key={`${item.id}-${item.size}`} className="flex gap-5 py-6 border-b border-[#EDE7DF]">
                  <div className="relative w-28 aspect-[3/4] bg-[#ECE7E0] shrink-0">
                    <Image src={p.image} alt={p.name} fill sizes="112px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <Link href={`/product/${p.id}`} className="font-serif text-lg hover:text-rose">{p.name}</Link>
                    <p className="text-sm text-[#746B63] mt-1">Size {item.size}</p>
                    <div className="flex items-center gap-5 mt-4">
                      <div className="flex items-center border border-[#DDD5CB]">
                        <button className="w-9 h-9" aria-label="Decrease quantity" onClick={() => updateQty(item.id, item.size, item.qty - 1)}>−</button>
                        <span className="w-9 text-center text-sm">{item.qty}</span>
                        <button className="w-9 h-9" aria-label="Increase quantity" onClick={() => updateQty(item.id, item.size, item.qty + 1)}>+</button>
                      </div>
                      <button className="text-xs underline" onClick={() => removeFromCart(item.id, item.size)}>Remove</button>
                    </div>
                  </div>
                  <p className="font-semibold text-sm">{formatPrice(p.price * item.qty)}</p>
                </div>
              );
            })}
          </div>
          <aside className="bg-white p-6 h-fit text-sm">
            <h2 className="font-serif text-xl mb-5">Order summary</h2>
            <div className="flex justify-between py-2"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between py-2"><span>Delivery</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            <div className="flex justify-between py-4 mt-2 border-t border-[#EDE7DF] font-semibold"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
            <Link href="/checkout" className="block text-center bg-cocoa text-white py-4 mt-2 hover:bg-rose transition-colors">Go to checkout</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
