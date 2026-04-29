"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import image4 from "../../assets/img23.jpeg";
import image5 from "../../assets/img4.jpeg";
import image6 from "../../assets/img24.jpeg";
import Image from "next/image";

const lookbookItems = [
  {
    id: 1,
    title: "The Uniform",
    subtitle: "Quiet authority",
    image: image4,
    size: "large",
  },
  {
    id: 2,
    title: "After Dark",
    subtitle: "Nocturnal edge",
    image: image5,
    size: "small",
  },
  {
    id: 3,
    title: "The Layer",
    subtitle: "Texture & depth",
    image: image6,
    size: "small",
  },
];

export default function LookbookSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="lookbook"
      className="py-28 md:py-40"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
          <div>
            <div
              className="flex items-center gap-4 mb-5"
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            >
              <div className="w-8 h-px" style={{ background: "var(--accent-gold)" }} />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "var(--accent-gold)",
                }}
              >
                Lookbook 2025
              </span>
            </div>
            <div className="overflow-hidden">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  fontWeight: 700,
                  color: "var(--text-primary)",
                  lineHeight: 1.05,
                  transform: visible ? "translateY(0)" : "translateY(100%)",
                  opacity: visible ? 1 : 0,
                  transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, opacity 0.8s ease 0.1s",
                }}
              >
                Wear the{" "}
                <span style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
                  Season
                </span>
              </h2>
            </div>
          </div>
          <a
            href="#"
            className="btn-outline"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.8s ease 0.4s",
            }}
          >
            Full Lookbook
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Large image */}
          <div
            className="relative overflow-hidden group"
            style={{
              aspectRatio: "3/4",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(40px)",
              transition: "opacity 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
            }}
          >
            <Image
              src={lookbookItems[0].image}
              alt={lookbookItems[0].title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                filter: "contrast(1.05)",
              }}
              className="group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(to top, rgba(17,17,16,0.8) 0%, transparent 50%)",
              }}
            />
            <div className="absolute bottom-8 left-8">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  color: "var(--accent-gold)",
                  marginBottom: "6px",
                }}
              >
                {lookbookItems[0].subtitle}
              </div>
              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  fontStyle: "italic",
                  color: "var(--text-primary)",
                }}
              >
                {lookbookItems[0].title}
              </h3>
            </div>
          </div>

          {/* Right column: 2 stacked */}
          <div className="flex flex-col gap-4">
            {lookbookItems.slice(1).map((item, i) => (
              <div
                key={item.id}
                className="relative overflow-hidden group flex-1"
                style={{
                  minHeight: "260px",
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(40px)",
                  transition: `opacity 0.9s ease ${0.35 + i * 0.15}s, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${0.35 + i * 0.15}s`,
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                    filter: "contrast(1.05)",
                    position: "absolute",
                    inset: 0,
                  }}
                  className="group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(17,17,16,0.75) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute bottom-6 left-6">
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.25em",
                      color: "var(--accent-gold)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.subtitle}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      fontStyle: "italic",
                      color: "var(--text-primary)",
                    }}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
