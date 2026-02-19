"use client";

const companies = [
  "McKinsey & Co.", "JPMorgan Chase", "Salesforce",
  "Boeing", "Goldman Sachs", "Deloitte",
  "Microsoft", "BlackRock", "EY",
  "Unilever", "Siemens", "Nestlé",
];

const testimonials = [
  {
    quote:
      "Working with Dr. Ashford was the most impactful investment I&apos;ve made in my career. Within 9 months, I was promoted to EVP and received the highest 360° scores in my division&apos;s history.",
    name: "Robert H.",
    title: "EVP Operations",
    company: "Fortune 100 Financial Services",
    avatar: "RH",
  },
  {
    quote:
      "I was skeptical about executive coaching. Now I recommend it to every leader in my organization. Dr. Ashford helped me build the psychological safety my team needed to deliver our best results in a decade.",
    name: "Christine M.",
    title: "Chief People Officer",
    company: "Global Technology Company",
    avatar: "CM",
  },
  {
    quote:
      "In 12 months of coaching, my direct reports&apos; engagement scores went from the 34th percentile to the 91st. That kind of measurable shift is rare — and it directly translated to business outcomes.",
    name: "David K.",
    title: "Managing Director",
    company: "Top-5 Investment Bank",
    avatar: "DK",
  },
];

export default function Clients() {
  return (
    <section id="clients" className="py-28 bg-[#181512]">
      <div className="container mx-auto px-8">
        {/* Client Logos Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-px bg-[#D4AF37]/50" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
              Trusted By
            </span>
            <div className="w-12 h-px bg-[#D4AF37]/50" />
          </div>
          <p className="text-[#6B6760] text-sm">
            Executives from these organizations have completed LeadersEdge programs
          </p>
        </div>

        {/* Logo grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-24">
          {companies.map((co) => (
            <div
              key={co}
              className="bg-[#201D1A] border border-[#2C2825] hover:border-[#D4AF37]/25 rounded-sm py-5 px-3 flex items-center justify-center transition-all duration-300 group"
            >
              <span className="text-[#4A4640] group-hover:text-[#D4AF37]/50 font-sans text-xs font-semibold tracking-wide text-center transition-colors duration-300">
                {co}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-gold mb-24" />

        {/* Testimonials header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-4">
            Executive{" "}
            <span className="gold-text font-semibold italic">Testimonials</span>
          </h2>
          <p className="text-[#A8A49C] text-lg max-w-xl mx-auto font-light">
            Real results from leaders who chose to invest in their development.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-[#201D1A] border border-[#2C2825] hover:border-[#D4AF37]/25 rounded-sm p-8 transition-all duration-300 hover:-translate-y-1 relative"
            >
              {/* Quote mark */}
              <div className="quote-mark absolute top-2 left-4">&ldquo;</div>

              <div className="relative z-10 pt-8">
                <p
                  className="text-[#A8A49C] leading-relaxed mb-8 font-light italic font-display text-lg"
                  dangerouslySetInnerHTML={{ __html: t.quote }}
                />

                <div className="border-t border-[#2C2825] pt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1E3A5F] border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] font-display font-semibold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}</div>
                    <div className="text-[#D4AF37] text-xs tracking-wider">{t.title}</div>
                    <div className="text-[#6B6760] text-xs">{t.company}</div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-3 h-3 text-[#D4AF37]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
