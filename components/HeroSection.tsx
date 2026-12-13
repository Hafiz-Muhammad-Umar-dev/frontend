
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const IMAGES = [
  "/images/product-1.jpeg",
  "/images/product-2.jpeg",
  "/images/product-3.jpeg",
];
const SLIDE_DURATION = 6500;

const SLIDE_CONTENT = [
  {
    eyebrow: "THE ART OF DRESSING WELL",
    title: "Elegance is",
    highlight: "an attitude.",
    description:
      "Discover Pakistan's finest fashion labels, thoughtfully brought together in one destination.",
    collection: "01 / NEW SEASON",
  },
  {
    eyebrow: "TIMELESS BY DESIGN",
    title: "Wear your",
    highlight: "own story.",
    description:
      "From everyday essentials to statement ensembles, find pieces that feel unmistakably you.",
    collection: "02 / SIGNATURE STYLE",
  },
  {
    eyebrow: "CELEBRATE EVERY MOMENT",
    title: "Made for",
    highlight: "the moments.",
    description:
      "Explore beautiful collections and discover something extraordinary for every occasion.",
    collection: "03 / FESTIVE EDIT",
  },
];

export default function HeroSection({
  images = IMAGES,
}: {
  images?: string[];
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const n = images.length;

  useEffect(() => {
    if (paused || n <= 1) return;

    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % n);
    }, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [paused, n]);

  if (!n) return null;

  const content = SLIDE_CONTENT[active % SLIDE_CONTENT.length];

  const previous = () =>
    setActive((prev) => (prev - 1 + n) % n);

  const next = () =>
    setActive((prev) => (prev + 1) % n);

  return (
    <section
      className="relative isolate min-h-[680px] h-[calc(100svh-80px)] max-h-[900px] overflow-hidden bg-[#28211D] text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* BACKGROUND SLIDES */}

      {images.map((src, i) => (
        <div
          key={`${src}-${i}`}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
            active === i ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`IMPRESSION luxury fashion collection ${i + 1}`}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover object-center transition-transform duration-[8000ms] ease-out ${
              active === i ? "scale-110" : "scale-100"
            }`}
          />
        </div>
      ))}

      {/* CINEMATIC OVERLAYS */}

      <div className="absolute inset-0 bg-gradient-to-r from-[#17120F]/85 via-[#17120F]/50 to-[#17120F]/5" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#17120F]/65 via-transparent to-black/15" />

      {/* TOP EDITORIAL LABEL */}

      {/* MAIN CONTENT */}

      <div className="relative z-10 h-full max-w-[1600px] mx-auto px-6 sm:px-12 lg:px-20 flex items-center">
        <div
          key={active}
          className="max-w-[850px] pt-10"
        >
          <p className="hero-reveal flex items-center gap-4 mb-7 text-[#E4C79E] text-[10px] sm:text-xs tracking-[0.35em] uppercase">
            <span className="w-9 h-px bg-[#D9B98B]" />
            {content.eyebrow}
          </p>

          <h1
            className="hero-reveal font-serif text-[58px] sm:text-[82px] lg:text-[112px] xl:text-[124px] leading-[0.98] tracking-[-0.055em]"
            style={{ animationDelay: "150ms" }}
          >
            {content.title}
            <span className="block italic text-[#E4C79E] font-normal mt-2">
              {content.highlight}
            </span>
          </h1>

          <p
            className="hero-reveal mt-8 max-w-[470px] text-sm sm:text-base leading-[2] text-white/75 font-light"
            style={{ animationDelay: "300ms" }}
          >
            {content.description}
          </p>

          {/* ACTIONS */}

          <div
            className="hero-reveal flex flex-wrap items-center gap-5 mt-10"
            style={{ animationDelay: "450ms" }}
          >
            <Link
              href="/shop"
              className="group relative overflow-hidden inline-flex items-center justify-center gap-8 bg-[#E6D2B5] text-[#30241C] px-8 sm:px-10 py-[19px] text-[10px] sm:text-xs tracking-[0.18em] uppercase font-semibold transition-all duration-300 hover:bg-white"
            >
              <span>Explore Collection</span>
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </Link>

            <Link
              href="/shop?category=festive"
              className="group inline-flex items-center gap-3 text-[10px] sm:text-xs tracking-[0.18em] uppercase border-b border-white/50 pb-2 hover:border-[#E6D2B5] hover:text-[#E6D2B5] transition-all"
            >
              Discover Festive Edit
              <span className="transition-transform group-hover:translate-x-1">
                ↗
              </span>
            </Link>
          </div>
{/* 
          <p
            className="hero-reveal mt-14 text-[9px] tracking-[0.3em] text-white/45 uppercase"
            style={{ animationDelay: "600ms" }}
          >
            Curated fashion. Timeless expression.
          </p> */}
        </div>
      </div>

      {/* BOTTOM SLIDER CONTROLS */}

      <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 lg:left-20 right-6 sm:right-12 lg:right-20 z-20 flex items-end justify-between">
        <div className="flex items-center gap-5 sm:gap-7">
          <span className="font-serif text-3xl text-[#E6D2B5]">
            0{active + 1}
          </span>

          <div className="flex gap-2 items-center">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={active === i}
                className={`relative h-[2px] transition-all duration-500 ${
                  active === i
                    ? "w-12 sm:w-16 bg-[#E6D2B5]"
                    : "w-5 sm:w-8 bg-white/35 hover:bg-white"
                }`}
              />
            ))}
          </div>

          <span className="hidden sm:block text-[9px] tracking-[0.25em] text-white/50 uppercase">
            {content.collection}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={previous}
            aria-label="Previous slide"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/35 flex items-center justify-center text-lg hover:bg-[#E6D2B5] hover:text-[#30241C] hover:border-[#E6D2B5] transition-all duration-300"
          >
            ←
          </button>

          <button
            onClick={next}
            aria-label="Next slide"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/35 flex items-center justify-center text-lg hover:bg-[#E6D2B5] hover:text-[#30241C] hover:border-[#E6D2B5] transition-all duration-300"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
