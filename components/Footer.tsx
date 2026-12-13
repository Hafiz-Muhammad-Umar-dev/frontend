"use client";

import Link from "next/link";
import { useState } from "react";
import { Playfair_Display, Great_Vibes } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
});

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "All Collections", href: "/shop" },
  { label: "Pret Collection", href: "/shop?category=pret" },
  { label: "Festive Wear", href: "/shop?category=festive" },
  { label: "Formal Wear", href: "/shop?category=formal" },
];

const BRAND_LINKS = [
  { label: "Khaadi", href: "/shop?brand=khaadi" },
  { label: "Sapphire", href: "/shop?brand=sapphire" },
  { label: "Gul Ahmed", href: "/shop?brand=gul-ahmed" },
  { label: "Maria B.", href: "/shop?brand=maria-b" },
  { label: "Sana Safinaz & More", href: "/shop" },
];

const CUSTOMER_LINKS = [
  { label: "Shipping Information", href: "/shipping" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="w-full">
      {/* TOP CREAM SERVICE HIGHLIGHTS STRIP */}
      <div className="bg-[#FAF7F2] border-t border-[#E6DFD3] text-[#1A1410]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-6 sm:py-7">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-4">
            {/* Delivery - AED 25 */}
            <div className="flex items-center gap-3.5 sm:justify-center">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center text-[#1A1410]">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10 17h4V5H2v12h3" />
                  <path d="M14 9h4l4 4v4h-3" />
                  <circle cx="7.5" cy="17.5" r="2" />
                  <circle cx="17.5" cy="17.5" r="2" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#1A1410]">
                  UAE Delivery — AED 25
                </p>
                <p className="text-[11px] sm:text-xs text-[#6B6259]">
                  Fast &amp; reliable across UAE
                </p>
              </div>
            </div>

            {/* Secure Payments / COD */}
            <div className="flex items-center gap-3.5 sm:justify-center">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center text-[#1A1410]">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#1A1410]">
                  Cash on Delivery
                </p>
                <p className="text-[11px] sm:text-xs text-[#6B6259]">
                  &amp; Secure Payments
                </p>
              </div>
            </div>

            {/* 24/7 Support */}
            <div className="flex items-center gap-3.5 sm:justify-center">
              <div className="w-10 h-10 shrink-0 flex items-center justify-center text-[#1A1410]">
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                  <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                </svg>
              </div>
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#1A1410]">
                  24/7 Customer Support
                </p>
                <p className="text-[11px] sm:text-xs text-[#6B6259]">
                  We&apos;re Always Here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN OBSIDIAN & GOLD LUXURY FOOTER */}
      <div className="relative overflow-hidden bg-[#0B0908] text-white">
        {/* SUBTLE GOLD AMBIENT CORNERS */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-[#DFB976]/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#DFB976]/10 blur-[110px]"
        />

        {/* MAIN COLUMNS */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 sm:py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* BRAND & CONTACT (3 cols) */}
            <div className="lg:col-span-3 flex flex-col">
              <Link href="/" className="inline-block">
                <span
                  className={`${playfair.className} text-3xl sm:text-[34px] tracking-[0.12em] text-white`}
                >
                  IMPRESSION
                </span>
              </Link>
              <p
                className={`${greatVibes.className} text-2xl sm:text-[26px] text-[#E3BE78] mt-1`}
              >
                Dress Better. Feel Better.
              </p>

              {/* Contact Info */}
              <div className="mt-5 space-y-2 text-xs text-white/70">
                <p>
                  <span className="text-[#DFB976] uppercase tracking-wider text-[10px] mr-2">
                    Location:
                  </span>
                  UAE
                </p>
                <p>
                  <span className="text-[#DFB976] uppercase tracking-wider text-[10px] mr-2">
                    Phone:
                  </span>
                  <a
                    href="tel:0562861355"
                    className="hover:text-[#DFB976] transition-colors"
                  >
                    0562861355
                  </a>
                </p>
                <p className="break-all">
                  <span className="text-[#DFB976] uppercase tracking-wider text-[10px] mr-2">
                    Email:
                  </span>
                  <a
                    href="mailto:impressionfashionofficial@gmail.com"
                    className="hover:text-[#DFB976] transition-colors"
                  >
                    impressionfashionofficial@gmail.com
                  </a>
                </p>
              </div>

              {/* Social Icons */}
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/impression.fashion1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#DFB976] hover:bg-[#DFB976] hover:text-[#0B0908] transition-all"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                <a
                  href="https://www.tiktok.com/@impression.fashion"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/80 hover:border-[#DFB976] hover:bg-[#DFB976] hover:text-[#0B0908] transition-all"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.7a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.13z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* QUICK LINKS (2 cols) */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold tracking-wide text-white mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-white/65 hover:text-[#DFB976] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SHOP BY BRAND (2 cols) */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold tracking-wide text-white mb-4">
                Shop By Brand
              </h3>
              <ul className="space-y-2.5">
                {BRAND_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-white/65 hover:text-[#DFB976] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* CUSTOMER CARE (2 cols) */}
            <div className="lg:col-span-2">
              <h3 className="text-sm font-semibold tracking-wide text-white mb-4">
                Customer Care
              </h3>
              <ul className="space-y-2.5">
                {CUSTOMER_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-white/65 hover:text-[#DFB976] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* JOIN OUR NEWSLETTER (3 cols) */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold tracking-wide text-white mb-2">
                Join Our Newsletter
              </h3>
              <p className="text-xs text-white/60 mb-4 leading-relaxed">
                Get exclusive offers, festive drops &amp; new arrival updates.
              </p>

              {subscribed ? (
                <div className="rounded-md border border-[#DFB976]/40 bg-[#DFB976]/10 px-4 py-3 text-xs text-[#E8C98E]">
                  Thank you for subscribing to IMPRESSION!
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2 sm:gap-0"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email Address"
                    aria-label="Your Email Address"
                    className="flex-1 min-w-0 bg-white text-[#140D08] placeholder:text-[#7A7168] text-xs px-3.5 py-2.5 rounded-md sm:rounded-r-none outline-none focus:ring-2 focus:ring-[#DFB976]"
                  />
                  <button
                    type="submit"
                    className="bg-[#DFB976] hover:bg-[#EBD09B] text-[#140D08] font-semibold text-xs tracking-wider uppercase px-5 py-2.5 rounded-md sm:rounded-l-none transition-colors cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR */}
        <div className="relative z-10 border-t border-white/10">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <p className="text-[11px] sm:text-xs text-white/55">
              © {new Date().getFullYear()} IMPRESSION. All Rights Reserved.
            </p>
           <p className="text-[11px] sm:text-xs text-white/55">
  Crafted by{" "}
  <a
    href="https://umexolabs.vercel.app"
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-[#DFB976] transition-colors hover:text-white"
  >
    UmexoLabs
  </a>
</p>
          </div>
        </div>
      </div>
    </footer>
  );
}