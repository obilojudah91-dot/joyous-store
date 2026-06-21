"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const modelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const particle1 = useRef<HTMLDivElement>(null);
  const particle2 = useRef<HTMLDivElement>(null);
  const particle3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.6 });

      // Logo entrance
      tl.from(logoRef.current, {
        opacity: 0,
        scale: 0.7,
        duration: 1.2,
        ease: "power4.out",
      });

      // Headline chars reveal
      const chars = headlineRef.current?.querySelectorAll(".char");
      if (chars) {
        tl.from(
          chars,
          {
            opacity: 0,
            y: 80,
            rotateX: -90,
            stagger: 0.04,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.6"
        );
      }

      tl.from(
        subRef.current,
        { opacity: 0, y: 30, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );
      tl.from(
        ctaRef.current,
        { opacity: 0, y: 20, duration: 0.8, ease: "power3.out" },
        "-=0.5"
      );

      // Model reveal
      tl.from(
        modelRef.current,
        { opacity: 0, scale: 1.1, duration: 1.4, ease: "power2.out" },
        "-=1.4"
      );

      // Parallax on scroll
      gsap.to(modelRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      gsap.to(overlayRef.current, {
        opacity: 0.9,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Floating particles
      [particle1, particle2, particle3].forEach((p, i) => {
        gsap.to(p.current, {
          y: `${-40 - i * 20}px`,
          x: `${(i % 2 === 0 ? 1 : -1) * 15}px`,
          duration: 3 + i,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: i * 0.8,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headlineWords = ["ELEVATE", "YOUR", "STYLE"];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen min-h-[700px] overflow-hidden bg-onyx"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-onyx via-onyx to-[#0a1a10] z-0" />

      {/* Floating particles */}
      <div
        ref={particle1}
        className="particle absolute top-1/4 left-[8%] w-2 h-2 bg-emerald-DEFAULT rounded-full opacity-60 z-10"
      />
      <div
        ref={particle2}
        className="particle absolute top-1/3 right-[12%] w-3 h-3 border border-royal-DEFAULT rounded-full opacity-40 z-10"
      />
      <div
        ref={particle3}
        className="particle absolute bottom-1/4 left-[15%] w-1.5 h-1.5 bg-royal-DEFAULT rounded-full opacity-50 z-10"
      />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Model image */}
      <div
        ref={modelRef}
        className="absolute inset-0 z-[2] will-change-transform"
      >
        <Image
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1600&q=80&auto=format&fit=crop"
          alt="Joyous Fashion Model"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-onyx/95 via-onyx/60 to-onyx/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent" />
      </div>

      {/* Scroll overlay */}
      <div ref={overlayRef} className="absolute inset-0 z-[3] bg-onyx opacity-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-[5] h-full flex flex-col justify-center max-w-[1400px] mx-auto px-6 lg:px-16">
        {/* Logo mark */}
        <div ref={logoRef} className="mb-8 lg:mb-10">
          <div className="flex items-baseline gap-2">
            <span
              className="text-fluid-xs tracking-brand uppercase text-emerald-DEFAULT"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              Asaba · Nigeria
            </span>
            <span className="text-cream/20 text-xs">—</span>
            <span
              className="text-fluid-xs tracking-luxury uppercase text-cream/40"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              Est. 2020
            </span>
          </div>
        </div>

        {/* Headline */}
        <div ref={headlineRef} className="mb-6">
          {headlineWords.map((word, wi) => (
            <div key={wi} className="overflow-hidden block">
              <div className="flex">
                {word.split("").map((char, ci) => (
                  <span
                    key={ci}
                    className={`char font-display font-black text-fluid-5xl leading-[0.9] tracking-tight ${
                      wi === 1
                        ? "italic text-emerald-DEFAULT"
                        : wi === 2
                          ? "text-cream"
                          : "text-cream"
                    }`}
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="luxury-divider w-32 mb-6">
          <span />
        </div>

        <p
          ref={subRef}
          className="text-fluid-sm tracking-wide text-cream/60 uppercase mb-10 max-w-xs"
          style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
        >
          Fashion for every woman, every day.
        </p>

        <div ref={ctaRef} className="flex flex-wrap gap-4">
          <a
            href="#collections"
            className="btn-luxury px-8 py-4 bg-emerald-DEFAULT text-onyx text-[10px] hover:bg-emerald-light transition-all duration-300"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Shop Collection
          </a>
          <a
            href="#categories"
            className="btn-luxury px-8 py-4 border border-cream/30 text-cream text-[10px] hover:border-royal-DEFAULT hover:text-royal-light transition-all duration-300"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Explore Styles
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-6 lg:left-16 flex items-center gap-4">
          <div className="w-px h-16 bg-cream/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-emerald-DEFAULT animate-[loaderLine_2s_ease-in-out_infinite]" />
          </div>
          <span
            className="text-[9px] tracking-luxury text-cream/30 uppercase rotate-90 origin-left translate-x-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Scroll
          </span>
        </div>
      </div>

      {/* Brand marquee strip at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-[6] border-t border-white/5 bg-emerald-DEFAULT/5 backdrop-blur-sm overflow-hidden h-9 flex items-center">
        <div className="marquee-track">
          {Array(8)
            .fill(null)
            .map((_, i) => (
              <span
                key={i}
                className="mx-8 text-[9px] tracking-brand uppercase text-emerald-DEFAULT/60 whitespace-nowrap"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Joyous Fashion Store · Asaba · Women Wear · Dresses · Accessories · We satisfy all your fashion needs ·
              </span>
            ))}
        </div>
      </div>
    </section>
  );
}
