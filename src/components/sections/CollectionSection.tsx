"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import image1 from "../../assets/img3.jpeg";
import image2 from "../../assets/img11.jpeg";
import image3 from "../../assets/img8.jpeg";
import image4 from "../../assets/img6.jpeg";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Solid Round Neck T-shirt",
    category: "DailyWear",
    price: "₹899",
    tag: "New",
    available: true,
    image: image1,
  },
  {
    id: 2,
    name: "Full Sleeve Sweatshirts",
    category: "Essentials",
    price: "₹1799",
    tag: "Bestseller",
    available: true,
    image: image2,
  },
  {
    id: 3,
    name: "Regular Fit Hooded Sweatshirt with Cap",
    category: "Top",
    price: "₹1,799",
    tag: "Coming Soon",
    available: false,
    image: image3,
  },
  {
    id: 4,
    name: "Unisex Warm Beanie Hat",
    category: "Outerwear",
    price: "₹799",
    tag: "Coming Soon",
    available: false,
    image: image4,
  },
];

export default function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Near your other useState hooks
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handleAddToCart = (id: number) => {
    setLoadingId(id);
    // Revert back to "Add to Cart" after 2 seconds
    setTimeout(() => setLoadingId(null), 2000);
  };

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="py-28 md:py-40"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div>
            <div
              className="flex items-center gap-4 mb-5"
              style={{
                opacity: visible ? 1 : 0,
                transition: "opacity 0.8s ease",
              }}
            >
              <div
                className="w-8 h-px"
                style={{ background: "var(--accent-gold)" }}
              />
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.35em",
                  textTransform: "uppercase",
                  color: "var(--accent-gold)",
                }}
              >
                SS25 Collection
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
                  transition:
                    "transform 1s cubic-bezier(0.16, 1, 0.3, 1) 0.1s, opacity 0.8s ease 0.1s",
                }}
              >
                The Debut{" "}
                <span
                  style={{
                    fontStyle: "italic",
                    color: "var(--accent-gold)",
                  }}
                >
                  Edit
                </span>
              </h2>
            </div>
          </div>

          <a
            href="#coming-soon"
            className="btn-outline"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.8s ease 0.4s",
            }}
          >
            View All
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="product-card"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `opacity 0.8s ease ${i * 0.12 + 0.2}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.12 + 0.2}s`,
              }}
            >
              {/* Image */}
              <div className="card-img relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={600}
                  height={600}
                  style={{
                    filter: product.available
                      ? "none"
                      : "grayscale(60%) brightness(0.6)",
                  }}
                />

                {/* Coming Soon overlay */}
                {!product.available && (
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center"
                    style={{
                      background: "rgba(17,17,16,0.55)",
                      backdropFilter: "blur(2px)",
                    }}
                  >
                    <Lock
                      size={20}
                      style={{
                        color: "var(--accent-gold)",
                        marginBottom: "10px",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.62rem",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                        color: "var(--accent-gold)",
                        border: "1px solid var(--accent-gold)",
                        padding: "6px 16px",
                      }}
                    >
                      Coming Soon
                    </span>
                  </div>
                )}

                {/* Tag badge */}
                <div
                  className="absolute top-3 left-3"
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.55rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color:
                      product.tag === "Coming Soon"
                        ? "var(--text-muted)"
                        : "var(--bg-primary)",
                    background:
                      product.tag === "Coming Soon"
                        ? "transparent"
                        : "var(--accent-gold)",
                    border:
                      product.tag === "Coming Soon"
                        ? "1px solid var(--border-medium)"
                        : "none",
                    padding: "4px 10px",
                  }}
                >
                  {product.tag}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.58rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    color: "var(--text-muted)",
                    marginBottom: "6px",
                  }}
                >
                  {product.category}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "var(--text-primary)",
                    marginBottom: "8px",
                  }}
                >
                  {product.name}
                </div>
                <div className="flex items-center justify-between">
                  <span
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "0.88rem",
                      fontWeight: 600,
                      color: product.available
                        ? "var(--accent-gold)"
                        : "var(--text-muted)",
                    }}
                  >
                    {product.available ? product.price : "TBA"}
                  </span>
                  {product.available && (
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      disabled={loadingId === product.id}
                      className="btn-primary !px-4 !py-2 !text-[0.6rem] relative overflow-hidden transition-all duration-300"
                      style={{
                        backgroundColor:
                          loadingId === product.id
                            ? "transparent"
                            : "var(--accent-gold)",
                        color:
                          loadingId === product.id
                            ? "var(--accent-gold)"
                            : "var(--bg-primary)",
                        border:
                          loadingId === product.id
                            ? "1px solid var(--accent-gold)"
                            : "none",
                        minWidth: "100px", // Keeps button size stable during text swap
                      }}
                    >
                      <span
                        className={`transition-all duration-300 ${loadingId === product.id ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
                      >
                        Add to Cart
                      </span>

                      {loadingId === product.id && (
                        <span
                          className="absolute inset-0 flex items-center justify-center animate-in fade-in zoom-in duration-300"
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.55rem",
                          }}
                        >
                          COMING SOON
                        </span>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          className="mt-12 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s ease 0.8s",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.2em",
              color: "var(--text-muted)",
            }}
          >
            ✦ More styles dropping with full launch — Join the waitlist below
          </p>
        </div>
      </div>
    </section>
  );
}
