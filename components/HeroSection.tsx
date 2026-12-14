"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Playfair_Display, Great_Vibes } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  scriptTitle: string;
  subtitle: string;
  taglineLeft: string;
  taglineRight: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
}

export interface CollectionCard {
  id: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow: "IMPRESSION",
    title: "Elegance",
    scriptTitle: "in Every Thread",
    subtitle:
      "Curated Pakistani designer pret & luxury unstitched ensembles.",
    taglineLeft: "Dress Better",
    taglineRight: "Feel Better",
    ctaLabel: "SHOP THE COLLECTION",
    ctaHref: "/shop",
    image:
      "https://uae.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Library-Sites-KhaadiSharedLibrary/default/dw537caa60/14-6-23-mastani-homepage-category-banner-986x770.jpg",
  },
  {
    id: "slide-2",
    eyebrow: "IMPRESSION",
    title: "Timeless",
    scriptTitle: "Festive Grace",
    subtitle:
      "Hand-finished chiffons, luminous silks & signature festive cuts.",
    taglineLeft: "Luxury Pret",
    taglineRight: "Unstitched",
    ctaLabel: "EXPLORE FESTIVE EDIT",
    ctaHref: "/shop?category=festive",
    image:
      "https://cdn.shopify.com/s/files/1/1592/0041/files/9_f049ab50-4d04-4449-ba8d-68763b04b9c5.jpg?v=1697716134&width=2000",
  },
  {
    id: "slide-3",
    eyebrow: "IMPRESSION",
    title: "Signature",
    scriptTitle: "Royal Craft",
    subtitle:
      "Authentic seasonal drops from Pakistan's most celebrated labels.",
    taglineLeft: "New Arrivals",
    taglineRight: "Top Labels",
    ctaLabel: "VIEW NEW ARRIVALS",
    ctaHref: "/shop?category=new-arrivals",
    image:
      "https://sanaullastore.com/cdn/shop/files/maria-b-embroidered-suits-unstitched-3-piece-mb25vl-d-4a-luxury-collection_2.jpg?v=1756384550&width=2000",
  },
];

const DEFAULT_COLLECTIONS: CollectionCard[] = [
  {
    id: "unstitched",
    title: "UNSTITCHED",
    ctaLabel: "SHOP NOW",
    href: "/shop?category=unstitched",
    image:
      "https://sanaullastore.com/cdn/shop/files/maria-b-embroidered-suits-unstitched-3-piece-mb25vl-d-4a-luxury-collection_2.jpg?v=1756384550&width=2000",
  },
  {
    id: "ready-to-wear",
    title: "READY TO WEAR",
    ctaLabel: "SHOP NOW",
    href: "/shop?category=ready-to-wear",
    image:
      "https://uae.khaadi.com/dw/image/v2/BJTG_PRD/on/demandware.static/-/Library-Sites-KhaadiSharedLibrary/default/dw537caa60/14-6-23-mastani-homepage-category-banner-986x770.jpg",
  },
  {
    id: "festive-edit",
    title: "FESTIVE EDIT",
    ctaLabel: "SHOP NOW",
    href: "/shop?category=festive",
    image:
      "https://cdn.shopify.com/s/files/1/1592/0041/files/9_f049ab50-4d04-4449-ba8d-68763b04b9c5.jpg?v=1697716134&width=2000",
  },
];

const BRAND_STRIP = [
  {
    name: "Khaadi",
    href: "/shop?brand=khaadi",
    style: "font-serif font-semibold tracking-wide text-lg sm:text-xl",
  },
  {
    name: "SAPPHIRE",
    href: "/shop?brand=sapphire",
    style: "font-sans font-medium tracking-[0.2em] text-xs sm:text-sm",
  },
  {
    name: "GulAhmed",
    href: "/shop?brand=gul-ahmed",
    style: "font-sans font-bold tracking-tight text-sm sm:text-base",
  },
  {
    name: "MARIA.B.",
    href: "/shop?brand=maria-b",
    style: "font-serif font-medium tracking-[0.16em] text-xs sm:text-sm",
  },
  {
    name: "SANA SAFINAZ",
    href: "/shop?brand=sana-safinaz",
    style: "font-serif tracking-[0.12em] text-[10px] sm:text-xs",
  },
  {
    name: "LIMELIGHT",
    href: "/shop?brand=limelight",
    style:
      "font-sans font-light tracking-[0.2em] text-xs sm:text-sm text-[#4A7C7E]",
  },
  {
    name: "nishatlinen",
    href: "/shop?brand=nishat-linen",
    style: "font-sans font-bold tracking-tight text-sm sm:text-base",
  },
];

