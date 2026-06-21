"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    ),
    title: "Quality Products",
    body: "Every piece is hand-selected for fabric, finish, and fit. We stock only what we'd wear ourselves.",
    accent: "#0F7A3D",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
      </svg>
    ),
    title: "Affordable Prices",
    body: "Premium fashion shouldn't cost a premium. We make luxury accessible — without ever cutting corners.",
    accent: "#6B21A8",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    title: "Trendy Styles",
    body: "Our buyers track global fashion weeks so your wardrobe always stays ahead of the curve.",
    accent: "#0F7A3D",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: "Great Customer Service",
    body: "From first browse to after-purchase care — our team is warm, responsive, and genuinely invested in your happiness.",
    accent: "#6B21A8",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
    title: "Made for Women",
    body: "Built by women who love fashion, for women who live it. Every decision we make starts with you.",
    accent: "#0F7A3D",
  },
];

export default function WhyUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = headRef.current?.querySelectorAll(".line-inner");
      if (lines) {
        gsap.from(lines, {
          yPercent: 110,
          stagger: 0.1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: { trigger: headRef.current, start: "top 80%" },
        });
      }

      const cards = cardsRef.current?.querySelectorAll(".why-card");
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 50,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
        });
      }

      // Icon draw animations
      const icons = cardsRef.current?.querySelectorAll(".why-icon svg path");
      if (icons) {
        icons.forEach((path) => {
          const length = (path as SVGPathElement).getTotalLength?.() || 100;
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 75%",
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-us"
      className="relative bg-onyx py-32 lg:py-44 overflow-hidden"
    >
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royal-DEFAULT/40 to-transparent" />

      <div className="absolute bottom-1/3 left-0 w-48 h-96 bg-royal-DEFAULT/4 blur-[80px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-end mb-20">
          <div ref={headRef}>
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-royal-DEFAULT" />
              <span
                className="text-[10px] tracking-brand uppercase text-royal-light"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Why Choose Joyous
              </span>
            </div>
            {["The Joyous", "Difference"].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <div className="line-inner">
                  <h2
                    className={`font-display text-fluid-3xl font-bold leading-[1.05] ${i === 1 ? "italic text-royal-light" : "text-cream"}`}
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {line}
                  </h2>
                </div>
              </div>
            ))}
          </div>
          <p
            className="text-cream/40 text-fluid-sm leading-relaxed max-w-md"
            style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
          >
            More than a store — Joyous is a fashion experience built around
            you. Here's what makes us the first stop for every woman in Asaba.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {reasons.map((r) => (
            <div
              key={r.title}
              className="why-card group relative p-6 border border-white/5 hover:border-current transition-colors duration-500 bg-onyx-soft/50"
              style={{ "--hover-color": r.accent } as React.CSSProperties}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top left, ${r.accent}15, transparent 70%)`,
                }}
              />

              <div
                className="why-icon mb-6 transition-colors duration-300 group-hover:text-current"
                style={{ color: r.accent }}
              >
                {r.icon}
              </div>

              <h3
                className="font-display font-semibold text-cream text-fluid-base mb-3 leading-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {r.title}
              </h3>
              <p
                className="text-cream/40 text-[12px] leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                {r.body}
              </p>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-500"
                style={{ background: r.accent }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
