"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";

export default function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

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
      className="py-24"
      style={{
        background: "var(--accent-gold)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          {/* Text */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)",
              transition: "all 0.9s ease",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 700,
                color: "var(--bg-primary)",
                lineHeight: 1.1,
                marginBottom: "8px",
              }}
            >
              Stay in the know.
            </h3>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.88rem",
                color: "rgba(17, 17, 16, 0.65)",
                lineHeight: 1.7,
              }}
            >
              Drops, editorials, and exclusive access — delivered first.
            </p>
          </div>

          {/* Form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)",
              transition: "all 0.9s ease 0.2s",
              minWidth: "min(100%, 480px)",
            }}
          >
            {!submitted ? (
              <form
                onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
                className="flex gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  style={{
                    flex: 1,
                    background: "rgba(17, 17, 16, 0.12)",
                    border: "1px solid rgba(17, 17, 16, 0.3)",
                    color: "var(--bg-primary)",
                    padding: "14px 20px",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.85rem",
                    outline: "none",
                    transition: "border-color 0.3s",
                  }}
                  onFocus={(e) => (e.target.style.borderColor = "var(--bg-primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(17, 17, 16, 0.3)")}
                />
                <button
                  type="submit"
                  style={{
                    background: "var(--bg-primary)",
                    color: "var(--accent-gold)",
                    padding: "14px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: "pointer",
                    transition: "opacity 0.3s",
                  }}
                >
                  Subscribe
                  <ArrowRight size={13} />
                </button>
              </form>
            ) : (
              <div
                style={{
                  padding: "16px 24px",
                  background: "rgba(17, 17, 16, 0.12)",
                  border: "1px solid rgba(17, 17, 16, 0.2)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.2em",
                  color: "var(--bg-primary)",
                }}
              >
                ✦ Welcome to the inner circle.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
