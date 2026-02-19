"use client";

const credentials = [
  { label: "ICF Professional Certified Coach (PCC)", icon: "◎" },
  { label: "PhD Organizational Psychology — Wharton", icon: "◈" },
  { label: "Executive Leadership Fellow — Harvard Business School", icon: "◇" },
  { label: "20+ Years at Fortune 500 (C-Suite roles)", icon: "◉" },
];

const highlights = [
  { number: "340+", label: "Executives coached globally" },
  { number: "18", label: "Countries represented" },
  { number: "4.97/5", label: "Average coach rating" },
  { number: "$50B+", label: "Combined P&L led by clients" },
];

export default function CoachBio() {
  return (
    <section id="about" className="py-28 bg-[#1C1917]">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Portrait */}
          <div className="relative">
            {/* Main portrait frame */}
            <div
              className="relative rounded-sm overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #1E3A5F 0%, #0D1B2A 100%)",
                height: "560px",
              }}
            >
              {/* Silhouette abstract */}
              <div className="absolute inset-0 flex items-end justify-center">
                <div
                  className="w-64 h-96 opacity-30"
                  style={{
                    background: "linear-gradient(180deg, #2A4A6B 0%, #1E3A5F 100%)",
                    borderRadius: "50% 50% 0 0",
                  }}
                />
              </div>
              {/* Head */}
              <div className="absolute top-16 left-1/2 -translate-x-1/2">
                <div
                  className="w-28 h-28 rounded-full opacity-40"
                  style={{ background: "linear-gradient(135deg, #2A4A6B, #1A2D45)" }}
                />
              </div>

              {/* Gold frame corners */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#D4AF37]" />

              {/* Bio card */}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0D0B09] to-transparent">
                <div className="font-display text-3xl font-semibold text-white mb-1">
                  Dr. Eleanor Ashford
                </div>
                <div className="text-[#D4AF37] text-sm tracking-widest uppercase">
                  Founder & Master Coach
                </div>
              </div>
            </div>

            {/* Side highlights */}
            <div className="absolute -right-6 top-12 space-y-3">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="glass-dark rounded-sm px-4 py-3 text-right border border-[#D4AF37]/20"
                >
                  <div className="font-display text-2xl gold-text font-semibold">{h.number}</div>
                  <div className="text-[#6B6760] text-xs">{h.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
                Your Coach
              </span>
            </div>

            <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
              20+ Years in the{" "}
              <span className="gold-text font-semibold italic">Boardroom</span>
            </h2>

            <div className="space-y-4 text-[#A8A49C] leading-relaxed mb-8 font-light">
              <p>
                Dr. Eleanor Ashford spent two decades at the highest levels of global business —
                as SVP of Strategy at a Fortune 50 company, as an Operating Partner at a top-five
                private equity firm, and as a Board Director at three publicly listed organizations.
              </p>
              <p>
                She knows exactly what boards look for in leaders. She knows the pressure of a
                $2B quarterly earnings call. She knows what it feels like to rebuild a broken
                culture after an acquisition. And she brings all of that lived experience
                to every coaching engagement.
              </p>
              <p>
                Dr. Ashford earned her PhD in Organizational Psychology from Wharton and holds the
                Professional Certified Coach designation from the International Coaching Federation.
                She has been featured in Harvard Business Review, Fast Company, and The Wall Street Journal.
              </p>
            </div>

            {/* Credentials */}
            <div className="space-y-3 mb-8">
              {credentials.map((cred, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[#D4AF37]/60 text-sm">{cred.icon}</span>
                  <span className="text-[#8A8680] text-sm">{cred.label}</span>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="border-l-2 border-[#D4AF37]/40 pl-6">
              <p className="font-display text-xl text-white italic font-light leading-relaxed mb-3">
                &ldquo;My role isn&apos;t to give you answers — it&apos;s to ask the questions
                that unlock the leader you already are.&rdquo;
              </p>
              <span className="text-[#D4AF37] text-sm">— Dr. Eleanor Ashford</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
