import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { formatPrice } from "@/lib/products";
import { getStoredProducts } from "@/lib/storage";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return getStoredProducts().map((p) => ({ id: String(p.id) }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const p = getStoredProducts().find((x) => x.id === Number(params.id));
  return { title: p?.name ?? "Product" };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const products = getStoredProducts();
  const p = products.find((x) => x.id === Number(params.id));
  if (!p) notFound();
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);

  return (
    <div className="max-w-[1450px] mx-auto px-6 lg:px-12 py-10">
      <nav className="text-xs text-[#746B63] mb-8" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-ink">Home</Link> / <Link href="/shop" className="hover:text-ink">Shop</Link> / {p.name}
      </nav>
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        <div className="relative aspect-[3/4] bg-[#ECE7E0]">
          <Image src={p.image} alt={p.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="lg:py-6 max-w-[520px]">
          <p className="text-sm text-clay">{p.brand}</p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-2 leading-tight">{p.name}</h1>
          <div className="flex items-center gap-3 mt-5">
            <span className="text-xl font-semibold">{formatPrice(p.price)}</span>
            {p.oldPrice && <span className="line-through text-[#A8A19A]">{formatPrice(p.oldPrice)}</span>}
          </div>
          <p className="mt-6 leading-8 text-[#716B63]">{p.description}</p>
          <p className="mt-4 text-sm"><span className="font-semibold">Fabric:</span> {p.fabric}</p>
          <AddToCart id={p.id} sizes={p.sizes} />
          <ul className="mt-10 pt-6 border-t border-[#EDE7DF] text-sm text-[#716B63] space-y-2">
            <li>Delivery in 3–5 working days across Pakistan</li>
            <li>Cash on delivery available</li>
            <li>Exchange within 7 days</li>
          </ul>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="font-serif text-3xl mb-8">You may also like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {related.map((r) => <ProductCard key={r.id} product={r} />)}
          </div>
        </section>
      )}
    </div>
  );
}
