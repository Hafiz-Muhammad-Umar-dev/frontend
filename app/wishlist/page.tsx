"use client";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { getAllProducts } from "@/lib/products";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const items = getAllProducts().filter((p) => wishlist.includes(p.id));
  return (
    <div className="max-w-[1450px] mx-auto px-6 lg:px-12 py-14">
      <h1 className="font-serif text-4xl sm:text-5xl">Wishlist</h1>
      {items.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-[#746B63]">Tap the heart on any piece to save it here.</p>
          <Link href="/shop" className="inline-block mt-6 editorial-link text-sm">Browse the collection</Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
