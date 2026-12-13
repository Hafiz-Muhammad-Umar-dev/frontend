"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { getProduct, formatPrice } from "@/lib/products";

const input = "w-full border border-[#DDD5CB] bg-white px-4 py-3 text-sm";

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useStore();
  const [orderId, setOrderId] = useState<string | null>(null);
  const shipping = subtotal >= 15000 ? 0 : 350;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: send FormData + cart to your backend / payment gateway here
    setOrderId("IMP-" + Math.floor(100000 + Math.random() * 900000));
    clearCart();
  };

  if (orderId)
    return (
      <div className="max-w-[560px] mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Thank you for your order</h1>
        <p className="mt-5 text-[#746B63]">Your order number is <strong>{orderId}</strong>. We will call you to confirm before dispatch.</p>
        <Link href="/shop" className="inline-block mt-8 px-8 py-4 bg-cocoa text-white text-sm hover:bg-rose transition-colors">Continue shopping</Link>
      </div>
    );

  if (cart.length === 0)
    return (
      <div className="py-28 text-center">
        <p className="text-[#746B63]">Add something to your cart before checking out.</p>
        <Link href="/shop" className="inline-block mt-6 editorial-link text-sm">Go to shop</Link>
      </div>
    );

  return (
    <div className="max-w-[1100px] mx-auto px-6 lg:px-12 py-14">
      <h1 className="font-serif text-4xl sm:text-5xl">Checkout</h1>
      <form onSubmit={submit} className="mt-10 grid lg:grid-cols-[1fr_340px] gap-12">
        <div className="space-y-5">
          <h2 className="font-serif text-xl">Delivery details</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm">Full name<input required name="name" className={input} autoComplete="name" /></label>
            <label className="text-sm">Phone<input required name="phone" type="tel" pattern="03[0-9]{9}" title="e.g. 03001234567" className={input} autoComplete="tel" /></label>
          </div>
          <label className="text-sm block">Email<input required name="email" type="email" className={input} autoComplete="email" /></label>
          <label className="text-sm block">Address<textarea required name="address" rows={3} className={input} autoComplete="street-address" /></label>
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="text-sm">City<input required name="city" className={input} /></label>
            <label className="text-sm">Postal code<input name="postal" className={input} /></label>
          </div>
          <h2 className="font-serif text-xl pt-4">Payment</h2>
          <label className="flex items-center gap-3 border border-cocoa p-4 text-sm">
            <input type="radio" name="pay" defaultChecked /> Cash on delivery
          </label>
        </div>
        <aside className="bg-white p-6 h-fit text-sm">
          <h2 className="font-serif text-xl mb-5">Order summary</h2>
          {cart.map((i) => {
            const p = getProduct(i.id)!;
            return <div key={`${i.id}-${i.size}`} className="flex justify-between py-2 gap-3"><span>{p.name} ({i.size}) × {i.qty}</span><span>{formatPrice(p.price * i.qty)}</span></div>;
          })}
          <div className="flex justify-between py-2 mt-2 border-t border-[#EDE7DF]"><span>Delivery</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
          <div className="flex justify-between py-3 font-semibold border-t border-[#EDE7DF]"><span>Total</span><span>{formatPrice(subtotal + shipping)}</span></div>
          <button type="submit" className="w-full bg-cocoa text-white py-4 mt-2 hover:bg-rose transition-colors">Place order</button>
        </aside>
      </form>
    </div>
  );
}
