import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, CATEGORIES, BRANDS } from "@/lib/products";

export const metadata = { title: "Shop Collections" };

const SORTS = [
  { v: "new", l: "Newest" },
  { v: "low", l: "Price: low to high" },
  { v: "high", l: "Price: high to low" },
];

export default function Shop({
  searchParams,
}: {
  searchParams: { category?: string; brand?: string; sort?: string; q?: string };
}) {
  const { category, brand, sort = "new", q } = searchParams;

  let list = PRODUCTS.filter((p) => {
    if (category && p.category !== category) return false;
    if (brand && p.brand !== brand) return false;
    if (q) {
      const query = q.toLowerCase();
      const matchName = p.name.toLowerCase().includes(query);
      const matchBrand = p.brand.toLowerCase().includes(query);
      const matchDesc = p.description.toLowerCase().includes(query);
      if (!matchName && !matchBrand && !matchDesc) return false;
    }
    return true;
  });

  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);

  const buildHref = (c?: string, b?: string, s?: string, query?: string) => {
    const params = new URLSearchParams();
    if (c) params.set("category", c);
    if (b) params.set("brand", b);
    if (s && s !== "new") params.set("sort", s);
    if (query) params.set("q", query);
    const str = params.toString();
    return `/shop${str ? `?${str}` : ""}`;
  };

  const currentCategoryLabel = CATEGORIES.find((c) => c.slug === category)?.label;
  const pageTitle = q ? `Search results for "${q}"` : brand ? `${brand} Collection` : currentCategoryLabel ?? "All Collections";

  return (
    <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-16">
      <div className="mb-10">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-3">IMPRESSION BOUTIQUE</p>
        <h1 className="font-serif text-4xl sm:text-5xl">{pageTitle}</h1>
        <p className="mt-3 text-sm text-[#746B63]">{list.length} {list.length === 1 ? "piece found" : "pieces found"}</p>
      </div>

      {/* FILTERS & SORTS BAR */}
      <div className="border-y border-[#EDE7DF] py-6 space-y-6">
        {/* Categories */}
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#A47D57] mb-3 font-semibold">Categories</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={buildHref(undefined, brand, sort, q)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors ${
                !category
                  ? "bg-[#30251F] text-[#E6D2B5] border-[#30251F]"
                  : "bg-white text-[#51453B] border-[#DDD5CB] hover:border-[#30251F]"
              }`}
            >
              All Categories
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={buildHref(c.slug, brand, sort, q)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors ${
                  category === c.slug
                    ? "bg-[#30251F] text-[#E6D2B5] border-[#30251F]"
                    : "bg-white text-[#51453B] border-[#DDD5CB] hover:border-[#30251F]"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Brands & Sorting */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 pt-4 border-t border-[#F2ECE4]">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A47D57] font-semibold shrink-0">Brand:</span>
            <Link
              href={buildHref(category, undefined, sort, q)}
              className={`px-3 py-1.5 text-xs border shrink-0 ${!brand ? "bg-[#30251F] text-white border-[#30251F]" : "border-[#DDD5CB] text-[#51453B]"}`}
            >
              All Brands
            </Link>
            {BRANDS.slice(0, 10).map((b) => (
              <Link
                key={b}
                href={buildHref(category, b, sort, q)}
                className={`px-3 py-1.5 text-xs border shrink-0 ${brand === b ? "bg-[#30251F] text-white border-[#30251F]" : "border-[#DDD5CB] text-[#51453B]"}`}
              >
                {b}
              </Link>
            ))}
            <Link href="/brands" className="text-xs text-[#A47D57] underline shrink-0 ml-2">View all 30 brands →</Link>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="text-xs uppercase tracking-[0.2em] text-[#A47D57] font-semibold">Sort:</span>
            {SORTS.map((s) => (
              <Link
                key={s.v}
                href={buildHref(category, brand, s.v, q)}
                className={`text-xs uppercase tracking-[0.1em] ${sort === s.v ? "font-semibold underline underline-offset-4 text-[#30251F]" : "text-[#746B63] hover:text-[#30251F]"}`}
              >
                {s.l}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="text-center py-28">
          <p className="text-lg font-serif text-[#30251F]">No pieces match your selected filters.</p>
          <p className="text-sm text-[#746B63] mt-2">Try clearing your filters or exploring another category.</p>
          <Link href="/shop" className="inline-block mt-6 px-8 py-4 bg-[#30251F] text-[#E6D2B5] text-xs uppercase tracking-[0.15em] hover:bg-[#A47D57] hover:text-white transition-colors">
            Reset All Filters
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-7">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
