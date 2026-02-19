"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Programs", href: "#programs" },
    { label: "Methodology", href: "#methodology" },
    { label: "About", href: "#about" },
    { label: "Clients", href: "#clients" },
    { label: "ROI", href: "#roi" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1C1917]/96 backdrop-blur-md border-b border-[#D4AF37]/15 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="flex flex-col items-start leading-none">
            <span className="font-display text-2xl font-semibold text-white tracking-wide">
              Leaders<span className="text-[#D4AF37]">Edge</span>
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#D4AF37]/60 uppercase font-sans">
              Executive Coaching
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#B8B4AA] hover:text-[#D4AF37] text-sm font-medium tracking-wide uppercase transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="#discovery"
            className="btn-gold text-xs"
          >
            Book Discovery Call
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-[#D4AF37] transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1C1917]/98 border-t border-[#D4AF37]/15 px-8 py-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-[#B8B4AA] hover:text-[#D4AF37] text-sm tracking-widest uppercase font-medium border-b border-[#2C2825] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#discovery"
            onClick={() => setMobileOpen(false)}
            className="block mt-6 btn-gold text-center text-xs"
          >
            Book Discovery Call
          </a>
        </div>
      )}
    </nav>
  );
}
