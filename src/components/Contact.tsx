"use client";
import { useEffect, useRef, useState } from "react";

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: "12px",
    padding: "14px 18px",
    color: "#e8f5ee",
    fontSize: "15px",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    transition: "border-color 0.3s ease",
  } as React.CSSProperties;

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#6b9b7d",
    marginBottom: "8px",
    letterSpacing: "0.5px",
  } as React.CSSProperties;

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #050f08 0%, #020a04 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(45,158,95,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "70px",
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
              GET IN TOUCH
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
            Start Your <span className="gradient-text">Project Today</span>
          </h2>
          <p style={{ color: "#6b9b7d", fontSize: "17px", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            Tell us about your project and we&apos;ll provide a free consultation and quote
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "48px",
            alignItems: "start",
          }}
          className="contact-grid"
        >
          {/* Left: Info */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-40px)",
              transition: "all 0.8s 0.2s ease",
            }}
          >
            {/* Address card */}
            <div
              className="glass"
              style={{ borderRadius: "24px", padding: "36px", marginBottom: "24px" }}
            >
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#e8f5ee",
                  marginBottom: "28px",
                }}
              >
                Contact Information
              </h3>

              {[
                {
                  icon: "📍",
                  title: "Address",
                  info: "23 Ogbogbo Close, Port Harcourt, Rivers State, Nigeria",
                },
                {
                  icon: "📞",
                  title: "Phone",
                  info: "+234 (0) 800 000 0000",
                },
                {
                  icon: "📧",
                  title: "Email",
                  info: "info@ekuruandsons.com",
                },
                {
                  icon: "⏰",
                  title: "Working Hours",
                  info: "Monday – Friday: 8AM – 6PM",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    display: "flex",
                    gap: "16px",
                    marginBottom: "24px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: "12px",
                      background: "rgba(45,158,95,0.1)",
                      border: "1px solid rgba(45,158,95,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", color: "#4eca82", fontWeight: 600, letterSpacing: "1px", marginBottom: "4px" }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: "14px", color: "#8fb89e", lineHeight: 1.5 }}>{item.info}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Services offered quick list */}
            <div className="glass" style={{ borderRadius: "20px", padding: "28px" }}>
              <h4 style={{ fontSize: "14px", fontWeight: 700, color: "#e8f5ee", marginBottom: "16px" }}>
                Our Services
              </h4>
              {[
                { icon: "⚡", label: "Transformer Installation" },
                { icon: "🏗️", label: "Building Materials Supply" },
                { icon: "💧", label: "Water Cleaning & Treatment" },
                { icon: "💡", label: "Street Light Installation" },
              ].map((s) => (
                <div
                  key={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 0",
                    borderBottom: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <span>{s.icon}</span>
                  <span style={{ fontSize: "14px", color: "#8fb89e" }}>{s.label}</span>
                  <span style={{ marginLeft: "auto", color: "#4eca82", fontSize: "12px" }}>→</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="glass"
            style={{
              borderRadius: "28px",
              padding: "48px",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "all 0.8s 0.3s ease",
            }}
          >
            {submitted ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: "64px", marginBottom: "20px" }}>✅</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 700, color: "#e8f5ee", marginBottom: "12px" }}>
                  Message Received!
                </h3>
                <p style={{ color: "#6b9b7d", fontSize: "16px", lineHeight: 1.7 }}>
                  Thank you for reaching out. Our team will get back to you within 24 hours with a free consultation.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
                  style={{
                    marginTop: "28px",
                    background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
                    color: "white",
                    padding: "14px 32px",
                    borderRadius: "50px",
                    border: "none",
                    fontSize: "15px",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontSize: "24px",
                    fontWeight: 700,
                    color: "#e8f5ee",
                    marginBottom: "8px",
                  }}
                >
                  Request a Free Quote
                </h3>
                <p style={{ color: "#6b9b7d", fontSize: "14px", marginBottom: "36px" }}>
                  Fill in the form and we&apos;ll respond within 24 hours
                </p>

                <form onSubmit={handleSubmit}>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="form-two-col">
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Doe"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email Address *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@company.com"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }} className="form-two-col">
                    <div>
                      <label style={labelStyle}>Phone Number</label>
                      <input
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+234 800 000 0000"
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Service Required *</label>
                      <select
                        required
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        style={{ ...inputStyle, cursor: "pointer" }}
                      >
                        <option value="" style={{ background: "#050f08" }}>Select a service</option>
                        <option value="transformer" style={{ background: "#050f08" }}>Transformer Installation</option>
                        <option value="building" style={{ background: "#050f08" }}>Building Materials Supply</option>
                        <option value="water" style={{ background: "#050f08" }}>Water Cleaning / Treatment</option>
                        <option value="streetlight" style={{ background: "#050f08" }}>Street Light Installation</option>
                        <option value="multiple" style={{ background: "#050f08" }}>Multiple Services</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: "28px" }}>
                    <label style={labelStyle}>Project Description *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your project — location, scope, timeline, and any specific requirements..."
                      style={{ ...inputStyle, resize: "vertical", minHeight: "120px" }}
                    />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
                      color: "white",
                      padding: "18px",
                      borderRadius: "14px",
                      border: "none",
                      fontSize: "16px",
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      fontFamily: "'DM Sans', sans-serif",
                      letterSpacing: "0.5px",
                    }}
                  >
                    Send Request for Free Quote ✈️
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        input:focus, textarea:focus, select:focus {
          border-color: rgba(45, 158, 95, 0.5) !important;
          box-shadow: 0 0 0 3px rgba(45, 158, 95, 0.1);
        }
        input::placeholder, textarea::placeholder { color: #3d5e4a; }
        option { background: #050f08; color: #e8f5ee; }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .form-two-col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
