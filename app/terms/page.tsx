export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="max-w-[900px] mx-auto px-6 lg:px-12 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-6">Terms & Conditions</h1>
      <p className="text-sm text-[#746B63] mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-sm text-[#51453B] leading-8 bg-white p-8 sm:p-12 border border-[#EAE5DE]">
        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">1. General</h2>
          <p>By accessing or purchasing from Impression, you agree to abide by these terms and conditions. All content, images, and brand designs are protected.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">2. Pricing & Availability</h2>
          <p>All prices are listed in AED consistently. While we make every effort to ensure accuracy, prices and stock availability are subject to change without notice.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">3. Limitation of Liability</h2>
          <p>Impression shall not be liable for any indirect or consequential damages arising from the use of our products or website services.</p>
        </section>
      </div>
    </div>
  );
}
