"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    id: "01",
    title: "The Emerald Edit",
    subtitle: "Power Dressing Redefined",
    tag: "New Arrivals",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80&auto=format&fit=crop",
    accent: "#0F7A3D",
  },
  {
    id: "02",
    title: "Evening Royale",
    subtitle: "For Every Glam Occasion",
    tag: "Best Sellers",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&q=80&auto=format&fit=crop",
    accent: "#6B21A8",
  },
  {
    id: "03",
    title: "Casual Luxe",
    subtitle: "Effortless Everyday Style",
    tag: "Trending",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&q=80&auto=format&fit=crop",
    accent: "#0F7A3D",
  },
  {
    id: "04",
    title: "The Asaba Edit",
    subtitle: "Local Roots, Global Style",
    tag: "Exclusive",
    image: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=900&q=80&auto=format&fit=crop",
    accent: "#6B21A8",
  },
];

export default function CollectionsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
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
          scrollTrigger: { trigger: headRef.current, start: "top 85%" },
        });
      }

      // Horizontal scroll pin
      const track = trackRef.current;
      if (!track) return;

      const totalWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalWidth,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalWidth + window.innerWidth * 0.5}`,
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Cards parallax inside horizontal
      const cards = track.querySelectorAll(".col-card-img");
      cards.forEach((card, i) => {
        gsap.to(card, {
          x: -60 * (i % 2 === 0 ? 1 : -1),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${totalWidth + window.innerWidth * 0.5}`,
            scrub: 2,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collections"
      className="relative bg-onyx overflow-hidden"
    >
      {/* Fixed header above pin */}
      <div className="relative z-10 pt-24 pb-12 max-w-[1400px] mx-auto px-6 lg:px-16">
        <div ref={headRef}>
          <div className="flex items-center gap-4 mb-5">
            <span className="w-8 h-px bg-emerald-DEFAULT" />
            <span
              className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Featured Collections
            </span>
          </div>
          {["Curated for", "Every Woman"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <div className="line-inner">
                <h2
                  className={`font-display text-fluid-3xl font-bold leading-[1.05] ${i === 1 ? "italic text-emerald-DEFAULT" : "text-cream"}`}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {line}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal track */}
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-6 px-6 lg:px-16 pb-24 will-change-transform"
          style={{ width: "max-content" }}
        >
          {collections.map((col) => (
            <div
              key={col.id}
              className="col-card relative flex-shrink-0 w-[360px] md:w-[440px] lg:w-[500px] group cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-[520px] overflow-hidden bg-onyx-muted">
                <div className="col-card-img absolute inset-[-10%] will-change-transform">
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="object-cover object-center"
                    sizes="500px"
                  />
                </div>
                {/* Overlay */}
                <div
                  className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                  style={{
                    background: `linear-gradient(to top, ${col.accent}99, transparent 50%)`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx/70 via-transparent to-transparent" />

                {/* Tag */}
                <div
                  className="absolute top-5 left-5 px-3 py-1.5 text-[8px] tracking-luxury uppercase"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    background: col.accent,
                    color: "#0D0D0D",
                  }}
                >
                  {col.tag}
                </div>

                {/* ID */}
                <div
                  className="absolute top-5 right-5 font-display text-5xl font-bold opacity-10 text-cream"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {col.id}
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <h3
                    className="font-display text-fluid-xl font-bold text-cream leading-tight mb-1"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {col.title}
                  </h3>
                  <p
                    className="text-[11px] tracking-wide text-cream/50 mb-5"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {col.subtitle}
                  </p>
                  <div
                    className="inline-flex items-center gap-3 text-[9px] tracking-luxury uppercase opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-400"
                    style={{ color: col.accent, fontFamily: "var(--font-montserrat)" }}
                  >
                    Shop Now
                    <span className="w-6 h-px bg-current" />
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* End card CTA */}
          <div className="flex-shrink-0 w-[300px] flex items-center justify-center">
            <div className="text-center px-8">
              <p
                className="font-display text-fluid-xl italic text-cream/30 mb-6"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                & much more
              </p>
              <a
                href="#"
                className="inline-block btn-luxury px-8 py-4 border border-emerald-DEFAULT text-emerald-DEFAULT text-[9px] hover:bg-emerald-DEFAULT hover:text-onyx transition-all duration-400"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                View All Collections
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
