export const metadata = { title: "Returns & Exchanges" };

export default function ReturnsPage() {
  return (
    <div className="max-w-[900px] mx-auto px-6 lg:px-12 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-6">Returns & Exchanges</h1>
      <p className="text-sm text-[#746B63] mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-sm text-[#51453B] leading-8 bg-white p-8 sm:p-12 border border-[#EAE5DE]">
        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">1. 7-Day Exchange Policy</h2>
          <p>We want you to adore your purchase. If you need a different size or wish to exchange an item, you may request an exchange within 7 days of delivery.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">2. Condition of Items</h2>
          <p>Items must be unworn, unwashed, unaltered, and with all original designer tags and packaging intact. Customized or altered articles cannot be exchanged.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">3. How to Initiate</h2>
          <p>Contact our WhatsApp concierge or email support@impression-store.com with your order number to arrange a convenient courier pickup for your exchange.</p>
        </section>
      </div>
    </div>
  );
}
