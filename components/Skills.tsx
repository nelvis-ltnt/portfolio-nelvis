"use client";

import { motion } from "framer-motion";
import { Code, PieChart, Users, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Marketing Skills",
    icon: <PieChart size={24} />,
    skills: ["Marketing Analytics", "Performance Marketing", "NPD & Portfolio Management", "Budget Planning & Optimization"]
  },
  {
    title: "Technical Tools",
    icon: <Code size={24} />,
    skills: ["SQL (Basic)", "Python (Pandas, Numpy, Matplotlib)", "Data Visualization", "MS Office", "GG Suite"]
  },
  {
    title: "Soft Skills",
    icon: <Users size={24} />,
    skills: ["Project Management", "Strategic Leadership", "Cross-functional Collaboration", "Critical Thinking"]
  },
  {
    title: "Core Competencies",
    icon: <Zap size={24} />,
    skills: ["Data-driven Decision Making", "Dashboard Building", "Statistical Analysis", "A/B Testing Fundamentals"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="container">
      <h2 className="section-title">Skills & Expertise</h2>
      
      <div className="grid-2">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-card"
            style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "var(--primary)" }}>
              <div style={{ background: "rgba(59, 130, 246, 0.1)", padding: "10px", borderRadius: "10px" }}>
                {category.icon}
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: 0 }}>{category.title}</h3>
            </div>
            
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {category.skills.map((skill, sIdx) => (
                <span 
                  key={sIdx}
                  style={{ 
                    padding: "6px 14px", 
                    background: "white", 
                    border: "1px solid var(--border)", 
                    borderRadius: "20px", 
                    fontSize: "0.9rem",
                    color: "var(--text-muted)",
                    boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
