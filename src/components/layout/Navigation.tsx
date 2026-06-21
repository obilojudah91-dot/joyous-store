"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: "Collections", href: "#collections" },
  { label: "Categories", href: "#categories" },
  { label: "Showcase", href: "#showcase" },
  { label: "About", href: "#story" },
  { label: "Contact", href: "#footer" },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!navRef.current) return;
    gsap.from(navRef.current, {
      y: -100,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      delay: 2.2,
    });
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          scrolled
            ? "bg-onyx/95 backdrop-blur-md border-b border-white/5 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <span
                className="text-2xl font-display font-bold leading-none"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                <span className="text-emerald-DEFAULT">J</span>
                <span className="text-royal-DEFAULT">F</span>
              </span>
            </div>
            <div>
              <p
                className="text-xs tracking-brand text-cream/90 uppercase leading-none"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Joyous
              </p>
              <p
                className="text-[9px] tracking-luxury text-cream/40 uppercase"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Fashion Store
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative text-[11px] tracking-luxury uppercase text-cream/60 hover:text-cream transition-colors duration-300 group"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-emerald-DEFAULT group-hover:w-full transition-all duration-400" />
                </a>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="#collections"
              className="btn-luxury px-7 py-3 border border-emerald-DEFAULT text-emerald-DEFAULT hover:bg-emerald-DEFAULT hover:text-onyx text-[10px] tracking-luxury transition-all duration-400"
            >
              Shop Now
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-px bg-cream transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-4 h-px bg-cream transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-6 h-px bg-cream transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[90] bg-onyx flex flex-col items-center justify-center transition-all duration-700 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <ul className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <li
              key={link.label}
              className={`transition-all duration-500 delay-[${i * 80}ms] ${
                menuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <a
                href={link.href}
                className="text-fluid-2xl font-display font-light text-cream/80 hover:text-emerald-DEFAULT transition-colors"
                style={{ fontFamily: "var(--font-playfair)" }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
