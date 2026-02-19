"use client";

const heroStats = [
  { value: "20+", label: "Years Fortune 500 Experience" },
  { value: "340+", label: "Executives Coached" },
  { value: "93%", label: "Promotion Rate Within 18 Months" },
  { value: "$4.2M", label: "Average P&L Responsibility Gained" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0D0B09 0%, #1C1917 40%, #1A2D45 100%)",
      }}
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-texture opacity-100" />

      {/* Gold radial glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, #D4AF37 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 80%, #1E3A5F 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-8 pt-28 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            {/* Overline */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-sans font-semibold">
                Executive Leadership Coaching
              </span>
            </div>

            <h1 className="font-display leading-[1.05] mb-6">
              <span className="block text-6xl lg:text-7xl xl:text-8xl font-light text-white">
                Elevate Your
              </span>
              <span className="block text-6xl lg:text-7xl xl:text-8xl font-semibold gold-text">
                Leadership.
              </span>
            </h1>

            <p className="text-[#A8A49C] text-xl leading-relaxed mb-10 max-w-lg font-light">
              Personalized executive coaching that transforms how you lead, influence,
              and inspire — backed by 20+ years inside Fortune 500 boardrooms.
            </p>

            <div className="flex flex-wrap gap-4 mb-14">
              <a href="#discovery" className="btn-gold">
                Book Your Discovery Call
              </a>
              <a href="#programs" className="btn-outline-gold">
                View Programs
              </a>
            </div>

            {/* Credibility line */}
            <div className="flex items-center gap-3 text-sm text-[#6B6760]">
              <svg className="w-4 h-4 text-[#D4AF37] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>
                Trusted by executives at{" "}
                <strong className="text-[#D4AF37]">McKinsey, JPMorgan, Salesforce, Boeing</strong>{" "}
                and 40+ global organizations
              </span>
            </div>
          </div>

          {/* Right: Executive silhouette / portrait */}
          <div className="relative hidden lg:flex justify-center items-center">
            {/* Main card */}
            <div
              className="relative w-96 h-[520px] rounded-sm overflow-hidden border border-[#D4AF37]/20"
              style={{
                background: "linear-gradient(160deg, #1E3A5F 0%, #0D1B2A 100%)",
              }}
            >
              {/* Executive silhouette - geometric/abstract */}
              <div className="absolute inset-0 flex items-end justify-center pb-0 overflow-hidden">
                {/* Body silhouette */}
                <div
                  className="w-52 h-80 rounded-t-full opacity-40"
                  style={{
                    background: "linear-gradient(180deg, #2A4A6B 0%, #1E3A5F 100%)",
                    boxShadow: "inset 0 20px 60px rgba(212,175,55,0.1)",
                  }}
                />
              </div>
              {/* Head silhouette */}
              <div className="absolute top-24 left-1/2 -translate-x-1/2">
                <div
                  className="w-24 h-24 rounded-full opacity-50"
                  style={{
                    background: "linear-gradient(135deg, #2A4A6B 0%, #1A2D45 100%)",
                  }}
                />
              </div>

              {/* Gold corner accent */}
              <div className="absolute top-0 right-0 w-24 h-24">
                <div className="absolute top-4 right-4 w-16 h-px bg-[#D4AF37]/60" />
                <div className="absolute top-4 right-4 h-16 w-px bg-[#D4AF37]/60" />
              </div>
              <div className="absolute bottom-0 left-0 w-24 h-24">
                <div className="absolute bottom-4 left-4 w-16 h-px bg-[#D4AF37]/60" />
                <div className="absolute bottom-4 left-4 h-16 w-px bg-[#D4AF37]/60" />
              </div>

              {/* Text overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0D0B09] to-transparent">
                <p className="font-display text-xl text-white italic font-light leading-relaxed">
                  &ldquo;Great leaders aren&apos;t born —
                  they&apos;re developed with intention.&rdquo;
                </p>
                <p className="text-[#D4AF37] text-sm mt-2 tracking-wider uppercase font-sans">
                  — Dr. Eleanor Ashford
                </p>
              </div>
            </div>

            {/* Floating stats card */}
            <div
              className="absolute -bottom-6 -left-10 glass-dark rounded-sm p-5 border border-[#D4AF37]/20 shadow-2xl"
            >
              <div className="text-3xl font-display font-semibold gold-text">93%</div>
              <div className="text-[#A8A49C] text-xs uppercase tracking-wider mt-0.5">
                Promotion Rate
              </div>
            </div>

            {/* Floating credential */}
            <div
              className="absolute -top-4 -right-8 glass-dark rounded-sm px-4 py-3 border border-[#D4AF37]/20 shadow-2xl"
            >
              <div className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase font-semibold">
                ICF Certified
              </div>
              <div className="text-[#6B6760] text-xs">Master Coach · PCC</div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#D4AF37]/10 rounded-sm overflow-hidden">
          {heroStats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#1C1917] px-8 py-8 hover:bg-[#201D1A] transition-colors duration-300"
            >
              <div className="font-display text-4xl font-semibold gold-text mb-1">
                {stat.value}
              </div>
              <div className="text-[#7A766E] text-sm leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
