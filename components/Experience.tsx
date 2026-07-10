"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "VNG CORPORATION - ZALOPAY",
    roles: [
      {
        title: "ASSOCIATE GROWTH EXECUTIVE (CROSS BORDER BUSINESS)",
        date: "Oct 25 – Now",
        achievements: [
          "Formulated an annual business strategy grounded in deep competitive analysis and user insights.",
          "Owned end-to-end quarterly campaign execution: budget allocation, channel mix, and real-time optimization.",
          "Orchestrated a 360° peak season campaign with Macro KOL, driving significant uplift in MPU and TPV (+304% vs L6M).",
          "Developed automated reporting workflows using AI-assisted tools and Python, reducing manual analysis effort.",
          "Developed, set up and optimized promotion schemes to balance acquisition cost and TPV growth."
        ],
        skills: ["Strategic Planning", "Campaign Execution", "Marketing Analytics", "Python Reporting", "User Acquisition"]
      },
      {
        title: "GROWTH & MARKETING TRAINEE (MOBILITY SERVICES)",
        date: "May 25 – Oct 25",
        achievements: [
          "Led 5 large-scale integrated merchant marketing campaigns with Grab, owning end-to-end strategy.",
          "Co-led GTM new MiniApps defining target segments, value proposition, and approach full funnel.",
          "Delivered +10–15% user growth MoM, exceeding KPIs by 110%+.",
          "Defined channel mix and investment allocation, balancing brand-building and conversion.",
          "Leveraged AI tools for content ideation and performance analysis."
        ],
        skills: ["Integrated Campaigns", "GTM Strategy", "Performance Optimization", "AI Tools Integration", "Budget Allocation"]
      }
    ]
  },
  {
    company: "PERFETTI VAN MELLE VIETNAM",
    roles: [
      {
        title: "MARKETING INTERN - CHUPA CHUPS",
        date: "Jul 24 – Jan 25",
        achievements: [
          "Drove end-to-end execution of 5 NPDs under IBP process, ensuring OTIF delivery.",
          "Co-led execution of multiple 360° campaigns, ensuring alignment with global brand platform.",
          "Conducted monthly business reviews, analyzing sell-in/sell-out and market share using internal data & Nielsen.",
          "Delivered 100% performance tracking cadence, enabling timely interventions and optimization."
        ],
        skills: ["NPD Execution", "Brand Building", "Portfolio Management", "Market Research", "360° Campaigns"]
      }
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" style={{ background: "#ffffff" }}>
      <div className="container">
        <h2 className="section-title">Experiences</h2>
        
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>
          {/* Vertical line */}
          <div style={{ position: "absolute", left: "24px", top: "0", bottom: "0", width: "2px", background: "var(--border)" }}></div>
          
          {experiences.map((exp, idx) => (
            <div key={idx} style={{ marginBottom: "4rem", position: "relative" }}>
              <h3 style={{ fontSize: "1.5rem", color: "var(--primary)", paddingLeft: "4rem", marginBottom: "1.5rem" }}>
                {exp.company}
              </h3>
              
              {exp.roles.map((role, rIdx) => (
                <motion.div 
                  key={rIdx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: rIdx * 0.1 }}
                  className="glass-card"
                  style={{ marginLeft: "4rem", marginBottom: "2rem", position: "relative" }}
                >
                  <div style={{ position: "absolute", left: "-3.6rem", top: "1.5rem", width: "40px", height: "40px", borderRadius: "50%", background: "var(--primary-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 0 0 4px #ffffff" }}>
                    <Briefcase size={18} />
                  </div>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "1rem" }}>
                    <h4 style={{ fontSize: "1.2rem", margin: 0, color: "var(--foreground)" }}>{role.title}</h4>
                    <span style={{ padding: "4px 12px", background: "rgba(59, 130, 246, 0.1)", color: "var(--primary-light)", borderRadius: "20px", fontSize: "0.875rem", fontWeight: 600 }}>
                      {role.date}
                    </span>
                  </div>
                  
                  <ul style={{ paddingLeft: "1.2rem", color: "var(--text-muted)", listStyleType: "disc", marginBottom: "1rem" }}>
                    {role.achievements.map((achieve, aIdx) => (
                      <li key={aIdx} style={{ marginBottom: "0.5rem" }}>{achieve}</li>
                    ))}
                  </ul>

                  {/* Skills Gained Section */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "1rem", paddingTop: "1rem", borderTop: "1px dashed var(--border)" }}>
                    <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--primary)", display: "flex", alignItems: "center", marginRight: "4px" }}>Skills Gained:</span>
                    {role.skills.map((skill, sIdx) => (
                      <span key={sIdx} style={{ padding: "4px 10px", background: "var(--background)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
