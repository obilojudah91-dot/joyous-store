"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline reveal
      const lines = headlineRef.current?.querySelectorAll(".line-inner");
      if (lines) {
        gsap.from(lines, {
          yPercent: 110,
          stagger: 0.12,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 80%",
          },
        });
      }

      // Image 1 mask reveal
      gsap.fromTo(
        image1Ref.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power4.out",
          scrollTrigger: {
            trigger: image1Ref.current,
            start: "top 75%",
          },
        }
      );

      // Image 2 mask reveal with delay
      gsap.fromTo(
        image2Ref.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "power4.out",
          delay: 0.2,
          scrollTrigger: {
            trigger: image2Ref.current,
            start: "top 75%",
          },
        }
      );

      // Rack slides in
      gsap.from(rackRef.current, {
        x: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rackRef.current,
          start: "top 80%",
        },
      });

      // Text block
      const paras = textBlockRef.current?.querySelectorAll("p, span");
      if (paras) {
        gsap.from(paras, {
          opacity: 0,
          y: 30,
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textBlockRef.current,
            start: "top 75%",
          },
        });
      }

      // Stats count up
      const statEls = statsRef.current?.querySelectorAll(".stat-num");
      statEls?.forEach((el) => {
        const target = parseInt(el.getAttribute("data-target") || "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + (el.getAttribute("data-suffix") || "");
          },
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      className="relative bg-onyx py-32 lg:py-48 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-emerald-DEFAULT/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-royal-DEFAULT/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16">
          <span className="w-8 h-px bg-emerald-DEFAULT" />
          <span
            className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Story
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Headline + text */}
          <div>
            <div ref={headlineRef} className="mb-10">
              {["We satisfy", "all your", "fashion needs."].map((line, i) => (
                <div key={i} className="overflow-hidden">
                  <div className="line-inner">
                    <h2
                      className={`font-display text-fluid-3xl font-bold leading-[1.05] ${
                        i === 1 ? "italic text-emerald-DEFAULT ml-8" : "text-cream"
                      }`}
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {line}
                    </h2>
                  </div>
                </div>
              ))}
            </div>

            <div ref={textBlockRef} className="space-y-5">
              <span
                className="block text-fluid-xs tracking-luxury uppercase text-royal-light"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                — Asaba, Delta State
              </span>
              <p
                className="text-cream/60 leading-relaxed text-fluid-sm"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                Joyous Fashion Store was born from a simple belief: every woman
                deserves to feel extraordinary every day. From the boardroom to
                brunch, from casual evenings to glamorous occasions — we curate
                styles that speak to every version of you.
              </p>
              <p
                className="text-cream/50 leading-relaxed text-fluid-sm"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                Located in the heart of Asaba, we've become the destination for
                women who refuse to compromise on quality, style, or elegance.
                From casual to classy — we've got every style that fits you.
              </p>
              <div className="pt-4">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-3 text-[10px] tracking-luxury uppercase text-emerald-DEFAULT hover:gap-5 transition-all duration-300"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Explore Our World
                  <span className="w-8 h-px bg-emerald-DEFAULT" />
                </a>
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-white/5">
              {[
                { num: 500, suffix: "+", label: "Styles" },
                { num: 3, suffix: "K+", label: "Happy Clients" },
                { num: 5, suffix: "★", label: "Rating" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex items-end gap-0.5">
                    <span
                      className="stat-num text-fluid-2xl font-display font-bold text-emerald-DEFAULT leading-none tabular-nums"
                      data-target={s.num}
                      data-suffix={s.suffix}
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      0
                    </span>
                  </div>
                  <p
                    className="text-[10px] tracking-wide uppercase text-cream/30 mt-1"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Images + rack */}
          <div className="relative h-[560px] lg:h-[680px]">
            {/* Main image */}
            <div
              ref={image1Ref}
              className="absolute top-0 right-0 w-[72%] h-[75%] overflow-hidden"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=900&q=80&auto=format&fit=crop"
                alt="Fashion collection"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 80vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/40 to-transparent" />
            </div>

            {/* Floating tag */}
            <div className="absolute top-[8%] left-0 z-10 bg-onyx border border-emerald-DEFAULT/30 px-5 py-4">
              <p
                className="text-[9px] tracking-brand uppercase text-emerald-DEFAULT"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Women Wear
              </p>
              <p
                className="text-fluid-sm font-display italic text-cream mt-0.5"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Our Main Focus
              </p>
            </div>

            {/* Secondary image */}
            <div
              ref={image2Ref}
              className="absolute bottom-0 left-0 w-[52%] h-[48%] overflow-hidden border-2 border-onyx"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=700&q=80&auto=format&fit=crop"
                alt="Fashion accessories"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 60vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx/50 to-transparent" />
            </div>

            {/* Quote tag */}
            <div
              ref={rackRef}
              className="absolute bottom-[12%] right-0 z-10 bg-royal-DEFAULT/10 border border-royal-DEFAULT/30 backdrop-blur-sm px-5 py-4 max-w-[180px]"
            >
              <p
                className="text-[9px] tracking-wide text-cream/60 leading-relaxed italic"
                style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
              >
                "Be you. Be stylish. Be Joyous."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
