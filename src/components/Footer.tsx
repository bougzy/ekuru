import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#020a04",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "80px 0 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* top glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "2px",
          background: "linear-gradient(90deg, transparent, #2d9e5f, #c9a84c, transparent)",
          opacity: 0.4,
        }}
      />

      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "48px",
            marginBottom: "64px",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: 48, height: 48, borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(45,158,95,0.3)" }}>
                <Image src="/logo.jpeg" alt="Logo" width={48} height={48} style={{ objectFit: "cover" }} />
              </div>
              <div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "15px", color: "#e8f5ee" }}>EKURU & SONS</div>
                <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#4eca82", fontWeight: 500 }}>RESOURCES</div>
              </div>
            </div>
            <p style={{ color: "#4b7a5a", fontSize: "14px", lineHeight: 1.8, maxWidth: "280px", marginBottom: "24px" }}>
              Delivering world-class engineering and infrastructure solutions across Nigeria since 2011. Power, water, light, and construction — all under one roof.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {["LinkedIn", "Twitter", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "10px",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4b7a5a",
                    fontSize: "12px",
                    textDecoration: "none",
                    transition: "all 0.3s ease",
                    fontWeight: 600,
                  }}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#e8f5ee", letterSpacing: "1px", marginBottom: "20px" }}>SERVICES</h4>
            {[
              "Transformer Installation",
              "Building Materials",
              "Water Treatment",
              "Street Lighting",
            ].map((s) => (
              <a
                key={s}
                href="#services"
                style={{
                  display: "block",
                  color: "#4b7a5a",
                  fontSize: "14px",
                  textDecoration: "none",
                  marginBottom: "12px",
                  transition: "color 0.3s ease",
                }}
              >
                {s}
              </a>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#e8f5ee", letterSpacing: "1px", marginBottom: "20px" }}>COMPANY</h4>
            {["About Us", "Our Projects", "Contact", "Privacy Policy"].map((s) => (
              <a
                key={s}
                href={`#${s.toLowerCase().replace(/ /g, "")}`}
                style={{
                  display: "block",
                  color: "#4b7a5a",
                  fontSize: "14px",
                  textDecoration: "none",
                  marginBottom: "12px",
                  transition: "color 0.3s ease",
                }}
              >
                {s}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#e8f5ee", letterSpacing: "1px", marginBottom: "20px" }}>CONTACT</h4>
            <div style={{ color: "#4b7a5a", fontSize: "14px", lineHeight: 1.8 }}>
              <p style={{ marginBottom: "12px" }}>📍 23 Ogbogbo Close</p>
              <p style={{ marginBottom: "12px" }}>Port Harcourt, Rivers State</p>
              <p style={{ marginBottom: "12px" }}>📞 +234 800 000 0000</p>
              <p>📧 info@ekuruandsons.com</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", marginBottom: "32px" }} />

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <p style={{ color: "#3d5e4a", fontSize: "13px" }}>
            © {year} Ekuru and Sons Resources. All rights reserved.
          </p>
          <p style={{ color: "#3d5e4a", fontSize: "13px" }}>
            Port Harcourt, Rivers State, Nigeria
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