const TRUST_FEATURES = [
  {
    id: "authentic",
    title: "Authentic Designer Fashion",
    description:
      "Discover carefully curated collections from Pakistan's leading fashion labels.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-6 w-6"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M12 2.8 14.5 8l5.7.8-4.1 4 .97 5.7L12 15.8l-5.07 2.7.97-5.7-4.1-4L9.5 8 12 2.8Z" />
        <path d="m9.2 11.8 1.8 1.8 3.8-3.8" />
      </svg>
    ),
  },
  {
    id: "delivery",
    title: "Nationwide Delivery",
    description:
      "Your favourite styles delivered safely to your doorstep across Pakistan.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-6 w-6"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M3 6h11v11H3z" />
        <path d="M14 10h4l3 3v4h-7z" />
        <circle cx="7.5" cy="18" r="2" />
        <circle cx="17.5" cy="18" r="2" />
        <path d="M6 9h5M6 12h3" />
      </svg>
    ),
  },
  {
    id: "cod",
    title: "Cash on Delivery",
    description:
      "Shop with confidence and conveniently pay when your order arrives.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-6 w-6"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 9h18" />
        <circle cx="12" cy="14" r="2.5" />
        <path d="M6.5 14h.01M17.5 14h.01" />
      </svg>
    ),
  },
];

