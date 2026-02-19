"use client";

import { useState } from "react";

const programs = [
  "C-Suite Excellence (12 Months)",
  "VP Accelerator (9 Months)",
  "New Manager Edge (6 Months)",
  "Team Dynamics Program",
  "Not sure — need guidance",
];

const urgencies = [
  "Immediately (within 1 month)",
  "Soon (1–3 months)",
  "Planning ahead (3–6 months)",
  "Exploring options",
];

export default function DiscoveryForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    title: "",
    company: "",
    program: "",
    urgency: "",
    challenge: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="discovery" className="py-28 bg-[#181512]">
        <div className="container mx-auto px-8">
          <div className="max-w-2xl mx-auto text-center">
            <div
              className="border border-[#D4AF37]/30 rounded-sm p-16"
              style={{ background: "linear-gradient(135deg, #201D1A 0%, #1C1917 100%)" }}
            >
              <div className="w-16 h-16 rounded-full border-2 border-[#D4AF37]/50 flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display text-4xl font-semibold text-white mb-4">
                Thank You, {form.firstName}
              </h2>
              <p className="text-[#A8A49C] leading-relaxed mb-6 font-light">
                Your discovery call request has been received. Dr. Ashford&apos;s scheduling
                coordinator will reach out within{" "}
                <strong className="text-white">24 business hours</strong> to arrange a
                30-minute confidential consultation.
              </p>
              <div className="border border-[#D4AF37]/20 rounded-sm p-4 text-[#D4AF37] text-sm italic font-display">
                &ldquo;Every great leadership journey begins with a single conversation.&rdquo;
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="discovery" className="py-28 bg-[#181512]">
      <div className="container mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Context */}
          <div className="lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
                Begin Your Journey
              </span>
            </div>
            <h2 className="font-display text-5xl lg:text-6xl font-light text-white mb-6 leading-tight">
              Book Your{" "}
              <span className="gold-text font-semibold italic">Discovery Call</span>
            </h2>
            <p className="text-[#A8A49C] text-lg leading-relaxed mb-8 font-light">
              A complimentary 30-minute confidential conversation with Dr. Ashford.
              No sales pitch — just an honest exploration of your leadership aspirations
              and whether LeadersEdge is the right fit.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "30 minutes, completely confidential",
                "Direct conversation with Dr. Ashford",
                "Specific insight on your leadership challenge",
                "Clear next steps — no pressure",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-[#8A8680]">
                  <div className="w-4 h-px bg-[#D4AF37]/50 mt-2 shrink-0" />
                  {item}
                </div>
              ))}
            </div>

            <div className="border-l-2 border-[#D4AF37]/30 pl-6">
              <p className="font-display text-lg text-white italic font-light leading-relaxed mb-2">
                &ldquo;The first call isn&apos;t about selling coaching.
                It&apos;s about understanding you.&rdquo;
              </p>
              <span className="text-[#D4AF37] text-sm">— Dr. Eleanor Ashford</span>
            </div>
          </div>

          {/* Right: Form */}
          <div>
            <form
              onSubmit={handleSubmit}
              className="bg-[#201D1A] border border-[#2C2825] rounded-sm p-8 space-y-5"
            >
              <h3 className="font-display text-2xl font-semibold text-white mb-6">
                Request a Discovery Call
              </h3>

              {/* Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    placeholder="Eleanor"
                    className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    placeholder="Ashford"
                    className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors"
                />
              </div>

              {/* Title & Company */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                    Current Title
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => update("title", e.target.value)}
                    placeholder="Chief Executive Officer"
                    className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={form.company}
                    onChange={(e) => update("company", e.target.value)}
                    placeholder="Acme Corporation"
                    className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Program */}
              <div>
                <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                  Program Interest
                </label>
                <select
                  value={form.program}
                  onChange={(e) => update("program", e.target.value)}
                  className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white text-sm outline-none transition-colors"
                >
                  <option value="">Select a program...</option>
                  {programs.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-3">
                  Ideal Timeline
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {urgencies.map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => update("urgency", u)}
                      className={`py-2.5 px-3 rounded-sm text-xs text-left transition-all duration-200 ${
                        form.urgency === u
                          ? "border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#D4AF37]"
                          : "border border-[#2C2825] text-[#6B6760] hover:border-[#D4AF37]/20"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              {/* Challenge */}
              <div>
                <label className="block text-[#6B6760] text-xs tracking-widest uppercase mb-2">
                  Primary Leadership Challenge *
                </label>
                <textarea
                  required
                  value={form.challenge}
                  onChange={(e) => update("challenge", e.target.value)}
                  placeholder="Briefly describe the leadership challenge or goal you&apos;d most like to address..."
                  rows={4}
                  className="w-full bg-[#1C1917] border border-[#2C2825] focus:border-[#D4AF37]/50 rounded-sm px-4 py-3 text-white placeholder-[#3C3830] text-sm outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full btn-gold text-sm py-4"
              >
                Request Discovery Call
              </button>

              <p className="text-[#4A4640] text-xs text-center">
                All conversations are strictly confidential. We do not share your information.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
