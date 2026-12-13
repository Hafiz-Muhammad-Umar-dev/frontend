"use client";
import Link from "next/link";
import Image from "next/image";
import { Product, formatPrice } from "@/lib/products";
import { useStore } from "./StoreProvider";

export default function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist } = useStore();
  const liked = wishlist.includes(product.id);
  return (
    <div className="product-card group">
      <div className="relative overflow-hidden aspect-[3/4] bg-[#ECE7E0]">
        <Link href={`/product/${product.id}`} aria-label={product.name}>
          <Image src={product.image} alt={product.name} fill sizes="(max-width:1024px) 50vw, 25vw" className="product-image object-cover" />
        </Link>
        {product.badge && (
          <span className="absolute top-3 left-3 bg-cream text-[#57453B] px-2.5 py-1.5 text-[11px]">{product.badge}</span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={liked}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center transition-colors ${liked ? "text-[#A34D5A]" : "text-cocoa hover:text-[#A34D5A]"}`}
        >
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="pt-4">
        <p className="text-[12px] text-clay">{product.brand}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-base mt-1 hover:text-rose transition-colors">{product.name}</h3>
        </Link>
        <div className="flex gap-2 mt-2 items-center">
          <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
          {product.oldPrice && <span className="text-xs line-through text-[#A8A19A]">{formatPrice(product.oldPrice)}</span>}
        </div>
      </div>
    </div>
  );
}
