"use client";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: "⚡",
    title: "Transformer Installation",
    tagline: "Power Infrastructure",
    color: "#f0d080",
    colorRgb: "240,208,128",
    description:
      "Expert installation of distribution and power transformers for industrial, commercial, and residential projects. Our certified engineers ensure safe, efficient, and compliant electrical infrastructure.",
    features: [
      "Distribution Transformers",
      "Step-up / Step-down Units",
      "Industrial Power Systems",
      "Maintenance & Testing",
      "Safety Compliance",
    ],
  },
  {
    icon: "🏗️",
    title: "Supply of Building Materials",
    tagline: "Construction Essentials",
    color: "#4eca82",
    colorRgb: "78,202,130",
    description:
      "Reliable supply of premium quality building materials for large-scale construction projects. We source and deliver on time, ensuring your projects never face delays.",
    features: [
      "Cement & Steel Rods",
      "Roofing Sheets & Tiles",
      "Pipes & Fittings",
      "Doors & Windows",
      "Bulk Project Supply",
    ],
  },
  {
    icon: "💧",
    title: "Water Cleaning / Treatment",
    tagline: "Clean Water Solutions",
    color: "#60b4f0",
    colorRgb: "96,180,240",
    description:
      "Comprehensive water treatment solutions for communities, industries, and commercial facilities. We install and maintain water purification systems that meet international quality standards.",
    features: [
      "Industrial Filtration",
      "Borehole Treatment",
      "Chemical Dosing Systems",
      "Water Quality Testing",
      "Maintenance Contracts",
    ],
  },
  {
    icon: "💡",
    title: "Street Light Installation",
    tagline: "Urban Illumination",
    color: "#e8a840",
    colorRgb: "232,168,64",
    description:
      "Modern LED and solar street lighting solutions for roads, estates, campuses, and public spaces. We design, supply, and install complete lighting systems for enhanced safety and visibility.",
    features: [
      "LED Street Lights",
      "Solar-Powered Systems",
      "Estate & Road Lighting",
      "Control Systems",
      "Energy Efficiency Audit",
    ],
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      style={{
        padding: "120px 0",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(180deg, #050f08 0%, #071208 50%, #050f08 100%)",
      }}
    >
      {/* Background decorations */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(45,158,95,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "80px",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.8s ease",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 18px",
              borderRadius: "50px",
              border: "1px solid rgba(45,158,95,0.3)",
              background: "rgba(45,158,95,0.08)",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#4eca82", letterSpacing: "2px", fontWeight: 600 }}>
              WHAT WE DO
            </span>
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              marginBottom: "20px",
              color: "#e8f5ee",
            }}
          >
            Our Core <span className="gradient-text">Services</span>
          </h2>
          <p style={{ color: "#6b9b7d", fontSize: "17px", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Delivering integrated engineering solutions that power growth across Nigeria
          </p>
        </div>

        {/* Services grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {services.map((service, i) => (
            <div
              key={service.title}
              className="service-card glass"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              style={{
                borderRadius: "24px",
                padding: "36px 28px",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(60px)",
                transition: `opacity 0.7s ${i * 0.15}s ease, transform 0.7s ${i * 0.15}s ease, box-shadow 0.4s ease, border-color 0.4s ease`,
                borderColor: active === i ? `rgba(${service.colorRgb}, 0.4)` : "rgba(255,255,255,0.1)",
              }}
            >
              {/* Gradient overlay on hover */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `radial-gradient(circle at top left, rgba(${service.colorRgb}, 0.08) 0%, transparent 60%)`,
                  opacity: active === i ? 1 : 0,
                  transition: "opacity 0.4s ease",
                  pointerEvents: "none",
                }}
              />

              {/* Icon */}
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "16px",
                  background: `rgba(${service.colorRgb}, 0.12)`,
                  border: `1px solid rgba(${service.colorRgb}, 0.25)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "32px",
                  marginBottom: "24px",
                  transition: "transform 0.3s ease",
                  transform: active === i ? "scale(1.1) rotate(-5deg)" : "none",
                }}
              >
                {service.icon}
              </div>

              {/* Tag */}
              <div style={{ fontSize: "11px", color: service.color, letterSpacing: "2px", fontWeight: 600, marginBottom: "10px" }}>
                {service.tagline}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#e8f5ee",
                  marginBottom: "14px",
                  lineHeight: 1.3,
                }}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p style={{ color: "#6b9b7d", fontSize: "14px", lineHeight: 1.7, marginBottom: "24px" }}>
                {service.description}
              </p>

              {/* Features */}
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                {service.features.map((f) => (
                  <li key={f} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: service.color,
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ fontSize: "13px", color: "#8fb89e" }}>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom CTA */}
              <div
                style={{
                  marginTop: "28px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(255,255,255,0.07)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <a
                  href="#contact"
                  style={{
                    fontSize: "13px",
                    color: service.color,
                    textDecoration: "none",
                    fontWeight: 600,
                    letterSpacing: "0.5px",
                  }}
                >
                  Request Service →
                </a>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: `rgba(${service.colorRgb}, 0.1)`,
                    border: `1px solid rgba(${service.colorRgb}, 0.3)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                  }}
                >
                  {service.icon}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .service-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.5) !important;
        }
      `}</style>
    </section>
  );
}
