"use client";

import { useRef, useEffect, useState } from "react";

const stats = [
  { number: "100", suffix: "%", label: "Premium Fabrics", sub: "Ethically sourced materials" },
  { number: "12", suffix: "+", label: "Signature Pieces", sub: "In the debut collection" },
  { number: "99", suffix: "Days", label: "Design Process", sub: "Days in the making" },
  { number: "∞", suffix: "", label: "Wearability", sub: "Timeless, not seasonal" },
];

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{
        background: "var(--bg-card)",
        borderTop: "1px solid var(--border-subtle)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,169,110,0.04), transparent)",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px"
          style={{ background: "var(--border-subtle)" }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-12 px-6 text-center"
              style={{
                background: "var(--bg-card)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.8s ease ${i * 0.12}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12}s`,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(3rem, 6vw, 5.5rem)",
                  fontStyle: "italic",
                  fontWeight: 700,
                  color: "var(--accent-gold)",
                  lineHeight: 1,
                  marginBottom: "4px",
                }}
              >
                {stat.number}
                <span style={{ fontSize: "0.5em" }}>{stat.suffix}</span>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--text-primary)",
                  marginBottom: "6px",
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.05em",
                }}
              >
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
