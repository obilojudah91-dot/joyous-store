"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const showcaseItems = [
  {
    id: "I",
    label: "Dresses",
    headline: "From Casual to Classy",
    body: "Every silhouette, every occasion. Our dress collection spans flowing maxis to structured minis — each piece designed to make you feel powerful.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1000&q=80&auto=format&fit=crop",
    bg: "#0a1a10",
    accent: "#0F7A3D",
  },
  {
    id: "II",
    label: "Two Pieces",
    headline: "Coordinated Confidence",
    body: "Matching sets that do the work for you. Mix, match, or wear as a set — the choice is always yours.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&q=80&auto=format&fit=crop",
    bg: "#120a1a",
    accent: "#6B21A8",
  },
  {
    id: "III",
    label: "Gowns",
    headline: "Made for Grand Moments",
    body: "Floor-sweeping elegance for the nights that matter most. Step into a gown, step into your story.",
    image: "https://images.unsplash.com/photo-1566479179817-c0b1dc2f23a3?w=1000&q=80&auto=format&fit=crop",
    bg: "#0a1a10",
    accent: "#0F7A3D",
  },
  {
    id: "IV",
    label: "Accessories",
    headline: "The Detail is the Statement",
    body: "Bags, shoes, and jewelry that complete the look. Because the right accessories transform an outfit into an identity.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1000&q=80&auto=format&fit=crop",
    bg: "#120a1a",
    accent: "#6B21A8",
  },
];

export default function ShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const panels = sectionRef.current?.querySelectorAll(".showcase-panel");
      if (!panels) return;

      panels.forEach((panel, i) => {
        const img = panel.querySelector(".showcase-img");
        const textLines = panel.querySelectorAll(".reveal-line .inner");
        const body = panel.querySelector(".showcase-body");
        const label = panel.querySelector(".showcase-label");
        const numeral = panel.querySelector(".showcase-numeral");
        const bg = showcaseItems[i].bg;

        // Background color transition
        ScrollTrigger.create({
          trigger: panel,
          start: "top 60%",
          onEnter: () => {
            gsap.to(bgRef.current, {
              backgroundColor: bg,
              duration: 0.8,
              ease: "power2.out",
            });
          },
          onEnterBack: () => {
            gsap.to(bgRef.current, {
              backgroundColor: bg,
              duration: 0.8,
              ease: "power2.out",
            });
          },
        });

        // Image scale reveal
        gsap.fromTo(
          img,
          { scale: 1.15, clipPath: "inset(20% 0% 20% 0%)" },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 70%",
            },
          }
        );

        // Text lines
        if (textLines.length) {
          gsap.from(textLines, {
            yPercent: 110,
            stagger: 0.08,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 65%",
            },
          });
        }

        // Body + label
        gsap.from([label, body], {
          opacity: 0,
          y: 20,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: panel,
            start: "top 60%",
          },
        });

        // Numeral parallax
        gsap.to(numeral, {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="showcase" className="relative">
      {/* Dynamic background */}
      <div
        ref={bgRef}
        className="absolute inset-0 transition-colors pointer-events-none"
        style={{ backgroundColor: "#0a1a10" }}
      />

      <div className="relative">
        {/* Section header */}
        <div className="relative z-10 pt-32 pb-16 max-w-[1400px] mx-auto px-6 lg:px-16">
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-emerald-DEFAULT" />
            <span
              className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Fashion Showcase
            </span>
          </div>
          <h2
            className="font-display text-fluid-3xl font-bold text-cream"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Style that speaks
            <span className="italic text-emerald-DEFAULT"> for you</span>
          </h2>
        </div>

        {/* Panels */}
        {showcaseItems.map((item, i) => (
          <div
            key={item.id}
            className={`showcase-panel relative z-10 min-h-screen flex items-center py-24 ${i % 2 === 0 ? "" : ""}`}
          >
            <div className="max-w-[1400px] mx-auto px-6 lg:px-16 w-full">
              <div
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                {/* Image */}
                <div className="relative">
                  <div className="showcase-img relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(to top, ${item.accent}40, transparent 60%)`,
                      }}
                    />
                  </div>
                  {/* Floating numeral */}
                  <div
                    className="showcase-numeral absolute -top-8 -right-4 lg:-right-10 font-display font-black opacity-[0.06] text-cream select-none pointer-events-none will-change-transform"
                    style={{
                      fontFamily: "var(--font-playfair)",
                      fontSize: "clamp(5rem, 15vw, 14rem)",
                      lineHeight: 1,
                    }}
                  >
                    {item.id}
                  </div>
                </div>

                {/* Text */}
                <div className={i % 2 !== 0 ? "lg:text-right" : ""}>
                  <span
                    className="showcase-label block text-[10px] tracking-luxury uppercase mb-6"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      color: item.accent,
                    }}
                  >
                    — {item.label}
                  </span>

                  {item.headline.split(" ").reduce<string[][]>((acc, word, wi) => {
                    const lineIdx = wi < 2 ? 0 : 1;
                    if (!acc[lineIdx]) acc[lineIdx] = [];
                    acc[lineIdx].push(word);
                    return acc;
                  }, []).map((words, li) => (
                    <div key={li} className="reveal-line overflow-hidden">
                      <div className="inner">
                        <h3
                          className={`font-display font-bold text-fluid-2xl leading-[1.05] ${li === 1 ? "italic text-cream/80" : "text-cream"}`}
                          style={{ fontFamily: "var(--font-playfair)" }}
                        >
                          {words.join(" ")}
                        </h3>
                      </div>
                    </div>
                  ))}

                  <p
                    className="showcase-body text-cream/50 leading-relaxed mt-6 max-w-md text-fluid-sm"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontWeight: 300,
                      marginLeft: i % 2 !== 0 ? "auto" : undefined,
                    }}
                  >
                    {item.body}
                  </p>

                  <div className={`mt-10 ${i % 2 !== 0 ? "flex justify-end" : ""}`}>
                    <a
                      href="#"
                      className="inline-flex items-center gap-4 text-[10px] tracking-luxury uppercase hover:gap-6 transition-all duration-400"
                      style={{ color: item.accent, fontFamily: "var(--font-montserrat)" }}
                    >
                      Explore {item.label}
                      <span className="w-10 h-px bg-current" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
