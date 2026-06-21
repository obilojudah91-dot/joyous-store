"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    role: "Fashion Lover, Asaba",
    text: "Joyous is literally the only store I trust with my wardrobe. Every dress I've bought here has gotten me a hundred compliments. The quality is unmatched.",
    rating: 5,
    initial: "AO",
    accent: "#0F7A3D",
  },
  {
    name: "Chidinma Eze",
    role: "Entrepreneur, Warri",
    text: "I drove from Warri specifically to shop at Joyous. Their collection is so curated and current — you feel it the moment you walk in. Worth every kilometre.",
    rating: 5,
    initial: "CE",
    accent: "#6B21A8",
  },
  {
    name: "Ngozi Achebe",
    role: "Teacher, Asaba",
    text: "The prices are surprisingly reasonable for this quality. My two-piece set from here has become my favourite outfit. The customer service team is so warm too!",
    rating: 5,
    initial: "NA",
    accent: "#0F7A3D",
  },
  {
    name: "Blessing Okoro",
    role: "Nurse, Asaba",
    text: "I never leave empty-handed. Whether I'm browsing or shopping with intent, Joyous always has something that speaks to me. My go-to fashion destination.",
    rating: 5,
    initial: "BO",
    accent: "#6B21A8",
  },
  {
    name: "Ifunanya Nwosu",
    role: "Student, DELSU",
    text: "As a student, I was worried about the prices but their affordable range is actually really accessible. I got a beautiful gown for my graduation here. Perfect!",
    rating: 5,
    initial: "IN",
    accent: "#0F7A3D",
  },
  {
    name: "Uchenna Obi",
    role: "Banker, Asaba",
    text: "Every woman I know in Asaba has shopped at Joyous at least once. Their accessories section alone is worth the visit. Truly satisfies all your fashion needs.",
    rating: 5,
    initial: "UO",
    accent: "#6B21A8",
  },
];

function TestimonialCard({ t }: { t: (typeof testimonials)[0] }) {
  return (
    <div
      className="flex-shrink-0 w-[340px] md:w-[420px] p-8 border border-white/5 bg-onyx-soft/60 relative group hover:border-white/10 transition-colors duration-500 mx-3"
    >
      {/* Quote mark */}
      <div
        className="absolute top-6 right-7 font-display text-6xl font-bold opacity-[0.08] leading-none select-none"
        style={{ fontFamily: "var(--font-playfair)", color: t.accent }}
      >
        "
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {Array(t.rating).fill(null).map((_, i) => (
          <span key={i} style={{ color: t.accent }} className="text-sm">★</span>
        ))}
      </div>

      {/* Text */}
      <p
        className="text-cream/60 text-[13px] leading-relaxed mb-7 italic"
        style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
      >
        "{t.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-semibold text-onyx flex-shrink-0"
          style={{
            background: t.accent,
            fontFamily: "var(--font-montserrat)",
          }}
        >
          {t.initial}
        </div>
        <div>
          <p
            className="text-cream text-[12px] font-medium"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            {t.name}
          </p>
          <p
            className="text-cream/30 text-[10px] tracking-wide mt-0.5"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            {t.role}
          </p>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
        style={{ background: t.accent }}
      />
    </div>
  );
}

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const track1Ref = useRef<HTMLDivElement>(null);
  const track2Ref = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);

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

      // Infinite scroll row 1 (left)
      const t1 = track1Ref.current;
      if (t1) {
        const w = t1.scrollWidth / 2;
        gsap.to(t1, {
          x: -w,
          duration: 35,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x) => `${parseFloat(x) % w}px`,
          },
        });
      }

      // Infinite scroll row 2 (right)
      const t2 = track2Ref.current;
      if (t2) {
        const w = t2.scrollWidth / 2;
        gsap.set(t2, { x: -w / 2 });
        gsap.to(t2, {
          x: 0,
          duration: 40,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: (x) => `${(parseFloat(x) % w) - w / 2}px`,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative bg-onyx-soft py-32 lg:py-44 overflow-hidden"
    >
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-DEFAULT/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royal-DEFAULT/20 to-transparent" />

      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-onyx-soft to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-onyx-soft to-transparent z-10 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16 mb-16">
        <div ref={headRef} className="text-center">
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="w-8 h-px bg-emerald-DEFAULT" />
            <span
              className="text-[10px] tracking-brand uppercase text-emerald-DEFAULT"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Testimonials
            </span>
            <span className="w-8 h-px bg-emerald-DEFAULT" />
          </div>
          {["What our customers", "are saying"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <div className="line-inner">
                <h2
                  className={`font-display text-fluid-3xl font-bold leading-[1.1] ${i === 1 ? "italic text-emerald-DEFAULT" : "text-cream"}`}
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {line}
                </h2>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 1 */}
      <div className="overflow-hidden mb-5">
        <div ref={track1Ref} className="flex will-change-transform">
          {[...testimonials, ...testimonials].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 (offset) */}
      <div className="overflow-hidden">
        <div ref={track2Ref} className="flex will-change-transform">
          {[...testimonials.slice(3), ...testimonials, ...testimonials.slice(0, 3)].map((t, i) => (
            <TestimonialCard key={i} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
