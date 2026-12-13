export const metadata = { title: "Delivery Information" };

export default function ShippingPage() {
  return (
    <div className="max-w-[900px] mx-auto px-6 lg:px-12 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-6">Delivery Information</h1>
      <p className="text-sm text-[#746B63] mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-sm text-[#51453B] leading-8 bg-white p-8 sm:p-12 border border-[#EAE5DE]">
        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">1. Shipping Timelines</h2>
          <p>Standard delivery across our network takes between 3 to 5 working days for ready-to-wear items. Unstitched and bespoke designer pieces may require up to 7–10 working days depending on handwork and verification.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">2. Delivery Charges</h2>
          <p>We offer complimentary delivery on all orders above AED 150. For orders below AED 150, a standard shipping fee of AED 35 applies.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">3. Order Tracking</h2>
          <p>Once your order is dispatched, you will receive an SMS and WhatsApp notification containing your tracking details and courier contact information.</p>
        </section>
      </div>
    </div>
  );
}
