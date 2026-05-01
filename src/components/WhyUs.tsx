"use client";
import { useEffect, useRef, useState } from "react";

const reasons = [
  { icon: "🏅", title: "Certified Engineers", desc: "Our team holds professional certifications and brings decades of combined field experience." },
  { icon: "⚡", title: "Fast Turnaround", desc: "We understand project deadlines. Our streamlined processes ensure timely delivery, always." },
  { icon: "💰", title: "Competitive Pricing", desc: "Quality infrastructure shouldn't break the bank. We offer the best value in the market." },
  { icon: "🔒", title: "Safety First", desc: "Every project is executed with strict safety protocols that exceed regulatory standards." },
  { icon: "📋", title: "End-to-End Service", desc: "From design and procurement to installation and maintenance — we handle everything." },
  { icon: "🌍", title: "Nigeria-Wide Coverage", desc: "Based in Port Harcourt, we serve clients across all six geopolitical zones of Nigeria." },
];

export default function WhyUs() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #050f08 0%, #030807 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Diagonal stripe bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(45deg, rgba(45,158,95,0.015) 0px, rgba(45,158,95,0.015) 1px, transparent 1px, transparent 60px)",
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
              gap: "8px",
              padding: "6px 18px",
              borderRadius: "50px",
              border: "1px solid rgba(45,158,95,0.3)",
              background: "rgba(45,158,95,0.08)",
              marginBottom: "20px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#4eca82", letterSpacing: "2px", fontWeight: 600 }}>
              WHY CHOOSE US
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
            The Ekuru & Sons <span className="gradient-text">Advantage</span>
          </h2>
          <p style={{ color: "#6b9b7d", fontSize: "17px", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            We combine expertise, reliability, and innovation to deliver infrastructure that lasts
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "24px",
            marginBottom: "80px",
          }}
        >
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className="glass"
              style={{
                borderRadius: "20px",
                padding: "32px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.7s ${i * 0.1}s ease`,
                borderColor: "rgba(255,255,255,0.08)",
                cursor: "default",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "16px",
                  background: "rgba(45,158,95,0.1)",
                  border: "1px solid rgba(45,158,95,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "26px",
                  marginBottom: "20px",
                }}
              >
                {r.icon}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#e8f5ee", marginBottom: "10px" }}>
                {r.title}
              </h3>
              <p style={{ color: "#6b9b7d", fontSize: "14px", lineHeight: 1.7 }}>{r.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="glass"
          style={{
            borderRadius: "28px",
            padding: "64px 48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s 0.6s ease",
            background: "linear-gradient(135deg, rgba(45,158,95,0.1) 0%, rgba(201,168,76,0.05) 100%)",
            border: "1px solid rgba(45,158,95,0.2)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "400px",
              height: "200px",
              background: "radial-gradient(ellipse, rgba(45,158,95,0.1) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
          <h3
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
              fontWeight: 700,
              color: "#e8f5ee",
              marginBottom: "16px",
              position: "relative",
            }}
          >
            Ready to Build Something <span className="gradient-text">Great?</span>
          </h3>
          <p style={{ color: "#8fb89e", fontSize: "17px", marginBottom: "36px", maxWidth: "480px", margin: "0 auto 36px", lineHeight: 1.7, position: "relative" }}>
            Get a free consultation and project quote from our engineering team today.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap", position: "relative" }}>
            <a
              href="#contact"
              style={{
                background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
                color: "white",
                padding: "16px 40px",
                borderRadius: "50px",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 700,
                transition: "all 0.3s ease",
                border: "1px solid rgba(78,202,130,0.3)",
              }}
            >
              Get Free Quote
            </a>
            <a
              href="tel:+2348100033105"
              style={{
                background: "rgba(255,255,255,0.05)",
                color: "#4eca82",
                padding: "16px 40px",
                borderRadius: "50px",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 700,
                transition: "all 0.3s ease",
                border: "1px solid rgba(78,202,130,0.2)",
              }}
            >
              📞 Call Us Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
