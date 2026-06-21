"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Categories", href: "#categories" },
  { label: "About Us", href: "#story" },
  { label: "Loyalty Club", href: "#cta" },
  { label: "Contact", href: "#footer" },
];

const categories = [
  "Dresses",
  "Two Pieces",
  "Gowns",
  "Skirts",
  "Tops",
  "Jumpsuits",
  "Accessories",
  "Shoes & Bags",
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cols = footerRef.current?.querySelectorAll(".footer-col");
      if (cols) {
        gsap.from(cols, {
          opacity: 0,
          y: 40,
          stagger: 0.1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 85%",
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer ref={footerRef} id="footer" className="relative bg-onyx-soft border-t border-white/5 pt-20 pb-10 overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-DEFAULT/30 to-transparent" />

      {/* Ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 bg-emerald-DEFAULT/3 blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-16">
        {/* Top: Brand + tagline */}
        <div className="footer-col mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-12 border-b border-white/5">
          <div>
            <div className="flex items-baseline gap-3 mb-3">
              <span
                className="text-3xl font-display font-bold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                <span className="text-emerald-DEFAULT">J</span>
                <span className="text-royal-DEFAULT">F</span>
              </span>
              <div>
                <p
                  className="text-sm tracking-brand text-cream/80 uppercase leading-none"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Joyous Fashion Store
                </p>
                <p
                  className="text-[9px] tracking-luxury text-cream/30 uppercase mt-0.5"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Asaba · Nigeria
                </p>
              </div>
            </div>
            <p
              className="text-cream/40 text-[13px] max-w-xs leading-relaxed"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              We satisfy all your fashion needs. Dressing every woman, every day.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-5">
            <span
              className="text-[10px] tracking-luxury uppercase text-cream/30 mr-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Follow us
            </span>
            {[
              {
                name: "Instagram",
                href: "https://instagram.com",
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                ),
              },
              {
                name: "Facebook",
                href: "https://facebook.com",
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                ),
              },
              {
                name: "TikTok",
                href: "https://tiktok.com",
                icon: (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                  </svg>
                ),
              },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center border border-white/10 text-cream/40 hover:text-emerald-DEFAULT hover:border-emerald-DEFAULT transition-all duration-300"
                aria-label={s.name}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Newsletter */}
          <div className="footer-col lg:col-span-1">
            <h4
              className="text-[10px] tracking-luxury uppercase text-cream/50 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Stay In Style
            </h4>
            <p
              className="text-cream/30 text-[12px] leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
            >
              Get new arrivals, exclusive offers, and styling tips delivered to your inbox.
            </p>
            {submitted ? (
              <p
                className="text-emerald-DEFAULT text-[12px]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                ✓ You're on the list!
              </p>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 bg-onyx border border-white/10 border-r-0 px-4 py-3 text-[11px] text-cream placeholder-cream/20 outline-none focus:border-emerald-DEFAULT transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                />
                <button
                  type="submit"
                  className="bg-emerald-DEFAULT text-onyx px-4 py-3 text-[11px] hover:bg-emerald-light transition-colors"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  →
                </button>
              </form>
            )}
          </div>

          {/* Quick links */}
          <div className="footer-col">
            <h4
              className="text-[10px] tracking-luxury uppercase text-cream/50 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-cream/40 text-[12px] hover:text-emerald-DEFAULT transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <span className="w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-opacity" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4
              className="text-[10px] tracking-luxury uppercase text-cream/50 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Shop
            </h4>
            <ul className="space-y-3">
              {categories.map((c) => (
                <li key={c}>
                  <a
                    href="#categories"
                    className="text-cream/40 text-[12px] hover:text-royal-light transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    <span className="w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-opacity" />
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4
              className="text-[10px] tracking-luxury uppercase text-cream/50 mb-5"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Visit Us
            </h4>
            <ul className="space-y-4">
              {[
                {
                  icon: (
                    <svg className="w-4 h-4 flex-shrink-0 text-emerald-DEFAULT mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  ),
                  text: "Asaba, Delta State, Nigeria",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 flex-shrink-0 text-emerald-DEFAULT mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  ),
                  text: "Phone number 08032019339",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 flex-shrink-0 text-emerald-DEFAULT mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  ),
                  text: "Joynwachuku2020@gmail.com",
                },
                {
                  icon: (
                    <svg className="w-4 h-4 flex-shrink-0 text-emerald-DEFAULT mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  text: "Mon–Sat: 9am – 8pm",
                },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  {item.icon}
                  <span
                    className="text-cream/40 text-[12px] leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat)", fontWeight: 300 }}
                  >
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-cream/20 text-[10px] tracking-wide"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            © {new Date().getFullYear()} Joyous Fashion Store. All rights reserved.
          </p>
          <p
            className="text-cream/20 text-[10px] tracking-wide"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Women Wear · Men Wear · Accessories
          </p>
          <div className="flex items-center gap-1">
            <span
              className="text-[10px] text-cream/20"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Built by
            </span>
            <span
              className="text-[10px] text-emerald-DEFAULT"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              DGoldCr8tive
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
