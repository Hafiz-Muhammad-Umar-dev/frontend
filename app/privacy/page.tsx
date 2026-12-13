export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="max-w-[900px] mx-auto px-6 lg:px-12 py-16">
      <h1 className="font-serif text-4xl sm:text-5xl mb-6">Privacy Policy</h1>
      <p className="text-sm text-[#746B63] mb-10">Last updated: December 2026</p>

      <div className="space-y-8 text-sm text-[#51453B] leading-8 bg-white p-8 sm:p-12 border border-[#EAE5DE]">
        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">1. Information We Collect</h2>
          <p>We collect personal information such as your name, phone number, delivery address, and email when you place an order or interact with our client concierge.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">2. Use of Information</h2>
          <p>Your information is used strictly to process orders, provide customer support, and send order updates via SMS or WhatsApp.</p>
        </section>

        <section>
          <h2 className="font-serif text-2xl mb-3 text-[#30251F]">3. Data Security</h2>
          <p>We maintain strict administrative and technical safeguards to protect your personal data from unauthorized access or disclosure.</p>
        </section>
      </div>
    </div>
  );
}
