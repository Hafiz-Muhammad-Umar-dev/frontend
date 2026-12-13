"use client";
import { useState } from "react";
import { useStore } from "./StoreProvider";
import { getProduct, formatPrice } from "@/lib/products";
import { useRouter } from "next/navigation";

export default function AddToCart({ id, sizes }: { id: number; sizes: string[] }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [size, setSize] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const router = useRouter();
  const liked = wishlist.includes(id);
  const product = getProduct(id);

  const handleAdd = () => {
    if (!size) {
      setError(true);
      return;
    }
    addToCart(id, size);
  };

  const handleBuyNow = () => {
    if (!size) {
      setError(true);
      return;
    }
    addToCart(id, size);
    router.push("/checkout");
  };

  const handleWhatsApp = () => {
    if (!product) return;
    const sizeText = size ? ` (Size: ${size})` : "";
    const text = encodeURIComponent(`Hello Impression, I would like to order "${product.name}"${sizeText} priced at ${formatPrice(product.price)}. Please assist with my order.`);
    window.open(`https://wa.me/+971562861355?text=${text}`, "_blank");
  };

  return (
    <div className="mt-8 space-y-5">
      <div>
        <p className="text-sm font-medium mb-3">
          Select Size {error && <span className="text-[#A34D5A] ml-2 text-xs font-normal">Please select a size first</span>}
        </p>
        <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Size">
          {sizes.map((s) => (
            <button
              key={s}
              role="radio"
              aria-checked={size === s}
              onClick={() => { setSize(s); setError(false); }}
              className={`w-12 h-12 border text-sm transition-all ${
                size === s
                  ? "bg-[#30251F] text-[#E6D2B5] border-[#30251F]"
                  : "border-[#DDD5CB] bg-white text-[#30251F] hover:border-[#30251F]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleAdd}
          className="bg-[#30251F] text-[#E6D2B5] py-4 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#A47D57] hover:text-white transition-colors"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="border border-[#30251F] text-[#30251F] py-4 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#30251F] hover:text-[#E6D2B5] transition-colors"
        >
          Buy Now
        </button>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleWhatsApp}
          className="flex-1 flex items-center justify-center gap-2 bg-[#25D366]/10 border border-[#25D366]/30 text-[#128C7E] py-3.5 text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#25D366] hover:text-white transition-colors"
        >
          <span></span> Order via WhatsApp
        </button>
        <button
          onClick={() => toggleWishlist(id)}
          aria-pressed={liked}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          className={`w-14 border border-[#DDD5CB] flex items-center justify-center text-lg transition-colors ${
            liked ? "bg-[#A34D5A]/10 text-[#A34D5A] border-[#A34D5A]/40" : "text-[#30251F] hover:border-[#30251F]"
          }`}
        >
          {liked ? "♥" : "♡"}
        </button>
      </div>
    </div>
  );
}
