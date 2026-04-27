"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag } from "lucide-react";
import logo from "../../assets/logo.png";
import Image from "next/image"; 

const navLinks = [
  { label: "Collection", href: "#collection" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(17, 17, 16, 0.94)"
            : "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled
            ? "1px solid rgba(232, 230, 224, 0.06)"
            : "none",
        }}
      >
        <nav className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-[72px]">
          {/* Logo */}
         <Link href="/" className="flex items-center">
  <Image 
    src={logo} 
    alt="Embeded Wear Logo" 
    width={150} // Adjust width as needed
    height={40}  // Adjust height as needed
    className="object-contain"
    priority // This ensures the logo loads immediately
  />
</Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="nav-link-hero"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <a
              href="#collection"
              className="hidden md:flex items-center gap-2 nav-link-hero"
              aria-label="Shop"
            >
              <ShoppingBag size={16} />
              <span
                style={{
                  fontSize: "0.68rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                Shop
              </span>
            </a>
            <div
              style={{
                width: "1px",
                height: "16px",
                background: "rgba(255,255,255,0.25)",
              }}
              className="hidden md:block"
            />
            <button
              className="md:hidden"
              style={{ color: "#ffffff" }}
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-[100] flex flex-col transition-all duration-500"
        style={{
          background: "var(--bg-primary)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-[var(--border-subtle)]">
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.35rem",
              fontWeight: 700,
              letterSpacing: "0.25em",
              color: "var(--text-primary)",
            }}
          >
            Embeded
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ color: "var(--text-primary)" }}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        <div className="flex flex-col gap-2 px-6 pt-12">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.2rem, 8vw, 3.5rem)",
                fontStyle: "italic",
                color: "var(--text-primary)",
                borderBottom: "1px solid var(--border-subtle)",
                paddingBottom: "16px",
                marginBottom: "8px",
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.5s ease ${i * 0.08 + 0.1}s, transform 0.5s ease ${i * 0.08 + 0.1}s`,
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div
          className="px-6 mt-auto mb-12"
          style={{ color: "var(--text-muted)", fontSize: "0.72rem", letterSpacing: "0.2em" }}
        >
          © 2025 EMBEDEDWEAR
        </div>
      </div>
    </>
  );
}