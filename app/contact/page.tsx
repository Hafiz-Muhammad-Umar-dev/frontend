
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

const EMAIL = "impressionfashionofficial@gmail.com";
const PHONE = "0562861355";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = data.get("name");
    const email = data.get("email");
    const subject = data.get("subject");
    const message = data.get("message");

    const body = `
Name: ${name}
Customer Email: ${email}

Message:
${message}
    `;

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      String(subject)
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
    form.reset();
  };

  return (
    <main className="bg-[#FAF9F6] text-[#30251F] min-h-screen">

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#EDE6DC] px-6 py-20 sm:py-28">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#D8C5AD]/30 blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#A47D57] mb-5">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl">
            Let's Connect<span className="text-[#A47D57]">.</span>
          </h1>

          <p className="max-w-xl mx-auto mt-6 text-sm sm:text-base leading-8 text-[#796D62]">
            Have a question about an order, a product, or our collections?
            Our team is here to help make your shopping experience special.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="max-w-[1250px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20">

          {/* FORM */}
          <div className="bg-white border border-[#EAE5DE] p-6 sm:p-10 lg:p-12 shadow-sm">

            <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-3">
              SEND US A MESSAGE
            </p>

            <h2 className="font-serif text-3xl sm:text-4xl">
              How can we help?
            </h2>

            <p className="text-sm text-[#82776D] mt-3 mb-9 leading-7">
              Fill in the details below and send your inquiry directly to our team.
            </p>

            {submitted && (
              <div className="mb-6 bg-[#F1F5EE] border border-[#DCE8D6] p-4 text-sm text-[#42613D]">
                Your email app should open with your inquiry.
                Please press Send to complete your message.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label className="block text-xs tracking-wider mb-2 text-[#51453B]">
                  FULL NAME
                </label>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full bg-[#FAF9F6] border border-[#E4DDD4] px-4 py-4 text-sm outline-none focus:border-[#A47D57] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-wider mb-2 text-[#51453B]">
                  EMAIL ADDRESS
                </label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full bg-[#FAF9F6] border border-[#E4DDD4] px-4 py-4 text-sm outline-none focus:border-[#A47D57] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs tracking-wider mb-2 text-[#51453B]">
                  SUBJECT
                </label>
                <select
                  required
                  name="subject"
                  defaultValue=""
                  className="w-full bg-[#FAF9F6] border border-[#E4DDD4] px-4 py-4 text-sm outline-none focus:border-[#A47D57] transition-colors"
                >
                  <option value="" disabled>Select an inquiry</option>
                  <option value="Order Inquiry">Order Inquiry</option>
                  <option value="Product Information">Product Information</option>
                  <option value="Delivery Information">Delivery Information</option>
                  <option value="Return or Exchange">Return / Exchange</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs tracking-wider mb-2 text-[#51453B]">
                  YOUR MESSAGE
                </label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us how we can assist you..."
                  className="w-full resize-none bg-[#FAF9F6] border border-[#E4DDD4] px-4 py-4 text-sm outline-none focus:border-[#A47D57] transition-colors"
                />
              </div>

              <button
                type="submit"
                className="group w-full flex items-center justify-between bg-[#30251F] text-white px-7 py-5 text-[10px] tracking-[0.2em] uppercase hover:bg-[#A47D57] transition-colors"
              >
                <span>Send Your Inquiry</span>
                <span className="text-lg group-hover:translate-x-2 transition-transform">
                  →
                </span>
              </button>

              <p className="text-[11px] text-[#9A9086] text-center">
                Your default email application will open to send this message.
              </p>

            </form>
          </div>

          {/* CONTACT DETAILS */}
          <div className="flex flex-col justify-center">

            <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-4">
              CONTACT INFORMATION
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl leading-tight">
              We're just a message away.
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#82776D]">
              Whether you need help choosing an outfit or have a question
              about your purchase, get in touch with IMPRESSION.
            </p>

            <div className="mt-12 space-y-8">

              {/* EMAIL */}
              <a href={`mailto:${EMAIL}`} className="group flex gap-5 items-start">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#DCCDBB] flex items-center justify-center text-[#A47D57] text-xl group-hover:bg-[#30251F] group-hover:text-white transition-all">
                  ✉
                </div>
                <div>
                  <h3 className="font-serif text-xl">Email Us</h3>
                  <p className="mt-2 text-sm text-[#82776D] break-all">
                    {EMAIL}
                  </p>
                  <span className="inline-block mt-2 text-xs text-[#A47D57] underline">
                    Send an email ↗
                  </span>
                </div>
              </a>

              {/* PHONE */}
              <a href={`tel:${PHONE}`} className="group flex gap-5 items-start">
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#DCCDBB] flex items-center justify-center text-[#A47D57] text-xl group-hover:bg-[#30251F] group-hover:text-white transition-all">
                  ☎
                </div>
                <div>
                  <h3 className="font-serif text-xl">Call Us</h3>
                  <p className="mt-2 text-sm text-[#82776D]">
                    {PHONE}
                  </p>
                  <span className="inline-block mt-2 text-xs text-[#A47D57] underline">
                    Call IMPRESSION ↗
                  </span>
                </div>
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/impression.fashion1/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-5 items-start"
              >
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#DCCDBB] flex items-center justify-center text-[#A47D57] text-xl group-hover:bg-[#30251F] group-hover:text-white transition-all">
                  ◎
                </div>
                <div>
                  <h3 className="font-serif text-xl">Instagram</h3>
                  <p className="mt-2 text-sm text-[#82776D]">
                    @impression.fashion1
                  </p>
                  <span className="inline-block mt-2 text-xs text-[#A47D57] underline">
                    Follow our style ↗
                  </span>
                </div>
              </a>

              {/* TIKTOK */}
              <a
                href="https://www.tiktok.com/@impression.fashion"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-5 items-start"
              >
                <div className="w-12 h-12 shrink-0 rounded-full border border-[#DCCDBB] flex items-center justify-center text-[#A47D57] text-xl group-hover:bg-[#30251F] group-hover:text-white transition-all">
                  ♪
                </div>
                <div>
                  <h3 className="font-serif text-xl">TikTok</h3>
                  <p className="mt-2 text-sm text-[#82776D]">
                    @impression.fashion
                  </p>
                  <span className="inline-block mt-2 text-xs text-[#A47D57] underline">
                    Discover our videos ↗
                  </span>
                </div>
              </a>

            </div>

            <div className="mt-12 border-t border-[#E5DED5] pt-8">
              <p className="font-serif italic text-2xl text-[#A47D57]">
                IMPRESSION
              </p>
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#9A9086] mt-2">
                Discover your elegance.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#30251F] py-14 px-6 text-center">
        <p className="font-serif text-2xl sm:text-3xl text-[#E6D2B5]">
          Your style. Your story. Your IMPRESSION.
        </p>
        <Link
          href="/shop"
          className="inline-block mt-6 border border-[#C49A78] text-[#E6D2B5] px-8 py-4 text-[10px] tracking-[0.2em] uppercase hover:bg-[#A47D57] hover:text-white transition-colors"
        >
          Explore Collections →
        </Link>
      </section>

    </main>
  );
}
