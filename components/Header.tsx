
"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "./StoreProvider";

const NAV = [
  { href: "/shop", label: "Shop All" },
  { href: "/brands", label: "Brands" },
  { href: "/shop?category=luxury", label: "Luxury" },
  { href: "/shop?category=lawn", label: "Lawn" },
  { href: "/shop?category=unstitched", label: "Unstitched" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count, wishlist, setDrawerOpen } = useStore();
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FAF9F6] text-[#30251F] shadow-[0_2px_15px_rgba(48,37,31,0.04)]">

      {/* ANNOUNCEMENT BAR */}
      <div className="bg-[#30251F] px-3 py-2 text-center">
        <p className="text-[8px] font-medium uppercase tracking-[0.13em] text-[#E6D2B5] sm:text-[10px] sm:tracking-[0.2em]">
          Complimentary Delivery on Orders Above AED 150
          <span className="hidden md:inline">
            {" "} · Authentic Pakistani Designer Collections
          </span>
        </p>
      </div>

      {/* MAIN HEADER */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10 xl:px-14">

        <div className="relative flex h-[68px] items-center justify-between sm:h-[78px] lg:h-[96px]">

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            className="flex h-10 w-10 shrink-0 items-center justify-center lg:hidden"
          >
            <span className="relative flex h-5 w-6 flex-col justify-center">
              <span
                className={`absolute h-px w-6 bg-[#30251F] transition-all duration-300 ${
                  open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <span
                className={`absolute h-px w-6 bg-[#30251F] transition-all duration-300 ${
                  open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
                }`}
              />
            </span>
          </button>

          {/* DESKTOP NAVIGATION */}
          <nav
            className="hidden items-center gap-4 xl:gap-6 lg:flex"
            aria-label="Main navigation"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="editorial-link whitespace-nowrap py-3 text-[9px] font-medium uppercase tracking-[0.1em] text-[#51453B] transition-colors duration-300 hover:text-[#A47D57] xl:text-[10px] xl:tracking-[0.13em]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE SPACER */}
          <div className="w-10 shrink-0 lg:hidden" />

          {/* CENTER BRAND LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center whitespace-nowrap"
          >
            <span className="font-serif text-[19px] font-medium leading-none tracking-[0.13em] text-[#30251F] transition-colors hover:text-[#A47D57] min-[380px]:text-[23px] sm:text-[29px] lg:text-[31px] xl:text-[34px]">
              IMPRESSION
            </span>

            <span className="mt-1.5 hidden text-[7px] uppercase tracking-[0.38em] text-[#A47D57] sm:block">
              The Art of Dressing Well
            </span>
          </Link>

          {/* RIGHT ACTIONS */}
          <div className="ml-auto flex shrink-0 items-center gap-3 sm:gap-5 xl:gap-7">

            {/* WISHLIST */}
            <Link
              href="/wishlist"
              aria-label={`Wishlist, ${wishlist.length} items`}
              className="relative flex h-10 w-8 items-center justify-center text-[#51453B] transition-colors hover:text-[#A47D57] sm:w-auto sm:gap-2"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px]"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
              </svg>

              <span className="hidden text-[10px] uppercase tracking-[0.12em] xl:block">
                Wishlist
              </span>

              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#30251F] px-1 text-[9px] text-white sm:static sm:h-auto sm:min-w-0 sm:bg-transparent sm:p-0 sm:text-[#A47D57]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* SHOPPING BAG */}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                setDrawerOpen(true);
              }}
              aria-label={`Open shopping bag, ${count} items`}
              className="flex h-10 items-center gap-2 text-[#51453B] transition-colors hover:text-[#A47D57]"
            >
              <span className="relative">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="h-[21px] w-[21px] sm:h-[22px] sm:w-[22px]"
                  aria-hidden="true"
                >
                  <path d="M5 8h14l1 13H4L5 8Z" />
                  <path d="M9 9V6a3 3 0 0 1 6 0v3" />
                </svg>

                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#30251F] px-1 text-[9px] text-white">
                  {count}
                </span>
              </span>

              <span className="hidden text-[10px] uppercase tracking-[0.12em] xl:block">
                Shopping Bag
              </span>
            </button>
          </div>
        </div>

      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`grid overflow-hidden border-t border-[#E9E2D9] bg-[#FAF9F6] transition-all duration-300 ease-in-out lg:hidden ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] border-transparent opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav
          className="min-h-0 overflow-hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto max-w-[1600px] px-6 pb-6 pt-4 sm:px-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">

              {NAV.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  onClick={closeMenu}
                  className="group flex items-center justify-between border-b border-[#E9E2D9] py-4 text-[10px] font-medium uppercase tracking-[0.13em] text-[#51453B] transition-colors hover:text-[#A47D57] sm:text-[11px]"
                >
                  {item.label}
                  <span className="text-[#A47D57] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              ))}

            </div>

            {/* MOBILE MENU BOTTOM */}
            <div className="mt-5 flex items-center justify-between">
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#A47D57]">
                The Art of Dressing Well
              </p>

              <Link
                href="/brands"
                onClick={closeMenu}
                className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#30251F]"
              >
                Explore Brands →
              </Link>
            </div>
          </div>
        </nav>
      </div>

    </header>
  );
}
