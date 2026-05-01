"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(78, 202, 130, ${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(45, 158, 95, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "linear-gradient(135deg, #020a04 0%, #050f08 40%, #081a0e 100%)",
      }}
    >
      {/* Animated canvas */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />

      {/* Orb lights */}
      <div
        className="animate-orb"
        style={{
          position: "absolute",
          top: "15%",
          right: "10%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(45,158,95,0.18) 0%, transparent 70%)",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          left: "5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
        className="animate-pulse-glow"
      />

      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(45,158,95,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(45,158,95,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "120px 24px 80px",
          position: "relative",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left content */}
        <div>
          {/* Badge */}
          <div
            className="glass"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 20px",
              borderRadius: "50px",
              marginBottom: "32px",
              animation: "slideUp 0.8s ease forwards",
            }}
          >
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4eca82", animation: "pulseGlow 2s infinite" }} />
            <span style={{ fontSize: "13px", color: "#4eca82", fontWeight: 500, letterSpacing: "1px" }}>
              EST. 2011 · PORT HARCOURT, NIGERIA
            </span>
          </div>

          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              marginBottom: "24px",
              animation: "slideUp 0.8s 0.2s ease both",
            }}
          >
            Engineering
            <br />
            <span className="gradient-text">Excellence</span>
            <br />
            Built to Last
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "#8fb89e",
              lineHeight: 1.7,
              marginBottom: "40px",
              maxWidth: "480px",
              animation: "slideUp 0.8s 0.4s ease both",
            }}
          >
            Ekuru & Sons Resources delivers world-class infrastructure solutions — from transformer installation to water treatment — powering Nigeria&apos;s development.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", animation: "slideUp 0.8s 0.6s ease both" }}>
            <a
              href="#services"
              style={{
                background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
                color: "white",
                padding: "16px 36px",
                borderRadius: "50px",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
                transition: "all 0.3s ease",
                display: "inline-block",
                border: "1px solid rgba(78,202,130,0.3)",
              }}
            >
              Explore Services
            </a>
            <a
              href="#contact"
              style={{
                background: "rgba(255,255,255,0.05)",
                color: "#4eca82",
                padding: "16px 36px",
                borderRadius: "50px",
                textDecoration: "none",
                fontSize: "15px",
                fontWeight: 600,
                transition: "all 0.3s ease",
                display: "inline-block",
                border: "1px solid rgba(78,202,130,0.3)",
                backdropFilter: "blur(10px)",
              }}
            >
              Contact Us →
            </a>
          </div>

          {/* Stats row */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "60px",
              animation: "slideUp 0.8s 0.8s ease both",
              flexWrap: "wrap",
            }}
          >
            {[
              { number: "14+", label: "Years Experience" },
              { number: "200+", label: "Projects Done" },
              { number: "4", label: "Core Services" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "2.2rem",
                    fontWeight: 700,
                    color: "#4eca82",
                    lineHeight: 1,
                  }}
                >
                  {stat.number}
                </div>
                <div style={{ fontSize: "13px", color: "#6b9b7d", marginTop: "4px", fontWeight: 500 }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div style={{ position: "relative", animation: "slideUp 0.8s 0.3s ease both" }} className="hero-visual">
          {/* Main glass card */}
          <div
            className="glass"
            style={{
              borderRadius: "24px",
              padding: "32px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Logo centered */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "20px",
                  overflow: "hidden",
                  margin: "0 auto 16px",
                  border: "2px solid rgba(78,202,130,0.3)",
                  boxShadow: "0 0 40px rgba(45,158,95,0.3)",
                }}
              >
                <Image src="/logo.jpeg" alt="Ekuru and Sons" width={120} height={120} style={{ objectFit: "cover" }} />
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#e8f5ee" }}>
                EKURU AND SONS
              </div>
              <div style={{ fontSize: "12px", letterSpacing: "4px", color: "#4eca82", marginTop: "4px" }}>RESOURCES</div>
            </div>

            {/* Service icons grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {[
                { icon: "⚡", label: "Transformer Installation" },
                { icon: "🏗️", label: "Building Materials" },
                { icon: "💧", label: "Water Treatment" },
                { icon: "💡", label: "Street Lighting" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "14px",
                    padding: "16px 12px",
                    textAlign: "center",
                    transition: "all 0.3s ease",
                    cursor: "default",
                  }}
                >
                  <div style={{ fontSize: "28px", marginBottom: "8px" }}>{s.icon}</div>
                  <div style={{ fontSize: "12px", color: "#8fb89e", fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Floating badge */}
          <div
            className="glass animate-float"
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              borderRadius: "16px",
              padding: "14px 18px",
              textAlign: "center",
              border: "1px solid rgba(201,168,76,0.3)",
            }}
          >
            <div style={{ fontSize: "24px", fontWeight: 800, color: "#c9a84c", fontFamily: "'Playfair Display', serif" }}>ISO</div>
            <div style={{ fontSize: "10px", color: "#8fb89e", letterSpacing: "1px" }}>CERTIFIED</div>
          </div>

          {/* Floating bottom badge */}
          <div
            className="glass"
            style={{
              position: "absolute",
              bottom: "-16px",
              left: "20px",
              borderRadius: "14px",
              padding: "12px 20px",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid rgba(78,202,130,0.2)",
              animation: "float 7s 1s ease-in-out infinite",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4eca82" }} />
            <span style={{ fontSize: "13px", color: "#b8d4c2", fontWeight: 500 }}>Rivers State, Nigeria</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          animation: "float 2s ease-in-out infinite",
        }}
      >
        <span style={{ fontSize: "11px", color: "#4b7a5a", letterSpacing: "2px" }}>SCROLL</span>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, #4eca82, transparent)" }} />
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-visual { display: none !important; }
        }
      `}</style>
    </section>
  );
}
