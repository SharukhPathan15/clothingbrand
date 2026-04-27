export default function MarqueeSection() {
  const items = [
    "Premium Clothing",
    "✦",
    "SS25 Collection",
    "✦",
    "Crafted in Quality",
    "✦",
    "Wear The Void",
    "✦",
    "Limited Edition",
    "✦",
    "Raw Design",
    "✦",
    "Refined Craft",
    "✦",
  ];

  const doubled = [...items, ...items];

  return (
    <section
      className="py-5 overflow-hidden"
      style={{
        background: "var(--accent-gold)",
        borderTop: "none",
      }}
    >
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {doubled.map((item, i) => (
            <span
              key={i}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--bg-primary)",
                padding: "0 24px",
                whiteSpace: "nowrap",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