export default function HeroSection({
  slides = DEFAULT_SLIDES,
  images,
  collections = DEFAULT_COLLECTIONS,
}: {
  slides?: HeroSlide[];
  images?: string[];
  collections?: CollectionCard[];
}) {
  const items: HeroSlide[] = images?.length
    ? DEFAULT_SLIDES.map((slide, index) => ({
        ...slide,
        image: images[index % images.length],
      }))
    : slides;

  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const activeIndex = items.length ? active % items.length : 0;

  // BRAND SCROLLER
  const brandScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateBrandScroll = useCallback(() => {
    const el = brandScrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 5);
    setCanScrollRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - 5
    );
  }, []);

  const scrollBrands = useCallback(
    (direction: "left" | "right") => {
      const el = brandScrollRef.current;
      if (!el) return;

      el.scrollBy({
        left: direction === "left" ? -250 : 250,
        behavior: "smooth",
      });

      window.setTimeout(updateBrandScroll, 350);
    },
    [updateBrandScroll]
  );

  useEffect(() => {
    const el = brandScrollRef.current;
    if (!el) return;

    updateBrandScroll();

    const resizeObserver = new ResizeObserver(() => {
      updateBrandScroll();
    });

    resizeObserver.observe(el);

    if (el.firstElementChild) {
      resizeObserver.observe(el.firstElementChild);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [updateBrandScroll]);

  const next = useCallback(() => {
    setActive((current) => (current + 1) % items.length);
  }, [items.length]);

  const previous = useCallback(() => {
    setActive(
      (current) => (current - 1 + items.length) % items.length
    );
  }, [items.length]);

  const goToSlide = useCallback((index: number) => {
    setActive(index);
  }, []);

  useEffect(() => {
    setActive((current) =>
      items.length ? current % items.length : 0
    );
  }, [items.length]);

  useEffect(() => {
    if (items.length <= 1 || isPaused) return;

    const interval = window.setInterval(next, 6000);

    return () => window.clearInterval(interval);
  }, [items.length, isPaused, next]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLElement>
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
  };

  if (!items.length) return null;

  const current = items[activeIndex];

  return (
    <div className="w-full">
      {/* ================= HERO SECTION ================= */}
      <section
        aria-label="IMPRESSION Featured Collection"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (
            !event.currentTarget.contains(
              event.relatedTarget as Node | null
            )
          ) {
            setIsPaused(false);
          }
        }}
        onTouchStart={(event) => {
          touchStartX.current =
            event.touches[0]?.clientX ?? null;
          setIsPaused(true);
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current !== null) {
            const delta =
              (event.changedTouches[0]?.clientX ??
                touchStartX.current) - touchStartX.current;

            if (Math.abs(delta) > 45) {
              if (delta < 0) next();
              else previous();
            }
          }

          touchStartX.current = null;
          setIsPaused(false);
        }}
        className="
          group relative isolate
          h-[620px] w-full
          overflow-hidden
          bg-[#110B07]
          text-white
          outline-none
          select-none
          sm:h-[650px]
          md:h-[500px]
          lg:h-[560px]
          xl:h-[610px]
        "
      >
        {/* BACKGROUND AMBIENT GLOW */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -left-40 top-1/2
            h-[500px] w-[500px]
            -translate-y-1/2
            rounded-full
            bg-[#C89D5A]/10
            blur-[140px]
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            bottom-[-180px] left-[15%]
            h-[320px] w-[320px]
            rounded-full
            bg-[#8D572B]/10
            blur-[120px]
          "
        />

        {/* RIGHT IMAGE STAGE */}
        <div
          className="
            absolute inset-0
            right-0
            w-full
            md:left-auto
            md:w-[54%]
            lg:w-[54%]
          "
        >
          {items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <div
                key={item.id}
                aria-hidden={!isActive}
                className={`
                  absolute inset-0
                  overflow-hidden
                  transition-opacity
                  duration-[1200ms]
                  ease-in-out
                  ${
                    isActive
                      ? "z-[1] opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }
                `}
              >
                <Image
                  src={item.image}
                  alt={`${item.eyebrow} - ${item.title} ${item.scriptTitle}`}
                  fill
                  priority={index === 0}
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 54vw"
                  draggable={false}
                  className={`
                    object-cover
                    object-[center_20%]
                    transition-transform
                    duration-[7500ms]
                    ease-out
                    ${isActive ? "scale-[1.045]" : "scale-100"}
                  `}
                />
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="
              absolute inset-y-0 left-0
              hidden w-[220px]
              bg-gradient-to-r
              from-[#110B07]
              via-[#110B07]/85
              to-transparent
              md:block
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-0 hidden
              bg-gradient-to-b
              from-[#110B07]/20
              via-transparent
              to-[#110B07]/35
              md:block
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-gradient-to-b
              from-[#110B07]/10
              via-transparent
              via-[35%]
              to-[#110B07]
              md:hidden
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute inset-0
              bg-gradient-to-t
              from-[#110B07]/80
              via-transparent
              to-transparent
              md:hidden
            "
          />
        </div>

        {/* LEFT EDITORIAL CONTENT */}
        <div
          className="
            relative z-10
            mx-auto flex h-full
            max-w-[1440px]
            items-end
            justify-center
            px-5 pb-14
            sm:px-10
            md:items-center
            md:justify-start
            md:pb-0
            lg:px-16
            xl:px-20
          "
        >
          <div
            key={current.id}
            className="
              flex w-full
              flex-col
              items-center
              text-center
              animate-[heroFade_800ms_ease-out_both]
              md:w-[46%]
              md:items-center
              lg:w-[46%]
            "
          >
            <div className="mb-4 flex items-center justify-center gap-3 sm:mb-5">
              <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#DFB976] sm:w-14" />

              <svg
                width="25"
                height="20"
                viewBox="0 0 26 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 text-[#DFB976]"
                aria-hidden="true"
              >
                <path
                  d="M13 1C14.1 4.8 16.2 7.2 19 8.2C16.2 8.9 14.4 10.6 13 13.8C11.6 10.6 9.8 8.9 7 8.2C9.8 7.2 11.9 4.8 13 1Z"
                  fill="currentColor"
                />
                <circle cx="4" cy="10" r="1.4" fill="currentColor" />
                <circle cx="22" cy="10" r="1.4" fill="currentColor" />
                <path
                  d="M9 15.2C11 17 15 17 17 15.2"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>

              <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#DFB976] sm:w-14" />
            </div>

            <p
              className={`
                ${playfair.className}
                mb-3
                text-[10px]
                font-medium
                uppercase
                tracking-[0.38em]
                text-[#E9C988]
                sm:text-xs
                md:text-sm
              `}
            >
              {current.eyebrow}
            </p>

            <h1 className="flex flex-col items-center">
              <span
                className={`
                  ${playfair.className}
                  text-[46px]
                  leading-[0.98]
                  font-normal
                  tracking-[-0.035em]
                  text-white
                  sm:text-[58px]
                  md:text-[60px]
                  lg:text-[72px]
                  xl:text-[80px]
                `}
              >
                {current.title}
              </span>

              <span
                className={`
                  ${greatVibes.className}
                  -mt-1
                  whitespace-nowrap
                  text-[45px]
                  leading-[1.15]
                  text-[#E3BE78]
                  sm:text-[57px]
                  md:text-[55px]
                  lg:text-[66px]
                  xl:text-[73px]
                `}
              >
                {current.scriptTitle}
              </span>
            </h1>

            <div className="mt-4 flex items-center gap-2">
              <span className="h-px w-5 bg-[#DFB976]/50" />
              <span className="h-1 w-1 rounded-full bg-[#DFB976]" />
              <span className="h-px w-5 bg-[#DFB976]/50" />
            </div>

            <p
              className="
                mt-4
                max-w-[340px]
                px-2
                text-xs
                leading-[1.9]
                tracking-[0.025em]
                text-white/75
                sm:text-sm
                md:max-w-[350px]
              "
            >
              {current.subtitle}
            </p>

            <div
              className={`
                ${playfair.className}
                mt-5
                flex
                items-center
                justify-center
                gap-3
                text-[11px]
                tracking-[0.12em]
                text-white/90
                sm:text-sm
              `}
            >
              <span>{current.taglineLeft}</span>
              <span className="h-1 w-1 rounded-full bg-[#E3BE78]" />
              <span>{current.taglineRight}</span>
            </div>

            <div className="mt-7 sm:mt-8">
              <Link
                href={current.ctaHref}
                className="
                  group/cta
                  inline-flex
                  items-center
                  justify-center
                  gap-4
                  border
                  border-[#DFB976]
                  bg-[#18100A]/70
                  px-7
                  py-3.5
                  text-[10px]
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-[#E9C988]
                  backdrop-blur-sm
                  transition-all
                  duration-500
                  hover:bg-[#DFB976]
                  hover:text-[#140D08]
                  hover:shadow-[0_0_30px_rgba(223,185,118,0.22)]
                  sm:px-9
                  sm:py-4
                  sm:text-xs
                "
              >
                <span>{current.ctaLabel}</span>

                <span
                  aria-hidden="true"
                  className="
                    text-base
                    transition-transform
                    duration-300
                    group-hover/cta:translate-x-1
                  "
                >
                  →
                </span>
              </Link>
            </div>

            <p className="mt-5 text-[9px] uppercase tracking-[0.3em] text-white/45">
              A celebration of timeless style
            </p>
          </div>
        </div>

        {/* SLIDER ARROWS */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={previous}
              aria-label="Previous slide"
              className="
                absolute left-3 top-1/2 z-20
                hidden h-10 w-10
                -translate-y-1/2
                items-center justify-center
                rounded-full
                border border-white/30
                bg-black/20
                text-white
                backdrop-blur-md
                transition-all duration-300
                hover:border-[#DFB976]
                hover:bg-[#DFB976]
                hover:text-[#140D08]
                sm:flex
                md:left-5
              "
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="
                absolute right-3 top-1/2 z-20
                hidden h-10 w-10
                -translate-y-1/2
                items-center justify-center
                rounded-full
                border border-white/30
                bg-black/20
                text-white
                backdrop-blur-md
                transition-all duration-300
                hover:border-[#DFB976]
                hover:bg-[#DFB976]
                hover:text-[#140D08]
                sm:flex
                md:right-5
              "
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* SLIDE INDICATORS */}
        {items.length > 1 && (
          <div
            role="group"
            aria-label="Choose featured slide"
            className="
              absolute bottom-5 left-1/2 z-20
              flex -translate-x-1/2
              items-center gap-3
            "
          >
            {items.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goToSlide(index)}
                  className="
                    group/dot
                    flex h-5
                    items-center
                    justify-center
                    cursor-pointer
                  "
                >
                  <span
                    className={`
                      block h-[3px]
                      rounded-full
                      transition-all
                      duration-500
                      ${
                        isActive
                          ? "w-9 bg-[#DFB976]"
                          : "w-4 bg-white/45 group-hover/dot:bg-white"
                      }
                    `}
                  />
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* ================= BRAND STRIP ================= */}
      <section
        aria-label="Featured Pakistani fashion brands"
        className="w-full border-y border-[#DED4C5] bg-[#FAF7F2] text-[#1D1815]"
      >
        <div className="mx-auto flex max-w-[1440px] items-center gap-2 px-3 py-4 sm:gap-4 sm:px-8 lg:px-14">
          <button
            type="button"
            onClick={() => scrollBrands("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll brands left"
            className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-full border border-[#76502B]
              bg-[#76502B] text-white
              shadow-md transition-all duration-300
              hover:bg-[#4E321B] hover:border-[#4E321B]
              hover:shadow-lg
              disabled:cursor-not-allowed disabled:opacity-40
              sm:h-11 sm:w-11
            "
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div
            ref={brandScrollRef}
            onScroll={updateBrandScroll}
            className="
              min-w-0 flex-1 overflow-x-auto
              overscroll-x-contain scroll-smooth
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
            "
          >
            <div className="flex w-max min-w-full items-center divide-x divide-[#DCD4C8]">
              {BRAND_STRIP.map((brand) => (
                <Link
                  key={brand.name}
                  href={brand.href}
                  className={`
                    flex shrink-0 items-center justify-center
                    whitespace-nowrap px-6 py-2
                    text-[#29231E]
                    transition-colors duration-300
                    hover:text-[#A77C43]
                    sm:px-9 lg:px-12
                    ${brand.style}
                  `}
                >
                  {brand.name}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollBrands("right")}
            disabled={!canScrollRight}
            aria-label="Scroll brands right"
            className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-full border border-[#76502B]
              bg-[#76502B] text-white
              shadow-md transition-all duration-300
              hover:bg-[#4E321B] hover:border-[#4E321B]
              hover:shadow-lg
              disabled:cursor-not-allowed disabled:opacity-40
              sm:h-11 sm:w-11
            "
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ================= OUR COLLECTIONS ================= */}
      <section
        aria-label="Our Collections"
        className="w-full bg-[#FAF7F2] px-3 py-6 sm:px-8 sm:py-10 lg:px-14 lg:py-12"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-5 flex items-center justify-center gap-3 sm:mb-8 sm:gap-5">
            <span className="h-px flex-1 max-w-[90px] bg-[#D8CFC2] sm:max-w-[140px]" />

            <h2
              className={`
                ${playfair.className}
                text-center text-xs font-medium uppercase
                tracking-[0.26em] text-[#3A2F28]
                sm:text-sm md:text-base
              `}
            >
              OUR COLLECTIONS
            </h2>

            <span className="h-px flex-1 max-w-[90px] bg-[#D8CFC2] sm:max-w-[140px]" />
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-5 lg:gap-7">
            {collections.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="
                  group/card relative block
                  aspect-[3/4] w-full
                  overflow-hidden rounded-xl
                  bg-[#1D1612]
                  shadow-sm transition-shadow duration-300
                  hover:shadow-xl
                  sm:aspect-[4/5] sm:rounded-2xl
                "
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 33vw, 33vw"
                  className="
                    object-cover object-top
                    transition-transform duration-700 ease-out
                    group-hover/card:scale-105
                  "
                />

                <div
                  aria-hidden="true"
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-[#140D09]/90
                    via-[#140D09]/25
                    to-transparent
                  "
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col items-center px-2 pb-3 text-center sm:px-4 sm:pb-6">
                  <h3
                    className={`
                      ${playfair.className}
                      text-[11px] font-medium uppercase
                      tracking-[0.08em] text-white
                      sm:text-base sm:tracking-[0.12em]
                      lg:text-xl
                    `}
                  >
                    {card.title}
                  </h3>

                  <span
                    className="
                      mt-1 inline-flex items-center gap-1
                      text-[9px] font-medium uppercase
                      tracking-[0.14em] text-[#F2E3C6]
                      transition-colors duration-300
                      group-hover/card:text-[#DFB976]
                      sm:mt-2 sm:gap-1.5 sm:text-xs
                    "
                  >
                    <span>{card.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/card:translate-x-1"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PREMIUM SERVICE FEATURES ================= */}
      <section
        aria-label="IMPRESSION Shopping Benefits"
        className="w-full border-t border-[#E9E0D5] bg-[#F7F3ED] px-4 py-9 sm:px-8 sm:py-12 lg:px-14 lg:py-14"
      >
        <div className="mx-auto max-w-[1440px]">
          {/* SECTION INTRO */}
          <div className="mb-7 text-center sm:mb-9">
            <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.32em] text-[#A17B50] sm:text-[10px]">
              THE IMPRESSION PROMISE
            </p>

            <h2
              className={`
                ${playfair.className}
                text-xl font-medium tracking-wide text-[#30251E]
                sm:text-2xl lg:text-3xl
              `}
            >
              An Experience Worth Shopping For
            </h2>

            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#81776E] sm:text-sm">
              Thoughtfully selected fashion, convenient shopping and service you can trust.
            </p>
          </div>

          {/* RESPONSIVE FEATURE GRID — 3 BALANCED CARDS */}
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
            {TRUST_FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="
                  group relative flex min-w-0
                  flex-col items-center
                  rounded-xl border border-[#E8DED1]
                  bg-[#FFFEFC]
                  px-5 py-6 text-center
                  shadow-[0_3px_14px_rgba(53,37,22,0.025)]
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-[#B99A78]
                  hover:shadow-[0_12px_28px_rgba(53,37,22,0.07)]
                  sm:rounded-2xl sm:px-6 sm:py-8
                "
              >
                {/* ICON */}
                <div
                  className="
                    mb-4 flex h-12 w-12 shrink-0
                    items-center justify-center
                    rounded-full border border-[#E9D9C5]
                    bg-[#F9F3EA] text-[#98744C]
                    transition-all duration-300
                    group-hover:border-[#98744C]
                    group-hover:bg-[#98744C]
                    group-hover:text-white
                    sm:mb-5 sm:h-14 sm:w-14
                  "
                >
                  {feature.icon}
                </div>

                {/* TITLE */}
                <h3
                  className={`
                    ${playfair.className}
                    text-base font-semibold
                    leading-snug text-[#352920]
                    lg:text-[17px]
                  `}
                >
                  {feature.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-2.5 max-w-[260px] text-xs leading-[1.8] text-[#81776E] sm:text-[13px]">
                  {feature.description}
                </p>

                {/* BOTTOM DECORATION */}
                <span className="mt-5 h-px w-8 bg-[#C7A77D] transition-all duration-300 group-hover:w-14" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ANIMATIONS ================= */}
      <style jsx>{`
        @keyframes heroFade {
          from {
            opacity: 0;
            transform: translateY(18px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          :global(.animate-\\[heroFade_800ms_ease-out_both\\]) {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}