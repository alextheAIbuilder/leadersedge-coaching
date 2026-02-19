"use client";

const programs = [
  {
    tier: "C-Suite Excellence",
    audience: "CEO · CFO · COO · CTO",
    icon: "♛",
    duration: "12 Months",
    format: "Bi-weekly 1:1 · Quarterly intensives",
    description:
      "A transformative journey for top executives navigating complexity, leading enterprise-wide change, and building board-level presence. Includes 360° stakeholder interviews and customized leadership strategy.",
    includes: [
      "24 private coaching sessions",
      "360° stakeholder assessment",
      "Board presentation coaching",
      "Crisis leadership simulation",
      "Executive presence deep-dive",
      "Successor development planning",
    ],
    investment: "From $48,000",
    highlight: true,
  },
  {
    tier: "VP Accelerator",
    audience: "Vice Presidents · Directors",
    icon: "◈",
    duration: "9 Months",
    format: "Weekly 1:1 · Monthly workshops",
    description:
      "Designed for high-potential VPs stepping into expanded scope. Focus on cross-functional influence, P&L ownership, and transitioning from manager to strategic leader.",
    includes: [
      "18 private coaching sessions",
      "360° leadership assessment",
      "Executive communication workshop",
      "Stakeholder influence map",
      "Strategic thinking frameworks",
      "Career trajectory planning",
    ],
    investment: "From $24,000",
    highlight: false,
  },
  {
    tier: "New Manager Edge",
    audience: "First-Time Managers · Team Leads",
    icon: "◇",
    duration: "6 Months",
    format: "Bi-weekly 1:1 · Peer cohort",
    description:
      "Navigate the most critical leadership transition of your career. Build psychological safety, master difficult conversations, and develop the systems thinking that top organizations demand.",
    includes: [
      "12 private coaching sessions",
      "Personality & style assessment",
      "Difficult conversation frameworks",
      "Performance management tools",
      "Peer cohort (6-8 managers)",
      "On-demand resources library",
    ],
    investment: "From $9,600",
    highlight: false,
  },
  {
    tier: "Team Dynamics",
    audience: "Leadership Teams · Boards",
    icon: "◉",
    duration: "3–6 Months",
    format: "Facilitated team sessions",
    description:
      "Transform how your leadership team operates. Break down silos, align on strategic vision, and build the high-performance culture that drives sustained organizational results.",
    includes: [
      "Team diagnostic & assessment",
      "4–8 facilitated team sessions",
      "Trust & conflict resolution",
      "Shared leadership model",
      "Communication protocols",
      "90-day action planning",
    ],
    investment: "From $32,000",
    highlight: false,
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-28" style={{ background: "linear-gradient(180deg, #1C1917 0%, #181512 100%)" }}>
      <div className="container mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]/50" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
              Coaching Programs
            </span>
            <div className="w-12 h-px bg-[#D4AF37]/50" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-4">
            A Program for{" "}
            <span className="gold-text font-semibold">Every Stage</span>
          </h2>
          <p className="text-[#A8A49C] text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Whether you&apos;re stepping into your first management role or steering
            an enterprise through transformation — we have a path for you.
          </p>
        </div>

        {/* Programs */}
        <div className="grid lg:grid-cols-2 gap-6">
          {programs.map((prog, i) => (
            <div
              key={i}
              className={`rounded-sm p-10 border transition-all duration-300 hover:-translate-y-1 group ${
                prog.highlight
                  ? "bg-gradient-to-br from-[#1E2D1A] to-[#1C1917] border-[#D4AF37]/40 relative"
                  : "bg-[#201D1A] border-[#2C2825] hover:border-[#D4AF37]/25"
              }`}
            >
              {prog.highlight && (
                <div className="absolute -top-3 left-8 bg-[#D4AF37] text-[#1C1917] text-xs font-bold px-4 py-1 tracking-widest uppercase">
                  Premier
                </div>
              )}

              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <span className="text-3xl text-[#D4AF37]">{prog.icon}</span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-white mb-1">
                    {prog.tier}
                  </h3>
                  <p className="text-[#D4AF37]/70 text-xs tracking-widest uppercase font-sans">
                    {prog.audience}
                  </p>
                </div>
              </div>

              {/* Meta */}
              <div className="flex gap-6 mb-4 text-sm text-[#6B6760]">
                <span>⏱ {prog.duration}</span>
                <span>{prog.format}</span>
              </div>

              <p className="text-[#A8A49C] leading-relaxed mb-6 text-sm">
                {prog.description}
              </p>

              {/* Includes */}
              <div className="space-y-2 mb-8">
                {prog.includes.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#8A8680]">
                    <div className="w-1 h-1 bg-[#D4AF37] rounded-full shrink-0" />
                    {item}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="border-t border-[#2C2825] pt-6 flex items-center justify-between">
                <div>
                  <div className="font-display text-xl font-semibold gold-text">
                    {prog.investment}
                  </div>
                  <div className="text-[#6B6760] text-xs mt-0.5">
                    Custom packages available
                  </div>
                </div>
                <a
                  href="#discovery"
                  className={`text-xs tracking-widest uppercase font-semibold transition-all duration-200 px-5 py-2.5 rounded-sm ${
                    prog.highlight
                      ? "bg-[#D4AF37] text-[#1C1917] hover:bg-[#E0BC45]"
                      : "border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10"
                  }`}
                >
                  Enquire →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
