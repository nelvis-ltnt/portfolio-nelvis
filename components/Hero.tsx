"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart2, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section className="container" style={{ minHeight: "90vh", display: "flex", alignItems: "center" }}>
      <div className="grid-2" style={{ alignItems: "center" }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(59, 130, 246, 0.1)", color: "var(--primary)", padding: "8px 16px", borderRadius: "20px", marginBottom: "1.5rem", fontWeight: "600" }}>
            <BarChart2 size={18} />
            <span>Business Intelligence & Growth Analytics</span>
          </div>
          <h1 style={{ fontSize: "4rem", marginBottom: "1rem", color: "var(--primary)" }}>
            Hi, I'm Nelvis.
          </h1>
          <h2 style={{ fontSize: "2rem", fontWeight: 400, color: "var(--text-muted)", marginBottom: "2rem" }}>
            Translating data into <span style={{ color: "var(--primary-light)", fontWeight: 700 }}>actionable insights</span>.
          </h2>
          <p style={{ fontSize: "1.125rem", color: "var(--text-muted)", marginBottom: "2.5rem", maxWidth: "90%" }}>
            A business doer with experience in data-driven decision making, dashboard development, KPI tracking, and growth analytics across fintech and FMCG industries.
          </p>
          
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="#contact" className="btn btn-primary">
              Get in Touch <Mail size={18} style={{ marginLeft: "8px" }} />
            </a>
            <a href="#experience" className="btn btn-outline">
              View Work <ArrowRight size={18} style={{ marginLeft: "8px" }} />
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="floating"
          style={{ position: "relative", display: "flex", justifyContent: "center" }}
        >
          <div style={{ width: "350px", height: "350px", borderRadius: "50%", background: "linear-gradient(135deg, var(--primary-light), var(--primary))", padding: "10px", boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.5)" }}>
             <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "var(--background)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <img src="/profile.png" alt="Nelvis" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
             </div>
          </div>
          {/* Decorative glass elements */}
          <div className="glass" style={{ position: "absolute", top: "20px", right: "20px", padding: "15px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981" }}></div>
            <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Business Growth</span>
          </div>
          <div className="glass" style={{ position: "absolute", bottom: "40px", left: "0px", padding: "15px", borderRadius: "12px", display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "var(--primary-light)" }}></div>
            <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Data-Driven</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
