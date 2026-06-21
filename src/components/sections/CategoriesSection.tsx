"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  {
    name: "Dresses",
    count: "120+ styles",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80&auto=format&fit=crop",
    color: "#0F7A3D",
  },
  {
    name: "Tops",
    count: "80+ styles",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4b4c7c?w=600&q=80&auto=format&fit=crop",
    color: "#6B21A8",
  },
  {
    name: "Skirts",
    count: "60+ styles",
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80&auto=format&fit=crop",
    color: "#0F7A3D",
  },
  {
    name: "Shoes",
    count: "90+ styles",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&auto=format&fit=crop",
    color: "#6B21A8",
  },
  {
    name: "Bags",
    count: "50+ styles",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&auto=format&fit=crop",
    color: "#0F7A3D",
  },
  {
    name: "Accessories",
    count: "100+ items",
    image: "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&q=80&auto=format&fit=crop",
    color: "#6B21A8",
  },
];

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline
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

      // Cards stagger in
      const cards = cardsRef.current?.querySelectorAll(".cat-card");
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 60,
          scale: 0.85,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 16,
      rotateX: -y * 16,
      scale: 1.04,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 800,
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      scale: 1,
      duration: 0.6,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="categories"
      className="relative bg-onyx-soft py-32 lg:py-40 overflow-hidden"
    >
      {/* Ambient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-1 bg-gradient-to-r from-transparent via-emerald-DEFAULT/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-royal-DEFAULT/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div ref={headRef}>
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-royal-DEFAULT" />
              <span
                className="text-[10px] tracking-brand uppercase text-royal-light"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Browse by Category
              </span>
            </div>
            {["Shop Your", "Favourite Style"].map((line, i) => (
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
          <a
            href="#collections"
            className="self-start lg:self-end inline-flex items-center gap-3 text-[10px] tracking-luxury uppercase text-cream/40 hover:text-emerald-DEFAULT transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            View All
            <span className="w-8 h-px bg-current" />
          </a>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="cat-card group cursor-pointer"
              style={{ transformStyle: "preserve-3d" }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="relative overflow-hidden aspect-[3/4] bg-onyx-muted">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                />
                {/* Gradient */}
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-80 transition-opacity duration-400"
                  style={{
                    background: `linear-gradient(to top, ${cat.color}cc, transparent 60%)`,
                  }}
                />
                {/* Glow ring on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{
                    boxShadow: `inset 0 0 0 1.5px ${cat.color}80`,
                  }}
                />
                {/* Label */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3
                    className="font-display font-semibold text-cream text-fluid-base leading-tight"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {cat.name}
                  </h3>
                  <p
                    className="text-[9px] tracking-wide uppercase mt-0.5 transition-colors duration-300"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      color: cat.color,
                    }}
                  >
                    {cat.count}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom tagline */}
        <div className="mt-16 text-center">
          <p
            className="text-[10px] tracking-luxury uppercase text-cream/20"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            & More — Two Pieces · Gowns · Jumpsuits · And More
          </p>
        </div>
      </div>
    </section>
  );
}
