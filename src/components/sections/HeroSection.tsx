"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Parallax on scroll
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const onScroll = () => {
      const y = window.scrollY;
      const bg = hero.querySelector(".hero-bg") as HTMLElement;
      if (bg) bg.style.transform = `translateY(${y * 0.35}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Background image with parallax */}
      <div
        className="hero-bg absolute inset-0 will-change-transform"
        style={{
          background: `
            linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(17,17,16,0.55) 50%, rgba(17,17,16,1) 100%),
            url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=80') center/cover no-repeat
          `,
        }}
      />

      {/* Vertical text label — right */}
      <div
        className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3"
        style={{ writingMode: "vertical-rl" }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.25em",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          EST. 2026 — PREMIUM CLOTHING
        </span>
      </div>

      {/* Vertical text label — left */}
      <div
        className="absolute left-8 top-1/2 hidden lg:flex flex-col items-center gap-3"
        style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            letterSpacing: "0.25em",
            color: "rgba(255,255,255,0.4)",
          }}
        >
          SS25 COLLECTION — EMBEDEDWEAR
        </span>
      </div>

      {/* Floating badge */}
      <div
        className="absolute top-28 right-8 md:right-16 lg:right-24"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(-20px)",
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.8s",
        }}
      >
        <div
          className="flex flex-col items-center justify-center w-20 h-20 md:w-24 md:h-24 rounded-full"
          style={{
            border: "1px solid var(--accent-gold)",
            background: "rgba(17,17,16,0.3)",
            backdropFilter: "blur(8px)",
            animation: "float 5s ease-in-out infinite",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.5rem",
              letterSpacing: "0.15em",
              color: "var(--accent-gold)",
              textAlign: "center",
              lineHeight: 1.6,
            }}
          >
            NEW
            <br />
            ARRIVAL
            <br />
            2026
          </span>
        </div>
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-24 md:pb-32">
        {/* Eyebrow */}
        <div
          className="mb-4 mt-20 md:mt-0"
          style={{
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.8s ease 0.3s",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.68rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--accent-gold)",
            }}
          >
            ✦ Debut Collection — Winter / Spring 2027
          </span>
        </div>

        {/* Headline */}
        <div className="overflow-hidden mb-2">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              lineHeight: 0.92,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              transform: loaded ? "translateY(0)" : "translateY(110%)",
              fontSize: "clamp(3.2rem, 12vw, 12rem)",
              opacity: loaded ? 1 : 0,
              transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, opacity 0.8s ease 0.2s",
            }}
          >
            embeded
          </h1>
        </div>
        <div className="overflow-hidden mb-2">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              lineHeight: 0.92,
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(255,255,255,0.55)",
              letterSpacing: "-0.02em",
              fontSize: "clamp(3.2rem, 12vw, 12rem)",
              fontStyle: "italic",
              transform: loaded ? "translateY(0)" : "translateY(110%)",
              opacity: loaded ? 1 : 0,
              transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.35s, opacity 0.8s ease 0.35s",
            }}
          >
            Your
          </h1>
        </div>
        <div className="overflow-hidden mb-12">
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              lineHeight: 0.92,
              fontSize: "clamp(3.2rem, 12vw, 12rem)",
              color: "var(--accent-gold)",
              letterSpacing: "-0.02em",
              transform: loaded ? "translateY(0)" : "translateY(110%)",
              opacity: loaded ? 1 : 0,
              transition: "transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.5s, opacity 0.8s ease 0.5s",
            }}
          >
            Identity
          </h1>
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease 0.9s",
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.72)",
              fontSize: "0.9rem",
              lineHeight: 1.85,
              maxWidth: "340px",
              letterSpacing: "0.02em",
            }}
          >
            Garments crafted at the intersection of raw design and refined craft.
            For those who wear silence louder than noise.
          </p>

          <div className="flex items-center gap-5">
            <a href="#collection" className="btn-primary">
              Explore Collection
              <ArrowDown size={14} />
            </a>
            <a href="#lookbook" className="btn-outline hidden sm:inline-flex" style={{ color: "#ffffff", borderColor: "rgba(255,255,255,0.3)" }}>
              Lookbook
            </a>
          </div>
        </div>

        
      </div>
    </section>
  );
}