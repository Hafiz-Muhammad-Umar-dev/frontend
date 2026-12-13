
import Link from "next/link";

const SHOP_LINKS = [
  { label: "All Collections", href: "/shop" },
  { label: "Pret Collection", href: "/shop?category=pret" },
  { label: "Festive Wear", href: "/shop?category=festive" },
  { label: "Formal Wear", href: "/shop?category=formal" },
];

const CUSTOMER_LINKS = [
  { label: "Shipping Information", href: "/shipping" },
  { label: "Returns & Exchanges", href: "/returns" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const SOCIAL_LINKS = [
  {
    label: "Instagram",
    handle: "@impression.fashion1",
    href: "https://www.instagram.com/impression.fashion1/",
    icon: "◎",
  },
  {
    label: "TikTok",
    handle: "@impression.fashion",
    href: "https://www.tiktok.com/@impression.fashion",
    icon: "♪",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#142532] text-[#F4F3EF]">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-[#B9C9D6]/10" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full border border-[#B9C9D6]/10" />

      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

        {/* Top brand section */}
        <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-2 lg:items-center lg:py-20">

          <div>
            <span className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#AFC4D2]">
              <span className="h-px w-8 bg-[#AFC4D2]" />
              The Art of Dressing Well
            </span>

            <h2 className="mt-6 max-w-xl font-serif text-4xl leading-[1.15] tracking-tight text-[#F7F6F2] sm:text-5xl lg:text-6xl">
              Your style.
              <br />
              <span className="italic text-[#AFC4D2]">
                Your impression.
              </span>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#D1D9DF]/65">
              Discover a world of elegant Pakistani fashion.
              Explore thoughtfully curated collections that
              celebrate individuality, confidence and timeless style.
            </p>
          </div>

          {/* Social section */}
          <div className="lg:justify-self-end lg:w-full lg:max-w-md">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#AFC4D2]">
              Follow Our Journey
            </p>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#D1D9DF]/60">
              Get inspired by our latest collections, fashion
              trends and exclusive updates.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/15 bg-white/[0.035] p-4 transition-all duration-300 hover:border-[#AFC4D2]/60 hover:bg-white/[0.08]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#AFC4D2]/30 text-xl text-[#AFC4D2] transition-colors group-hover:bg-[#AFC4D2] group-hover:text-[#142532]">
                      {social.icon}
                    </span>

                    <div>
                      <p className="text-sm font-medium text-white">
                        {social.label}
                      </p>
                      <p className="mt-1 text-[10px] text-white/45">
                        {social.handle}
                      </p>
                    </div>
                  </div>

                  <span className="text-lg text-[#AFC4D2] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main footer columns */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <h3 className="font-serif text-3xl tracking-[0.18em] text-white">
                IMPRESSION
              </h3>
            </Link>

            <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.32em] text-[#AFC4D2]">
              Fashion With An Identity
            </p>

            <p className="mt-6 max-w-xs text-sm leading-7 text-[#D1D9DF]/55">
              Bringing together style, sophistication and
              contemporary Pakistani fashion for every occasion.
            </p>

            <Link
              href="/shop"
              className="mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#AFC4D2] transition-colors hover:text-white"
            >
              Discover Collection
              <span className="text-base">→</span>
            </Link>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Explore
            </h3>

            <ul className="space-y-4">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#D1D9DF]/55 transition-all duration-300 hover:translate-x-1 hover:text-[#AFC4D2]"
                  >
                    <span className="h-px w-0 bg-[#AFC4D2] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer care */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Customer Care
            </h3>

            <ul className="space-y-4">
              {CUSTOMER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-[#D1D9DF]/55 transition-all duration-300 hover:translate-x-1 hover:text-[#AFC4D2]"
                  >
                    <span className="h-px w-0 bg-[#AFC4D2] transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-xs font-semibold uppercase tracking-[0.2em] text-white">
              Get In Touch
            </h3>

            <div className="space-y-6">

              <div>
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#AFC4D2]/70">
                  Email Address
                </p>

                <a
                  href="mailto:impressionfashionofficial@gmail.com"
                  className="break-all text-sm leading-6 text-[#D1D9DF]/70 transition-colors hover:text-[#AFC4D2]"
                >
                  impressionfashionofficial@gmail.com
                </a>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#AFC4D2]/70">
                  Phone Number
                </p>

                <a
                  href="tel:0562861355"
                  className="text-sm text-[#D1D9DF]/70 transition-colors hover:text-[#AFC4D2]"
                >
                  0562861355
                </a>
              </div>

              <div>
                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#AFC4D2]/70">
                  Our Location
                </p>

                <p className="text-sm text-[#D1D9DF]/70">
                  Karachi, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Service highlights */}
        <div className="grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          <div className="flex items-center gap-4 py-7 sm:justify-center sm:px-4">
            <span className="text-2xl text-[#AFC4D2]">✧</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Nationwide Delivery
              </p>
              <p className="mt-1 text-xs text-[#D1D9DF]/45">
                Across Pakistan
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-7 sm:justify-center sm:px-4">
            <span className="text-2xl text-[#AFC4D2]">◇</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Cash On Delivery
              </p>
              <p className="mt-1 text-xs text-[#D1D9DF]/45">
                Convenient payment
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 py-7 sm:justify-center sm:px-4">
            <span className="text-2xl text-[#AFC4D2]">↻</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-white">
                Easy Exchange
              </p>
              <p className="mt-1 text-xs text-[#D1D9DF]/45">
                Customer satisfaction
              </p>
            </div>
          </div>
        </div>

        {/* Oversized brand wordmark */}
        <div className="overflow-hidden py-12 sm:py-16">
          <p className="select-none whitespace-nowrap text-center font-serif text-[15vw] leading-none tracking-[0.08em] text-white/[0.045]">
            IMPRESSION
          </p>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#D1D9DF]/45">
            © {new Date().getFullYear()} IMPRESSION. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-[#D1D9DF]/45 transition-colors hover:text-[#AFC4D2]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="text-xs text-[#D1D9DF]/45 transition-colors hover:text-[#AFC4D2]"
            >
              Terms & Conditions
            </Link>
          </div>

          <p className="font-serif text-sm italic tracking-wide text-[#AFC4D2]">
            Designed for your impression.
          </p>
        </div>

      </div>
    </footer>
  );
}
