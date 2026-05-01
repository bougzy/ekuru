"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? "12px 0" : "20px 0",
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(5, 15, 8, 0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(45, 158, 95, 0.2)"
          : "none",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
          <div style={{ width: 48, height: 48, borderRadius: "10px", overflow: "hidden", border: "1px solid rgba(45,158,95,0.4)" }}>
            <Image src="/logo.jpeg" alt="Ekuru and Sons Logo" width={48} height={48} style={{ objectFit: "cover" }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "16px", color: "#e8f5ee", lineHeight: 1.1 }}>
              EKURU & SONS
            </div>
            <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#4eca82", fontWeight: 500 }}>
              RESOURCES
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "36px", alignItems: "center" }} className="desktop-nav">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nav-link"
              style={{ color: "#b8d4c2", textDecoration: "none", fontSize: "14px", fontWeight: 500, letterSpacing: "0.5px" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            style={{
              background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
              color: "white",
              padding: "10px 24px",
              borderRadius: "50px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              transition: "all 0.3s ease",
              border: "1px solid rgba(45,158,95,0.4)",
            }}
          >
            Get Quote
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", display: "none" }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <div style={{ width: 24, height: 2, background: "#4eca82", marginBottom: 5, transition: "all 0.3s ease", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <div style={{ width: 24, height: 2, background: "#4eca82", marginBottom: 5, opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: 24, height: 2, background: "#4eca82", transition: "all 0.3s ease", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(5, 15, 8, 0.97)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(45,158,95,0.2)",
            padding: "20px 24px 30px",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                color: "#b8d4c2",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              display: "block",
              marginTop: "20px",
              background: "linear-gradient(135deg, #2d9e5f, #1a6b3a)",
              color: "white",
              padding: "14px 24px",
              borderRadius: "50px",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            Get a Free Quote
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
