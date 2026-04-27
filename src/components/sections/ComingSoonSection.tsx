"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

const launchDate = new Date("2027-01-01T00:00:00");

function TimerUnit({ label, value }: { label: string; value: number }) {
  const [flipping, setFlipping] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      setFlipping(true);
      const t = setTimeout(() => setFlipping(false), 400);
      prevValue.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const display = String(value).padStart(2, "0");

  return (
    <div className="flex flex-col items-center">
      {/* Card with flip animation */}
      <div
        style={{
          position: "relative",
          width: "clamp(72px, 15vw, 130px)",
          height: "clamp(80px, 16vw, 144px)",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            inset: "-8px",
            background:
              "radial-gradient(ellipse at center, rgba(122,205,84,0.18) 0%, transparent 70%)",
            borderRadius: "4px",
            filter: "blur(8px)",
            animation: "timerPulse 2s ease-in-out infinite",
          }}
        />

        {/* Main tile */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            background: "linear-gradient(160deg, #1e1e1c 0%, #141413 100%)",
            border: "1px solid rgba(122,205,84,0.22)",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
          }}
        >
          {/* Horizontal split line */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              right: 0,
              height: "1px",
              background: "rgba(0,0,0,0.6)",
              zIndex: 3,
            }}
          />

          {/* Top half shade */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "50%",
              background: "rgba(0,0,0,0.12)",
              zIndex: 2,
            }}
          />

          {/* Number */}
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.2rem, 7vw, 5rem)",
              fontWeight: 900,
              fontStyle: "italic",
              color: "var(--accent-gold)",
              lineHeight: 1,
              letterSpacing: "-0.02em",
              position: "relative",
              zIndex: 4,
              transition: flipping
                ? "transform 0.2s ease, opacity 0.2s ease"
                : "none",
              transform: flipping
                ? "translateY(-4px) scale(0.96)"
                : "translateY(0) scale(1)",
              opacity: flipping ? 0.5 : 1,
            }}
          >
            {display}
          </span>

          {/* Corner accent */}
          <div
            style={{
              position: "absolute",
              top: "8px",
              right: "8px",
              width: "6px",
              height: "6px",
              borderTop: "1.5px solid rgba(122,205,84,0.5)",
              borderRight: "1.5px solid rgba(122,205,84,0.5)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "8px",
              left: "8px",
              width: "6px",
              height: "6px",
              borderBottom: "1.5px solid rgba(122,205,84,0.5)",
              borderLeft: "1.5px solid rgba(122,205,84,0.5)",
            }}
          />
        </div>
      </div>

      {/* Label */}
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.58rem",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          marginTop: "12px",
          textAlign: "center",
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function ComingSoonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const timeLeft = useCountdown(launchDate);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-48 overflow-hidden"
      style={{ background: "var(--bg-primary)" }}
      id="coming-soon"
    >
      {/* Atmospheric background */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% 0%, rgba(122,205,84,0.05) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 50% 100%, rgba(122,205,84,0.03) 0%, transparent 60%)
          `,
        }}
      />

      {/* Big watermark text */}
      <div
        className="absolute bottom-0 left-0 right-0 text-center pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(6rem, 20vw, 18rem)",
          fontWeight: 900,
          color: "transparent",
          WebkitTextStroke: "1px rgba(232, 230, 224, 0.035)",
          lineHeight: 0.8,
          letterSpacing: "-0.02em",
        }}
      >
        COMING
      </div>

      <div
        className="relative z-10 max-w-[900px] mx-auto px-6 md:px-12 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        {/* Label */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, var(--accent-gold))",
              maxWidth: "80px",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--accent-gold)",
            }}
          >
            Coming Soon
          </span>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to left, transparent, var(--accent-gold))",
              maxWidth: "80px",
            }}
          />
        </div>

        {/* Headline */}
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.8rem, 7vw, 6.5rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            color: "var(--text-primary)",
            marginBottom: "16px",
            letterSpacing: "-0.01em",
          }}
        >
          Full Launch
          <br />
          <span style={{ fontStyle: "italic", color: "var(--accent-gold)" }}>
            Winter 2026
          </span>
        </h2>

        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.92rem",
            lineHeight: 1.9,
            maxWidth: "480px",
            margin: "0 auto 56px",
            letterSpacing: "0.02em",
          }}
        >
          The complete collection goes live January 2027. Join the inner circle
          for early access, exclusive drops, and launch pricing.
        </p>

        {/* DRAMATIC COUNTDOWN */}
        <div
          className="flex justify-center items-start mb-14"
          style={{ gap: "clamp(12px, 3vw, 28px)" }}
        >
          {timeUnits.map(({ label, value }, i) => (
            <div
              key={label}
              className="flex items-start"
              style={{ gap: "clamp(12px, 3vw, 28px)" }}
            >
              <TimerUnit label={label} value={value} />
              {i < timeUnits.length - 1 && (
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.8rem, 5vw, 4rem)",
                    fontWeight: 900,
                    color: "var(--accent-gold)",
                    lineHeight: 1,
                    opacity: 0.6,
                    marginTop: "clamp(20px, 4vw, 36px)",
                    animation: "colonBlink 1s ease-in-out infinite",
                  }}
                >
                  :
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Email form */}
        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setSubmitted(true);
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-[480px] mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              style={{
                flex: 1,
                background: "var(--bg-card)",
                border: "1px solid var(--border-medium)",
                color: "var(--text-primary)",
                padding: "15px 20px",
                fontFamily: "var(--font-body)",
                fontSize: "0.84rem",
                outline: "none",
                transition: "border-color 0.3s, box-shadow 0.3s",
                letterSpacing: "0.02em",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--accent-gold)";
                e.target.style.boxShadow = "0 0 0 3px rgba(122,205,84,0.08)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border-medium)";
                e.target.style.boxShadow = "none";
              }}
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Join Waitlist
              <ArrowRight size={14} />
            </button>
          </form>
        ) : (
          <div
            style={{
              border: "1px solid var(--accent-gold)",
              padding: "18px 32px",
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--accent-gold)",
            }}
          >
            ✦ You&apos;re on the list. We&apos;ll be in touch.
          </div>
        )}

        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.6rem",
            color: "var(--text-muted)",
            letterSpacing: "0.15em",
            marginTop: "16px",
          }}
        >
          No spam. Unsubscribe anytime. Early access guaranteed.
        </p>
      </div>

      <style>{`
        @keyframes timerPulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes colonBlink {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 0.15; }
        }
      `}</style>
    </section>
  );
}
