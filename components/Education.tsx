"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen } from "lucide-react";

const awards = [
  "Top 8 (Marketing) - Doanh Nhân Tập Sự 2025 (MT-Simulated Competition)",
  "Winner - Awaken the Lions (Vietnam Young Lions 2024)",
  "1st Runner-up - Marketing Challengers 2024",
  "Top 24 (Marketing) - Ứng Viên Tài Năng 2024",
  "Top 30 (Dove Case) - Bản Lĩnh Marketer 2024",
  "Top 6 (Finalist) - Marketing On Air 2023"
];

const certs = [
  "IELTS Academic: 7.0 Overall",
  "Google Data Analytics (Coursera)",
  "The Fundamentals of Digital Marketing (Google)"
];

export default function Education() {
  return (
    <section id="education" style={{ padding: "6rem 0", background: "var(--background)" }}>
      <div className="container">
        <h2 className="section-title">Education & Honors</h2>
        
        <div className="grid-2">
          {/* Education & Certs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--primary)", marginBottom: "1.5rem" }}>
                <GraduationCap size={24} />
                <h3 style={{ fontSize: "1.5rem", margin: 0 }}>Education</h3>
              </div>
              <h4 style={{ fontSize: "1.2rem", margin: "0 0 0.5rem 0", color: "var(--foreground)" }}>
                FOREIGN TRADE UNIVERSITY - HCMC CAMPUS
              </h4>
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "1rem" }}>
                <span>Major: International Economics</span>
                <span style={{ fontWeight: 600, color: "var(--primary-light)" }}>Sep 22 – Apr 26</span>
              </div>
              <p style={{ fontWeight: 600, color: "var(--foreground)" }}>GPA: 3.6/4.0 - High Distinction</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--primary)", marginBottom: "1.5rem" }}>
                <BookOpen size={24} />
                <h3 style={{ fontSize: "1.5rem", margin: 0 }}>Certifications</h3>
              </div>
              <ul style={{ listStyleType: "none", padding: 0 }}>
                {certs.map((cert, idx) => (
                  <li key={idx} style={{ padding: "10px 0", borderBottom: idx < certs.length -1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary-light)" }}></div>
                    {cert}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card"
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--primary)", marginBottom: "1.5rem" }}>
              <Award size={24} />
              <h3 style={{ fontSize: "1.5rem", margin: 0 }}>Honors & Awards</h3>
            </div>
            <ul style={{ listStyleType: "none", padding: 0 }}>
              {awards.map((award, idx) => (
                <li key={idx} style={{ padding: "14px 0", borderBottom: idx < awards.length -1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "flex-start", gap: "12px", color: "var(--text-muted)" }}>
                  <Award size={18} style={{ color: "var(--primary-light)", marginTop: "2px", flexShrink: 0 }} />
                  <span style={{ lineHeight: "1.5" }}>{award}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
