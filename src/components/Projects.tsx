"use client";
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Industrial Transformer Grid",
    category: "Power Infrastructure",
    location: "Port Harcourt, Rivers State",
    year: "2023",
    description: "Installation of 500KVA distribution transformer network for an industrial estate, powering 40+ manufacturing units.",
    icon: "⚡",
    color: "#f0d080",
    colorRgb: "240,208,128",
    tags: ["Transformer", "Industrial", "500KVA"],
  },
  {
    title: "Residential Estate Lighting",
    category: "Street Lighting",
    location: "GRA Phase 2, Port Harcourt",
    year: "2023",
    description: "Complete LED street lighting installation across a 200-unit residential estate with smart control systems.",
    icon: "💡",
    color: "#e8a840",
    colorRgb: "232,168,64",
    tags: ["LED", "Solar", "Smart Control"],
  },
  {
    title: "Community Water Treatment Plant",
    category: "Water Treatment",
    location: "Obio-Akpor, Rivers State",
    year: "2022",
    description: "Design and installation of a 50,000-litre/day water treatment facility serving a community of 5,000 residents.",
    icon: "💧",
    color: "#60b4f0",
    colorRgb: "96,180,240",
    tags: ["Filtration", "Community", "50KL/day"],
  },
  {
    title: "Commercial Complex Build Supply",
    category: "Building Materials",
    location: "Trans Amadi, Port Harcourt",
    year: "2022",
    description: "Bulk supply of all structural building materials for a 12-storey commercial complex, delivered on schedule.",
    icon: "🏗️",
    color: "#4eca82",
    colorRgb: "78,202,130",
    tags: ["Bulk Supply", "Commercial", "12 Floors"],
  },
  {
    title: "Highway Street Lighting",
    category: "Street Lighting",
    location: "East-West Road, Rivers State",
    year: "2021",
    description: "Installation of 300+ solar-powered street lights along 15km of highway for improved road safety and visibility.",
    icon: "💡",
    color: "#e8a840",
    colorRgb: "232,168,64",
    tags: ["Solar", "Highway", "300 Units"],
  },
  {
    title: "Hospital Power System Upgrade",
    category: "Power Infrastructure",
    location: "UPTH, Port Harcourt",
    year: "2021",
    description: "Complete transformer and power distribution upgrade for a 200-bed hospital facility ensuring uninterrupted power.",
    icon: "⚡",
    color: "#f0d080",
    colorRgb: "240,208,128",
    tags: ["Healthcare", "Critical Power", "200-bed"],
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Power Infrastructure", "Street Lighting", "Water Treatment", "Building Materials"];

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        padding: "120px 0",
        background: "linear-gradient(180deg, #030807 0%, #050f08 100%)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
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
              OUR WORK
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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p style={{ color: "#6b9b7d", fontSize: "17px", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7 }}>
            A selection of our landmark infrastructure projects across Rivers State
          </p>
        </div>

        {/* Filter tabs */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "48px",
            opacity: visible ? 1 : 0,
            transition: "opacity 0.8s 0.3s ease",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                padding: "9px 20px",
                borderRadius: "50px",
                border: "1px solid",
                borderColor: filter === cat ? "#2d9e5f" : "rgba(255,255,255,0.1)",
                background: filter === cat ? "rgba(45,158,95,0.15)" : "transparent",
                color: filter === cat ? "#4eca82" : "#6b9b7d",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontFamily: "'DM Sans', sans-serif",
                backdropFilter: "blur(10px)",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
            gap: "24px",
          }}
        >
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className="glass"
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.7s ${i * 0.1}s ease`,
                cursor: "default",
              }}
            >
              {/* Card top */}
              <div
                style={{
                  background: `linear-gradient(135deg, rgba(${project.colorRgb}, 0.1) 0%, rgba(5,15,8,0.5) 100%)`,
                  padding: "28px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div>
                  <div style={{ fontSize: "11px", color: project.color, letterSpacing: "2px", fontWeight: 600, marginBottom: "8px" }}>
                    {project.category}
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#e8f5ee",
                      lineHeight: 1.3,
                      maxWidth: "220px",
                    }}
                  >
                    {project.title}
                  </h3>
                </div>
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "14px",
                    background: `rgba(${project.colorRgb}, 0.12)`,
                    border: `1px solid rgba(${project.colorRgb}, 0.25)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                  }}
                >
                  {project.icon}
                </div>
              </div>

              {/* Card body */}
              <div style={{ padding: "24px 28px" }}>
                <p style={{ color: "#6b9b7d", fontSize: "14px", lineHeight: 1.7, marginBottom: "20px" }}>
                  {project.description}
                </p>

                {/* Meta */}
                <div style={{ display: "flex", gap: "20px", marginBottom: "18px", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontSize: "12px", color: "#3d5e4a" }}>📍</span>
                    <span style={{ fontSize: "12px", color: "#6b9b7d" }}>{project.location}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontSize: "12px", color: "#3d5e4a" }}>📅</span>
                    <span style={{ fontSize: "12px", color: "#6b9b7d" }}>{project.year}</span>
                  </div>
                </div>

                {/* Tags */}
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "4px 12px",
                        borderRadius: "50px",
                        background: `rgba(${project.colorRgb}, 0.08)`,
                        border: `1px solid rgba(${project.colorRgb}, 0.2)`,
                        fontSize: "11px",
                        color: project.color,
                        fontWeight: 600,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
