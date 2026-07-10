"use client";

import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      {/* Decorative background gradients */}
      <div style={{ position: "fixed", top: "-20%", left: "-10%", width: "50%", height: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(255,255,255,0) 70%)", zIndex: -1, borderRadius: "50%" }}></div>
      <div style={{ position: "fixed", bottom: "-20%", right: "-10%", width: "50%", height: "50%", background: "radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(255,255,255,0) 70%)", zIndex: -1, borderRadius: "50%" }}></div>
      
      {/* Navigation */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 100, background: "rgba(255,255,255,0.8)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "1rem 0" }}>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontWeight: 800, fontSize: "1.25rem", color: "var(--primary)", letterSpacing: "-0.05em" }}>
            NELVIS<span style={{ color: "var(--primary-light)" }}>.</span>
          </div>
          <div style={{ display: "flex", gap: "2rem", fontWeight: 500, fontSize: "0.95rem", color: "var(--foreground)" }}>
            <a href="#experience" style={{ transition: "color 0.2s" }} onMouseOver={e => e.currentTarget.style.color = "var(--primary-light)"} onMouseOut={e => e.currentTarget.style.color = "var(--foreground)"}>Experience</a>
            <a href="#skills" style={{ transition: "color 0.2s" }} onMouseOver={e => e.currentTarget.style.color = "var(--primary-light)"} onMouseOut={e => e.currentTarget.style.color = "var(--foreground)"}>Skills</a>
            <a href="#education" style={{ transition: "color 0.2s" }} onMouseOver={e => e.currentTarget.style.color = "var(--primary-light)"} onMouseOut={e => e.currentTarget.style.color = "var(--foreground)"}>Education</a>
            <a href="#contact" style={{ transition: "color 0.2s" }} onMouseOver={e => e.currentTarget.style.color = "var(--primary-light)"} onMouseOut={e => e.currentTarget.style.color = "var(--foreground)"}>Contact</a>
          </div>
        </div>
      </nav>

      <div style={{ paddingTop: "80px" }}>
        <Hero />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </div>
      
      <footer style={{ background: "var(--secondary)", padding: "2rem 0", textAlign: "center", borderTop: "1px solid var(--border)", color: "var(--text-muted)" }}>
        <div className="container">
          <p>© {new Date().getFullYear()} Tan, Le Tran Nhat (Nelvis). All Rights Reserved.</p>
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>Built with Next.js & Business Intelligence Focus.</p>
        </div>
      </footer>
    </main>
  );
}
