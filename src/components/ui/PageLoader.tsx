"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loader, {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
          onComplete: () => setVisible(false),
        });
      },
    });

    // Count up
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        if (countRef.current) {
          countRef.current.textContent = Math.round(obj.val).toString();
        }
        if (progressRef.current) {
          progressRef.current.style.width = `${obj.val}%`;
        }
      },
    });

    tl.to(
      textRef.current,
      { opacity: 0, y: -20, duration: 0.4, ease: "power2.in" },
      "-=0.3"
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[9999] bg-onyx flex flex-col items-center justify-center"
    >
      <div ref={textRef} className="text-center mb-12">
        <p
          className="text-fluid-xs tracking-brand text-emerald-DEFAULT mb-4 uppercase"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Asaba · Nigeria
        </p>
        <h1
          className="text-fluid-4xl font-display font-bold text-cream leading-none"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          JOYOUS
        </h1>
        <p
          className="text-fluid-xs tracking-luxury text-cream/40 uppercase mt-2"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Fashion Store
        </p>
      </div>

      <div className="w-64 relative">
        <div className="w-full h-px bg-white/10" />
        <div
          ref={progressRef}
          className="absolute top-0 left-0 h-px bg-emerald-DEFAULT transition-none"
          style={{ width: "0%" }}
        />
      </div>

      <div className="mt-4 flex items-end gap-1">
        <span
          ref={countRef}
          className="text-fluid-3xl font-display font-light text-cream/20 leading-none tabular-nums"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          0
        </span>
        <span
          className="text-fluid-sm text-cream/20 mb-1"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          %
        </span>
      </div>
    </div>
  );
}
