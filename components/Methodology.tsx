"use client";

const steps = [
  {
    number: "01",
    title: "360° Assessment",
    subtitle: "See the full picture",
    description:
      "We begin with a comprehensive 360° stakeholder interview process. Peers, direct reports, and supervisors provide candid, structured feedback — revealing your true leadership profile, blind spots, and untapped strengths.",
    outcomes: ["Stakeholder perception map", "Leadership shadow analysis", "Strength & gap report", "Baseline metrics set"],
    icon: "◎",
  },
  {
    number: "02",
    title: "Executive Coaching",
    subtitle: "Personalized development",
    description:
      "Bi-weekly private coaching sessions designed around your specific context, industry, and challenges. We apply research-backed methodologies — adaptive leadership, emotional intelligence frameworks, and systems thinking.",
    outcomes: ["Personalized coaching plan", "Weekly accountability check-ins", "Real-time challenge navigation", "Leadership philosophy refinement"],
    icon: "◈",
  },
  {
    number: "03",
    title: "Strategic Action",
    subtitle: "Apply and experiment",
    description:
      "Insight without action is merely potential. Between sessions, you implement targeted experiments in your actual workplace — making leadership moves, testing new approaches, and building evidence-based confidence.",
    outcomes: ["90-day action sprints", "Stakeholder influence campaigns", "Communication rewiring", "Team engagement initiatives"],
    icon: "◇",
  },
  {
    number: "04",
    title: "Measurable Results",
    subtitle: "Track transformation",
    description:
      "At 3-month intervals, we resurvey stakeholders and review hard metrics. Promotion rates, team engagement scores, P&L outcomes. Your progress is documented, celebrated, and used to calibrate the next phase.",
    outcomes: ["Quarterly stakeholder rescan", "KPI dashboard review", "ROI documentation", "Career trajectory planning"],
    icon: "◉",
  },
];

export default function Methodology() {
  return (
    <section id="methodology" className="py-28 bg-[#181512]">
      <div className="container mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]/50" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
              Our Process
            </span>
            <div className="w-12 h-px bg-[#D4AF37]/50" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-4">
            The LeadersEdge{" "}
            <span className="gold-text font-semibold italic">Method</span>
          </h2>
          <p className="text-[#A8A49C] text-xl max-w-2xl mx-auto font-light">
            A proven four-phase framework that moves leaders from
            awareness to sustainable behavioral transformation.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[50%] top-16 bottom-16 w-px bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/30 to-[#D4AF37]/0 hidden lg:block" />

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  i % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Left/Right alternating content */}
                <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="bg-[#201D1A] border border-[#2C2825] hover:border-[#D4AF37]/30 transition-all duration-300 rounded-sm p-8">
                    <div className="flex items-start gap-4 mb-4">
                      <span className="text-3xl text-[#D4AF37]/50">{step.icon}</span>
                      <div>
                        <span className="text-[#D4AF37]/50 text-xs font-mono tracking-widest">
                          Phase {step.number}
                        </span>
                        <h3 className="font-display text-3xl font-semibold text-white leading-tight">
                          {step.title}
                        </h3>
                        <p className="text-[#D4AF37] text-sm tracking-wide italic">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="text-[#A8A49C] leading-relaxed mb-6 text-sm">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      {step.outcomes.map((o) => (
                        <div key={o} className="flex items-center gap-3 text-sm text-[#8A8680]">
                          <div className="w-4 h-px bg-[#D4AF37]/50 shrink-0" />
                          {o}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Number indicator */}
                <div
                  className={`flex justify-center items-center ${
                    i % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-2 border-[#D4AF37]/20 flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full border border-[#D4AF37]/10 flex items-center justify-center">
                        <span className="font-display text-5xl font-light text-[#D4AF37]/40">
                          {step.number}
                        </span>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-[#D4AF37]/5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Arrow flow */}
        <div className="mt-16 flex items-center justify-center gap-4 flex-wrap">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full border border-[#D4AF37]/40 flex items-center justify-center">
                  <span className="text-[#D4AF37] text-xs font-display">{step.number}</span>
                </div>
                <span className="text-[#6B6760] text-xs mt-1 block">{step.title}</span>
              </div>
              {i < steps.length - 1 && (
                <svg className="w-6 h-6 text-[#D4AF37]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
