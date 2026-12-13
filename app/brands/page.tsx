import Link from "next/link";
import { BRANDS } from "@/lib/products";
import { getStoredProducts } from "@/lib/storage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Pakistani Fashion Brands",
  description: "Explore curated collections from top Pakistani designer and high-street brands at Impression.",
};

export default function BrandsPage() {
  const products = getStoredProducts();
  return (
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-3">CURATED COUTURE</p>
        <h1 className="font-serif text-4xl sm:text-5xl">Pakistani Fashion Brands</h1>
        <p className="mt-4 text-sm text-[#746B63] leading-7">
          Discover all 30 premier Pakistani fashion labels representing the pinnacle of traditional craftsmanship and contemporary design.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {BRANDS.map((brand) => {
          const count = products.filter((p) => p.brand === brand).length;
          return (
            <Link
              key={brand}
              href={`/shop?q=${encodeURIComponent(brand)}`}
              className="group border border-[#EAE5DE] bg-white p-8 transition-all hover:border-[#30251F] hover:shadow-sm flex items-center justify-between"
            >
              <div>
                <h2 className="font-serif text-xl text-[#30251F] group-hover:text-[#A47D57] transition-colors">{brand}</h2>
                <p className="mt-2 text-xs text-[#8B8178]">{count} {count === 1 ? "collection piece" : "collection pieces"}</p>
              </div>
              <span className="text-xl text-[#A47D57] transition-transform group-hover:translate-x-1">→</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
