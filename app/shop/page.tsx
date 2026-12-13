
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, BRANDS } from "@/lib/products";
import { getStoredProducts } from "@/lib/storage";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Shop Collections",
};

const SORTS = [
  { v: "new", l: "Newest" },
  { v: "low", l: "Price: low to high" },
  { v: "high", l: "Price: high to low" },
];

type ShopProps = {
  searchParams: {
    category?: string;
    brand?: string;
    sort?: string;
    q?: string;
  };
};

export default function Shop({ searchParams }: ShopProps) {
  const {
    category,
    brand,
    sort = "new",
    q,
  } = searchParams;

  // Show ALL products on every filter.
  // Category, brand and search will not remove products.
  let list = [...getStoredProducts()];

  // Sorting
  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  // Build filter URL
  const buildHref = (
    c?: string,
    b?: string,
    s?: string,
    query?: string
  ) => {
    const params = new URLSearchParams();

    if (c) params.set("category", c);
    if (b) params.set("brand", b);
    if (s && s !== "new") params.set("sort", s);
    if (query) params.set("q", query);

    const str = params.toString();

    return `/shop${str ? `?${str}` : ""}`;
  };

  // Page title
  const currentCategoryLabel = CATEGORIES.find(
    (c) => c.slug === category
  )?.label;

  const pageTitle = q
    ? `Search results for "${q}"`
    : brand
      ? `${brand} Collection`
      : currentCategoryLabel ?? "All Collections";

  return (
    <main className="mx-auto max-w-[1500px] px-6 py-16 lg:px-12">

      {/* HEADER */}
      <div className="mb-10">
        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-[#A47D57]">
          IMPRESSION BOUTIQUE
        </p>

        <h1 className="font-serif text-4xl text-[#30251F] sm:text-5xl">
          {pageTitle}
        </h1>

        <p className="mt-3 text-sm text-[#746B63]">
          {list.length} {list.length === 1 ? "piece found" : "pieces found"}
        </p>
      </div>

      {/* FILTERS */}
      <div className="space-y-6 border-y border-[#EDE7DF] py-6">

        {/* CATEGORIES */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#A47D57]">
            Categories
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href={buildHref(undefined, brand, sort, q)}
              className={`border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors ${
                !category
                  ? "border-[#30251F] bg-[#30251F] text-[#E6D2B5]"
                  : "border-[#DDD5CB] bg-white text-[#51453B] hover:border-[#30251F]"
              }`}
            >
              All Categories
            </Link>

            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={buildHref(c.slug, brand, sort, q)}
                className={`border px-4 py-2 text-xs uppercase tracking-[0.12em] transition-colors ${
                  category === c.slug
                    ? "border-[#30251F] bg-[#30251F] text-[#E6D2B5]"
                    : "border-[#DDD5CB] bg-white text-[#51453B] hover:border-[#30251F]"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>

        {/* BRANDS AND SORT */}
        <div className="flex flex-col gap-6 border-t border-[#F2ECE4] pt-4 lg:flex-row lg:items-center lg:justify-between">

          {/* BRANDS */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">

            <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-[#A47D57]">
              Brand:
            </span>

            <Link
              href={buildHref(category, undefined, sort, q)}
              className={`shrink-0 border px-3 py-1.5 text-xs ${
                !brand
                  ? "border-[#30251F] bg-[#30251F] text-white"
                  : "border-[#DDD5CB] text-[#51453B]"
              }`}
            >
              All Brands
            </Link>

            {BRANDS.slice(0, 10).map((b) => (
              <Link
                key={b}
                href={buildHref(category, b, sort, q)}
                className={`shrink-0 border px-3 py-1.5 text-xs transition-colors ${
                  brand === b
                    ? "border-[#30251F] bg-[#30251F] text-white"
                    : "border-[#DDD5CB] text-[#51453B] hover:border-[#30251F]"
                }`}
              >
                {b}
              </Link>
            ))}

            <Link
              href="/brands"
              className="ml-2 shrink-0 text-xs text-[#A47D57] underline"
            >
              View all brands →
            </Link>
          </div>

          {/* SORT */}
          <div className="flex shrink-0 items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A47D57]">
              Sort:
            </span>

            {SORTS.map((s) => (
              <Link
                key={s.v}
                href={buildHref(category, brand, s.v, q)}
                className={`text-xs uppercase tracking-[0.1em] transition-colors ${
                  sort === s.v
                    ? "font-semibold text-[#30251F] underline underline-offset-4"
                    : "text-[#746B63] hover:text-[#30251F]"
                }`}
              >
                {s.l}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      {list.length === 0 ? (
        <div className="py-28 text-center">
          <p className="font-serif text-lg text-[#30251F]">
            No products available.
          </p>

          <Link
            href="/shop"
            className="mt-6 inline-block bg-[#30251F] px-8 py-4 text-xs uppercase tracking-[0.15em] text-[#E6D2B5] hover:bg-[#A47D57]"
          >
            Back to Shop
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

    </main>
  );
}
