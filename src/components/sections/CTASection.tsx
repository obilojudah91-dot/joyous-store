"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Text reveals
      const lines = headRef.current?.querySelectorAll(".line-inner");
      if (lines) {
        gsap.from(lines, {
          yPercent: 110,
          stagger: 0.12,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: headRef.current, start: "top 75%" },
        });
      }

      gsap.from(btnRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: btnRef.current, start: "top 80%" },
      });

      // Floating orbs
      gsap.to(".cta-orb-1", {
        x: 40,
        y: -30,
        duration: 5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
      gsap.to(".cta-orb-2", {
        x: -30,
        y: 40,
        duration: 6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        delay: 1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="cta"
      className="relative overflow-hidden bg-onyx min-h-[80vh] flex items-center"
    >
      {/* Background image */}
      <div ref={bgRef} className="absolute inset-[-15%] will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=70&auto=format&fit=crop"
          alt="Fashion background"
          fill
          className="object-cover object-center opacity-20"
          sizes="120vw"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-onyx via-onyx/80 to-onyx" />
      <div className="absolute inset-0 bg-gradient-radial from-emerald-DEFAULT/10 via-transparent to-transparent" />

      {/* Animated orbs */}
      <div className="cta-orb-1 absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-DEFAULT/8 rounded-full blur-[80px] pointer-events-none" />
      <div className="cta-orb-2 absolute bottom-1/4 right-1/4 w-48 h-48 bg-royal-DEFAULT/8 rounded-full blur-[80px] pointer-events-none" />

      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royal-DEFAULT/30 to-transparent" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 lg:px-16 py-32 text-center">
        <div className="flex items-center justify-center gap-4 mb-8">
          <span className="w-12 h-px bg-emerald-DEFAULT" />
          <span
            className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Ready to Elevate?
          </span>
          <span className="w-12 h-px bg-emerald-DEFAULT" />
        </div>

        <div ref={headRef} className="mb-10">
          {["Discover Your", "Perfect Style"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <div className="line-inner">
                <h2
                  className={`font-display font-black leading-[0.95] ${i === 0 ? "text-fluid-4xl text-cream" : "text-fluid-4xl italic text-emerald-DEFAULT"}`}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {line}
                </h2>
              </div>
            </div>
          ))}
        </div>

        <p
          className="text-cream/40 text-fluid-sm max-w-md mx-auto mb-12 leading-relaxed"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
        >
          Walk into Joyous Fashion Store in Asaba and walk out feeling like
          the best version of yourself — every single time.
        </p>

        <div ref={btnRef} className="flex flex-wrap gap-4 justify-center">
          <a
            href="#collections"
            className="btn-luxury group relative px-12 py-5 bg-emerald-DEFAULT text-onyx text-[10px] overflow-hidden hover:bg-emerald-light transition-colors duration-300"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Shop the Collection
          </a>
          <a
            href="#footer"
            className="btn-luxury px-12 py-5 border border-cream/20 text-cream/70 text-[10px] hover:border-royal-DEFAULT hover:text-royal-light transition-all duration-400"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Find Our Store
          </a>
        </div>

        {/* Loyalty club card */}
        <div className="mt-20 inline-block border border-royal-DEFAULT/20 bg-royal-DEFAULT/5 backdrop-blur-sm px-8 py-5 text-left max-w-sm w-full">
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 bg-royal-DEFAULT/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-royal-light" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <div>
              <p
                className="text-[10px] tracking-luxury uppercase text-royal-light mb-1"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Joyous Loyalty Club
              </p>
              <p
                className="text-cream/50 text-[12px] leading-relaxed"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                Shop more. Enjoy more. Earn points, get rewarded.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
