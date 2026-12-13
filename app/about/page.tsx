export const metadata = {
  title: "About Impression",
  description: "Learn about Impression, the premier destination for authentic Pakistani multi-brand fashion.",
};

export default function AboutPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-6 lg:px-12 py-16">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#A47D57] mb-3">OUR HERITAGE</p>
        <h1 className="font-serif text-4xl sm:text-5xl">The Impression Story</h1>
        <p className="mt-4 text-sm text-[#746B63] leading-8">
          Bridging the rich sartorial traditions of Pakistani design with contemporary global elegance.
        </p>
      </div>

      <div className="space-y-12 text-[#51453B] leading-8 text-sm sm:text-base">
        <div className="bg-white p-8 sm:p-12 border border-[#EAE5DE]">
          <h2 className="font-serif text-2xl sm:text-3xl mb-4 text-[#30251F]">Fashion With An Identity</h2>
          <p>
            IMPRESSION was founded with a singular vision: to curate and deliver the finest Pakistani designer and high-street fashion to discerning patrons worldwide. We celebrate the intricate craftsmanship, luxurious fabrics, and timeless silhouettes that define Pakistan’s most celebrated fashion houses.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 border border-[#EAE5DE]">
            <h3 className="font-serif text-xl mb-3 text-[#30251F]">Authentic Curations</h3>
            <p className="text-sm text-[#746B63] leading-7">
              Every collection featured on Impression is handpicked directly from authorized creators and leading design houses, guaranteeing genuine quality and pristine craftsmanship.
            </p>
          </div>
          <div className="bg-white p-8 border border-[#EAE5DE]">
            <h3 className="font-serif text-xl mb-3 text-[#30251F]">Exceptional Service</h3>
            <p className="text-sm text-[#746B63] leading-7">
              From personalized concierge styling via WhatsApp to swift, secure delivery, we ensure your shopping experience matches the elegance of our garments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
