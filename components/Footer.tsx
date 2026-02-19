export default function Footer() {
  const links = {
    Programs: ["C-Suite Excellence", "VP Accelerator", "New Manager Edge", "Team Dynamics"],
    Company: ["About Dr. Ashford", "Our Method", "Research & Insights", "Press & Media"],
    Resources: ["Leadership Blog", "Podcast", "Executive Reading List", "Free Assessment"],
    Contact: ["Book a Call", "Corporate Enquiries", "Speaking Engagements", "Partner With Us"],
  };

  return (
    <footer className="bg-[#0D0B09] border-t border-[#D4AF37]/10 pt-20 pb-8">
      <div className="container mx-auto px-8">
        {/* Top */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <div className="font-display text-3xl font-semibold text-white tracking-wide mb-1">
                Leaders<span className="text-[#D4AF37]">Edge</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-[#D4AF37]/50 uppercase">
                Executive Coaching
              </div>
            </div>
            <p className="text-[#6B6760] text-sm leading-relaxed mb-8 max-w-xs">
              Transforming exceptional professionals into extraordinary leaders.
              ICF Certified. Fortune 500 experience.
            </p>

            {/* Social */}
            <div className="flex gap-3 mb-8">
              {["in", "tw", "yt", "sp"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 rounded-sm border border-[#2C2825] flex items-center justify-center text-[#4A4640] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-200 text-xs font-mono"
                  aria-label={s}
                >
                  {s}
                </a>
              ))}
            </div>

            {/* Quote */}
            <div className="border-l border-[#D4AF37]/30 pl-4">
              <p className="font-display text-sm text-[#6B6760] italic">
                &ldquo;Leadership is the capacity to translate vision into reality.&rdquo;
              </p>
              <span className="text-[#D4AF37]/50 text-xs">— Warren Bennis</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="text-white text-xs tracking-[0.2em] uppercase font-semibold mb-5">
                {cat}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-[#6B6760] hover:text-[#D4AF37] text-sm transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="divider-gold mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#3C3830] text-xs tracking-wide">
            © 2025 LeadersEdge Coaching. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 text-[#3C3830] text-xs">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Cookie Policy</a>
          </div>
          <div className="flex flex-wrap gap-4 text-[#3C3830] text-xs">
            <span>🏆 ICF Certified Coach</span>
            <span>⭐ Forbes Coaches Council</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
