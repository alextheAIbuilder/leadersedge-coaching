"use client";

const roiStats = [
  {
    metric: "6.4x",
    label: "Average ROI on Coaching Investment",
    source: "International Coaching Federation (ICF)",
    detail: "Based on promotion rates, retention, and performance improvements",
    icon: "◈",
  },
  {
    metric: "93%",
    label: "Promotion Rate Within 18 Months",
    source: "LeadersEdge Alumni Survey 2024",
    detail: "Across all programs, all seniority levels",
    icon: "◎",
  },
  {
    metric: "$4.2M",
    label: "Average Increase in P&L Responsibility",
    source: "Client outcomes tracking",
    detail: "Measured 24 months post-coaching",
    icon: "◇",
  },
  {
    metric: "47pts",
    label: "Average Employee Engagement Improvement",
    source: "360° Assessment delta, n=218",
    detail: "Measured via third-party surveys pre/post coaching",
    icon: "◉",
  },
];

const outcomes = [
  "Increased executive presence and influence",
  "Higher performing, more engaged direct reports",
  "Faster decision-making under uncertainty",
  "Stronger board and stakeholder relationships",
  "Reduced leadership team turnover",
  "Greater organizational psychological safety",
  "Improved cross-functional collaboration",
  "Higher promotion and retention rates",
];

export default function ROI() {
  return (
    <section id="roi" className="py-28 bg-[#1C1917]">
      <div className="container mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-[#D4AF37]/50" />
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
              Proven Impact
            </span>
            <div className="w-12 h-px bg-[#D4AF37]/50" />
          </div>
          <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-4">
            The Return on{" "}
            <span className="gold-text font-semibold italic">Investment</span>
          </h2>
          <p className="text-[#A8A49C] text-xl max-w-2xl mx-auto font-light">
            Leadership development isn&apos;t a soft benefit — it&apos;s one of the
            highest-return investments your organization can make.
          </p>
        </div>

        {/* ROI Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {roiStats.map((stat, i) => (
            <div
              key={i}
              className="bg-[#201D1A] border border-[#2C2825] hover:border-[#D4AF37]/30 rounded-sm p-8 transition-all duration-300 hover:-translate-y-1 text-center group"
            >
              <span className="text-[#D4AF37]/30 text-2xl group-hover:text-[#D4AF37]/50 transition-colors block mb-4">
                {stat.icon}
              </span>
              <div className="font-display text-5xl font-semibold gold-text mb-2">
                {stat.metric}
              </div>
              <div className="text-white font-semibold text-sm mb-3 leading-snug">
                {stat.label}
              </div>
              <div className="text-[#6B6760] text-xs leading-snug mb-2">{stat.detail}</div>
              <div className="text-[#D4AF37]/50 text-xs italic">{stat.source}</div>
            </div>
          ))}
        </div>

        {/* Outcomes list */}
        <div className="bg-[#201D1A] border border-[#2C2825] rounded-sm p-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white mb-2">
                What Changes After Coaching
              </h3>
              <p className="text-[#A8A49C] text-sm leading-relaxed mb-8 font-light">
                Reported by clients and their stakeholders 12–18 months post-engagement.
                These are not anecdotal — they&apos;re measured.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {outcomes.map((o) => (
                  <div key={o} className="flex items-center gap-3 text-sm text-[#8A8680]">
                    <div className="w-5 h-px bg-[#D4AF37]/50 shrink-0" />
                    {o}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {/* ROI calculator teaser */}
              <div className="border border-[#D4AF37]/20 rounded-sm p-6">
                <h4 className="font-display text-xl text-white mb-4">Quick ROI Estimate</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between border-b border-[#2C2825] pb-2">
                    <span className="text-[#6B6760]">Program Investment (C-Suite)</span>
                    <span className="text-white font-semibold">$48,000</span>
                  </div>
                  <div className="flex justify-between border-b border-[#2C2825] pb-2">
                    <span className="text-[#6B6760]">Avg Salary Increase</span>
                    <span className="text-[#D4AF37] font-semibold">+$185,000/yr</span>
                  </div>
                  <div className="flex justify-between border-b border-[#2C2825] pb-2">
                    <span className="text-[#6B6760]">Team Productivity Gain</span>
                    <span className="text-[#D4AF37] font-semibold">+$320,000/yr est.</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-white font-semibold">Year 1 Net Return</span>
                    <span className="font-display text-2xl gold-text font-semibold">$457K+</span>
                  </div>
                </div>
              </div>

              <p className="text-[#6B6760] text-xs text-center italic">
                Estimates based on median client outcomes. Individual results vary.
              </p>

              <a
                href="#discovery"
                className="block text-center btn-gold"
              >
                Discuss Your ROI →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
