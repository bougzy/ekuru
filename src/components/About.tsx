"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const values = [
  { icon: "🎯", title: "Precision", desc: "Every project executed with meticulous attention to detail and engineering standards." },
  { icon: "🤝", title: "Integrity", desc: "Honest dealings, transparent pricing, and trustworthy partnerships since 2011." },
  { icon: "🚀", title: "Innovation", desc: "Embracing modern technologies for smarter, sustainable infrastructure solutions." },
  { icon: "⏱️", title: "Reliability", desc: "On-time delivery and responsive service you can count on every single time." },
];

export default function About() {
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
      id="about"
      ref={ref}
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #050f08 0%, #030807 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative ring */}
      <div
        className="animate-rotate"
        style={{
          position: "absolute",
          top: "50%",
          right: "-200px",
          transform: "translateY(-50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          border: "1px solid rgba(45,158,95,0.06)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          right: "-150px",
          transform: "translateY(-50%)",
          width: "450px",
          height: "450px",
          borderRadius: "50%",
          border: "1px solid rgba(201,168,76,0.05)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left: Visual */}
          <div
            style={{
              position: "relative",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-60px)",
              transition: "all 0.9s ease",
            }}
          >
            {/* Main card */}
            <div
              className="glass"
              style={{
                borderRadius: "28px",
                padding: "40px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Logo big */}
              <div
                style={{
                  width: 160,
                  height: 160,
                  borderRadius: "24px",
                  overflow: "hidden",
                  margin: "0 auto 28px",
                  border: "2px solid rgba(78,202,130,0.25)",
                  boxShadow: "0 0 60px rgba(45,158,95,0.25), inset 0 0 30px rgba(45,158,95,0.05)",
                }}
              >
                <Image src="/logo.jpeg" alt="Ekuru and Sons Resources" width={160} height={160} style={{ objectFit: "cover" }} />
              </div>

              <div style={{ textAlign: "center", marginBottom: "32px" }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#e8f5ee", marginBottom: "8px" }}>
                  Ekuru and Sons Resources
                </h3>
                <p style={{ color: "#6b9b7d", fontSize: "14px" }}>23 Ogbogbo Close, Port Harcourt, Rivers State</p>
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                {[
                  { n: "2011", label: "Founded" },
                  { n: "200+", label: "Projects" },
                  { n: "50+", label: "Clients" },
                  { n: "4", label: "Divisions" },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      borderRadius: "14px",
                      padding: "16px",
                      textAlign: "center",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#4eca82", lineHeight: 1 }}>
                      {s.n}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6b9b7d", marginTop: "6px", fontWeight: 500 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Shimmer line */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, transparent, #2d9e5f, #c9a84c, transparent)",
                  opacity: 0.6,
                }}
              />
            </div>

            {/* Floating cert badge */}
            <div
              className="glass animate-float"
              style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                borderRadius: "18px",
                padding: "16px 20px",
                border: "1px solid rgba(201,168,76,0.3)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "4px" }}>🏆</div>
              <div style={{ fontSize: "11px", color: "#c9a84c", fontWeight: 600, letterSpacing: "1px" }}>TRUSTED</div>
              <div style={{ fontSize: "10px", color: "#6b9b7d" }}>PARTNER</div>
            </div>
          </div>

          {/* Right: Content */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(60px)",
              transition: "all 0.9s 0.2s ease",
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
                ABOUT US
              </span>
            </div>

            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 700,
                color: "#e8f5ee",
                marginBottom: "24px",
                lineHeight: 1.2,
              }}
            >
              Nigeria&apos;s Trusted
              <br />
              <span className="gradient-text">Infrastructure Partner</span>
            </h2>

            <p style={{ color: "#8fb89e", fontSize: "16px", lineHeight: 1.8, marginBottom: "20px" }}>
              Founded in 2011 in Port Harcourt, Rivers State, Ekuru and Sons Resources has grown into one of Nigeria&apos;s most reliable engineering and procurement firms. We specialize in delivering robust infrastructure solutions that stand the test of time.
            </p>

            <p style={{ color: "#6b9b7d", fontSize: "15px", lineHeight: 1.8, marginBottom: "40px" }}>
              Our team of experienced engineers, procurement officers, and project managers work seamlessly to deliver projects on time, within budget, and to the highest technical standards. From transformer installation to water treatment, we bring expertise and commitment to every engagement.
            </p>

            {/* Values */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "36px" }}>
              {values.map((v, i) => (
                <div
                  key={v.title}
                  className="glass"
                  style={{
                    borderRadius: "16px",
                    padding: "18px",
                    opacity: visible ? 1 : 0,
                    transition: `opacity 0.6s ${0.4 + i * 0.1}s ease`,
                  }}
                >
                  <div style={{ fontSize: "22px", marginBottom: "8px" }}>{v.icon}</div>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#e8f5ee", marginBottom: "4px" }}>{v.title}</div>
                  <div style={{ fontSize: "12px", color: "#6b9b7d", lineHeight: 1.5 }}>{v.desc}</div>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              style={{
                display: "inline-block",
                background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
                color: "white",
                padding: "16px 36px",
                borderRadius: "50px",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
                transition: "all 0.3s ease",
              }}
            >
              Work With Us →
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
