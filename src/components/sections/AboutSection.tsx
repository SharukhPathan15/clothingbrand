"use client";

import { useRef, useEffect, useState } from "react";
import image4 from "../../assets/img16.jpeg";
import Image from "next/image";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: "var(--bg-secondary)" }}
    >
      {/* Background large text */}
      <div
        className="absolute -top-8 left-0 select-none pointer-events-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(8rem, 25vw, 22rem)",
          fontWeight: 900,
          color: "rgba(232, 230, 224, 0.025)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        VOID
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Label */}
        

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: headline */}
          <div>
            <div className="overflow-hidden mb-2">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: "var(--text-primary)",
                  transform: visible ? "translateY(0)" : "translateY(100%)",
                  opacity: visible ? 1 : 0,
                  transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, opacity 0.6s ease 0.1s",
                }}
              >
                The
              </h2>
            </div>
            <div className="overflow-hidden mb-2">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  fontStyle: "italic",
                  color: "transparent",
                  WebkitTextStroke: "1.5px var(--accent-gold)",
                  transform: visible ? "translateY(0)" : "translateY(100%)",
                  opacity: visible ? 1 : 0,
                  transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s, opacity 0.6s ease 0.2s",
                }}
              >
                Identity
              </h2>
            </div>
            <div className="overflow-hidden mb-10">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: "var(--text-primary)",
                  transform: visible ? "translateY(0)" : "translateY(100%)",
                  opacity: visible ? 1 : 0,
                  transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s, opacity 0.6s ease 0.3s",
                }}
              >
                Approach.
              </h2>
            </div>

            {/* Stats inline */}
            <div
              className="flex gap-10"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(20px)",
                transition: "all 0.8s ease 0.7s",
              }}
            >
              {[
                { num: "100%", label: "Premium Materials" },
                { num: "2026", label: "Founded" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.8rem",
                      fontStyle: "italic",
                      color: "var(--accent-gold)",
                      lineHeight: 1,
                    }}
                  >
                    {stat.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.2em",
                      color: "var(--text-muted)",
                      marginTop: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: text + image */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(40px)",
              transition: "all 1s ease 0.4s",
            }}
          >
            {/* Image */}
            <div
              className="relative mb-10 overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <Image
      src={image4}
      alt="Craftsmanship"
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: "grayscale(20%) contrast(1.05)",
      }}
    />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top right, rgba(17,17,16,0.4), transparent)",
                }}
              />
              <div
                className="absolute bottom-5 right-5"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  color: "var(--accent-gold)",
                  border: "1px solid var(--accent-gold)",
                  padding: "6px 12px",
                }}
              >
                ATELIER QUALITY
              </div>
            </div>

            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                lineHeight: 2,
                marginBottom: "20px",
              }}
            >
              EmbededStudio was conceived in the quiet spaces between trends — where 
              permanence matters more than virality. We believe clothing should 
              outlast the moment it was bought for.
            </p>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.92rem",
                lineHeight: 2,
              }}
            >
              Every piece is made with intentionality: premium fabrics sourced 
              responsibly, cuts that respect the body, and details that reward 
              the wearer who notices them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
