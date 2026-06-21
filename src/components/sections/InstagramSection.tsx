"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const igImages = [
  { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop", caption: "Emerald dreams 🌿", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80&auto=format&fit=crop", caption: "Friday fits 🖤", span: "" },
  { src: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80&auto=format&fit=crop", caption: "Gown goals 👑", span: "" },
  { src: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80&auto=format&fit=crop", caption: "Skirt szn 🌸", span: "row-span-2" },
  { src: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80&auto=format&fit=crop", caption: "Sunday best ✨", span: "" },
  { src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80&auto=format&fit=crop", caption: "New arrivals 🔥", span: "" },
  { src: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80&auto=format&fit=crop", caption: "Bag collection 👜", span: "" },
  { src: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&auto=format&fit=crop", caption: "Shoe game 👠", span: "" },
];

export default function InstagramSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<string | null>(null);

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

      const items = gridRef.current?.querySelectorAll(".ig-item");
      if (items) {
        gsap.from(items, {
          opacity: 0,
          scale: 0.9,
          stagger: 0.08,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative bg-onyx py-32 lg:py-44 overflow-hidden"
    >
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-emerald-DEFAULT/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        <div
          ref={headRef}
          className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-14 gap-6"
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="w-8 h-px bg-emerald-DEFAULT" />
              <span
                className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Instagram
              </span>
            </div>
            {["Style Gallery", "& Inspiration"].map((line, i) => (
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
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[10px] tracking-luxury uppercase text-cream/40 hover:text-emerald-DEFAULT transition-colors"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Follow @joyousfashionstore
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
            </svg>
          </a>
        </div>

        {/* Masonry grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-3"
        >
          {igImages.map((img, i) => (
            <div
              key={i}
              className={`ig-item relative overflow-hidden cursor-pointer group ${img.span}`}
              onClick={() => setLightbox(img.src)}
            >
              <Image
                src={img.src}
                alt={img.caption}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-royal-DEFAULT/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                <p
                  className="text-[11px] text-cream"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {img.caption}
                </p>
              </div>
              {/* Instagram icon */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <svg className="w-5 h-5 text-cream" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[200] bg-onyx/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-cream/50 hover:text-cream transition-colors"
            onClick={() => setLightbox(null)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="relative w-full max-w-2xl aspect-square">
            <Image
              src={lightbox}
              alt="Gallery"
              fill
              className="object-contain"
              sizes="800px"
            />
          </div>
        </div>
      )}
    </section>
  );
}
