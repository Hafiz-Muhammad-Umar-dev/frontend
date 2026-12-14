
import Link from "next/link";
import Image from "next/image";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/lib/products";
import { getStoredProducts } from "@/lib/storage";

export const dynamic = "force-dynamic";

const MARQUEE = [
  "The art of dressing well",
  "Discover Pakistani design",
  "A curated fashion experience",
  "Timeless style, always",
];

const BENEFITS = [
  {
    icon: "✧",
    title: "Authentic fashion",
    description: "Discover carefully curated Pakistani designer collections.",
  },
  {
    icon: "↗",
    title: "Nationwide delivery",
    description: "Your favourite styles delivered across Pakistan.",
  },
  {
    icon: "◇",
    title: "Cash on delivery",
    description: "Shop with confidence and pay when your order arrives.",
  },
  {
    icon: "⌁",
    title: "Easy exchange",
    description: "Enjoy an easy exchange within 7 days of delivery.",
  },
];

export default function Home() {
  const products = getStoredProducts();
  return (
    <main className="bg-[#FAF9F6] text-[#30251F]">

      {/* HERO */}

      <HeroSection />

      {/* EDITORIAL MARQUEE */}

      <section
        className="overflow-hidden bg-[#30251F] py-5"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-10 px-8"
            >
              <span className="text-[#E6D2B5] text-[10px] sm:text-xs tracking-[0.25em] uppercase whitespace-nowrap">
                {item}
              </span>

              <span className="text-[#C49A78] text-lg">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* SHOPPING BENEFITS */}

      {/* <section className="bg-[#FAF9F6] border-b border-[#EAE5DE]">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16 py-12 lg:py-16">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-10">

            {BENEFITS.map((benefit, index) => (
              <div
                key={benefit.title}
                className="group flex gap-4 items-start"
              >
                <div className="w-11 h-11 shrink-0 rounded-full border border-[#DCCDBB] flex items-center justify-center text-xl text-[#A47D57] transition-all duration-300 group-hover:bg-[#30251F] group-hover:text-[#E6D2B5]">
                  {benefit.icon}
                </div>

                <div>
                  <h3 className="font-serif text-lg sm:text-xl">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[#8B8178] leading-6">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section> */}

      {/* SHOP BY OCCASION */}

      <section className="py-20 sm:py-28 lg:py-32">
        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">

          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-5 mb-12">

            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-4">
                FIND YOUR STYLE
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                Shop by occasion<span className="text-[#B28D68]">.</span>
              </h2>

              <p className="mt-4 text-sm text-[#898078]">
                Discover collections for every moment worth celebrating.
              </p>
            </div>

            <Link
              href="/shop"
              className="editorial-link text-xs tracking-[0.15em] uppercase"
            >
              Explore all collections ↗
            </Link>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">

            {CATEGORIES.map((category, index) => (
              <Link
                key={category.slug}
                href={`/shop?category=${category.slug}`}
                className="group relative block aspect-[4/5] sm:aspect-[4/5] overflow-hidden bg-[#DED7CD]"
              >

                <Image
  src={
    category.slug === "khaddar"
      ? "/images/product-4.jpeg"
      : `/images/product-${index + 1}.jpeg`
  }
  alt={`${category.label} fashion collection`}
  fill
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
/>

                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1511]/85 via-[#1C1511]/10 to-transparent transition-opacity duration-500 group-hover:from-[#1C1511]/90" />

                <div className="absolute top-6 left-6">
                  <span className="text-[9px] tracking-[0.25em] uppercase text-white/75 border border-white/40 px-4 py-2 backdrop-blur-sm">
                    Collection 0{index + 1}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9 text-white">

                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-500">

                    <h3 className="font-serif text-3xl sm:text-4xl lg:text-[42px]">
                      {category.label}
                    </h3>

                    <div className="flex items-center justify-between mt-5 border-t border-white/40 pt-5">

                      <span className="text-[10px] tracking-[0.2em] uppercase">
                        Explore collection
                      </span>

                      <span className="w-10 h-10 rounded-full border border-white/60 flex items-center justify-center group-hover:bg-white group-hover:text-[#30251F] transition-all duration-300">
                        ↗
                      </span>

                    </div>
                  </div>

                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}

      <section className="bg-white py-20 sm:py-28 lg:py-32">

        <div className="max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-16">

          <div className="flex justify-between items-end gap-5 mb-12">

            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-4">
                FRESHLY CURATED
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight">
                New arrivals<span className="text-[#B28D68]">.</span>
              </h2>

              <p className="mt-4 text-sm text-[#898078]">
                The latest pieces worth adding to your wardrobe.
              </p>
            </div>

            <Link
              href="/shop"
              className="hidden sm:inline-block editorial-link text-xs tracking-[0.15em] uppercase"
            >
              View all products ↗
            </Link>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-9 sm:gap-x-6 sm:gap-y-12">

            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          <div className="mt-12 text-center sm:hidden">
            <Link
              href="/shop"
              className="inline-flex items-center gap-4 bg-[#30251F] text-white px-8 py-4 text-[10px] tracking-[0.2em] uppercase hover:bg-[#A47D57] transition-colors"
            >
              View all products <span>→</span>
            </Link>
          </div>

        </div>
      </section>

      {/* EDITORIAL BRAND STATEMENT */}

      <section className="relative overflow-hidden bg-[#EDE6DC] py-24 sm:py-32 lg:py-40 px-6">

        <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#D8C5AD]/20 blur-3xl" />

        <div className="relative max-w-[1050px] mx-auto text-center">

          <p className="text-[10px] tracking-[0.35em] uppercase text-[#A47D57] mb-8">
            MORE THAN JUST FASHION
          </p>

          <h2 className="font-serif text-4xl sm:text-6xl lg:text-[76px] leading-[1.2] tracking-tight text-[#30251F]">
            True style is never about following trends.
            <span className="block italic text-[#A47D57] mt-2">
              It's about being yourself.
            </span>
          </h2>

          <p className="max-w-[520px] mx-auto mt-8 text-sm sm:text-base leading-8 text-[#82776D]">
            We bring together the finest Pakistani fashion labels,
            helping you discover pieces that express your individuality
            and celebrate your personal style.
          </p>

          <Link
            href="/shop"
            className="inline-flex items-center gap-6 mt-10 bg-[#30251F] text-white px-9 py-5 text-[10px] tracking-[0.2em] uppercase hover:bg-[#A47D57] transition-colors duration-300"
          >
            Discover IMPRESSION
            <span className="text-lg">→</span>
          </Link>

        </div>
      </section>

      {/* FINAL SHOPPING CTA */}

      

<section className="relative overflow-hidden bg-[#EAE2D7] px-6 py-24 sm:py-32 lg:py-36">

  <div className="max-w-[1450px] mx-auto grid lg:grid-cols-2 items-center gap-14 lg:gap-20">

    {/* LEFT CONTENT */}

    <div className="text-center lg:text-left">

      <p className="text-[10px] tracking-[0.35em] uppercase text-[#987653] mb-8">
        THE BEAUTY OF PERSONAL STYLE
      </p>

      <h2 className="font-serif text-5xl sm:text-6xl lg:text-[76px] leading-[1.08] tracking-tight text-[#30251F]">
        Not just fashion.
        <span className="block italic text-[#A47D57] mt-2">
          An expression of you.
        </span>
      </h2>

      <p className="max-w-[450px] mx-auto lg:mx-0 mt-8 text-sm sm:text-base leading-8 text-[#796D62]">
        Explore a world of distinctive Pakistani fashion.
        Find the designs, colours and silhouettes that
        make every moment feel special.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">

        <Link
          href="/shop"
          className="group flex items-center justify-between gap-10 bg-[#30251F] text-white px-8 py-5 min-w-[230px] text-[10px] tracking-[0.2em] uppercase hover:bg-[#A47D57] transition-all duration-300"
        >
          <span>Explore the collection</span>
          <span className="text-lg transition-transform group-hover:translate-x-2">→</span>
        </Link>

        <span className="font-serif italic text-[#8D735B] text-lg">
          Discover your elegance.
        </span>

      </div>

    </div>

    {/* RIGHT EDITORIAL VISUAL */}

    <div className="relative max-w-[540px] w-full mx-auto">

      <div className="aspect-[5/4] sm:aspect-[4/3] relative overflow-hidden">
        <Image
          src="/images/product-3.jpeg"
          alt="IMPRESSION fashion collection"
          fill
          sizes="(max-width: 1024px) 100vw, 540px"
          className="object-cover"
        />
      </div>

      <div className="absolute -bottom-7 -left-5 sm:-left-9 bg-[#FAF8F4] px-7 py-6 sm:px-10 sm:py-8 shadow-sm">
        <p className="text-[9px] tracking-[0.25em] uppercase text-[#A47D57]">
          Curated for you
        </p>
        <p className="font-serif text-2xl sm:text-3xl text-[#30251F] mt-2">
          Wear your story.
        </p>
      </div>

      <div className="absolute -top-5 -right-4 w-20 h-20 rounded-full border border-[#A47D57]/50 flex items-center justify-center bg-[#EAE2D7]">
        <span className="font-serif italic text-[#987653] text-sm">
          Est. 2026
        </span>
      </div>

    </div>

  </div>

</section>



    </main>
  );
}
