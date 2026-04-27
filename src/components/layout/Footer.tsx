"use client";

import Link from "next/link";
import { Instagram, Twitter } from "lucide-react";
import Image from "next/image";
import logo from "../../assets/logo.png"; // Ensure the path is correct

const footerLinks = {
  brand: [
    { label: "About", href: "#about" },
    { label: "Lookbook", href: "#lookbook" },
    { label: "Press", href: "#" },
    { label: "Careers", href: "#" },
  ],
  shop: [
    { label: "Collection", href: "#collection" },
    { label: "New Arrivals", href: "#" },
    { label: "Size Guide", href: "#" },
    { label: "Sustainability", href: "#" },
  ],
  support: [
    { label: "Contact", href: "#contact" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "FAQ", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-20 pb-12">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div>
              <Image
                src={logo}
                alt="Embeded Wear Logo"
                width={180} // Footer logos are often slightly larger
                height={48}
                className="object-contain"
              />
            </div>
            <p
              style={{
                color: "var(--text-secondary)",
                fontSize: "0.85rem",
                lineHeight: 1.8,
                maxWidth: "280px",
              }}
            >
              Crafting garments at the intersection of raw design and refined
              craft. Born from the streets. Built for the discerning.
            </p>
            <div className="flex gap-4 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-4 !py-3"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline !px-4 !py-3"
                aria-label="Twitter"
              >
                <Twitter size={14} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--accent-gold)",
                  marginBottom: "20px",
                }}
              >
                {group}
              </h4>
              <ul className="flex flex-col gap-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="gold-underline"
                      style={{
                        fontSize: "0.82rem",
                        color: "var(--text-secondary)",
                        transition: "color 0.3s",
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="hr-gold mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontSize: "0.7rem",
              color: "var(--text-muted)",
              letterSpacing: "0.1em",
            }}
          >
            © {new Date().getFullYear()} EMBEDEDWEAR. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (t) => (
                <a key={t} href="#" className="footer-legal-link">
                  {t}
                </a>
              ),
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
