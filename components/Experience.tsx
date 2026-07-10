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
        description: "Spearhead end-to-end growth strategy and execution for Cross-border Payments, managing full-funnel marketing initiatives to scale user acquisition and transaction value.",
        scopes: [
          {
            name: "Strategic Planning & Integrated Execution",
            details: [
              "Formulated an annual business strategy grounded in deep competitive analysis and user insights, identifying untapped market opportunities.",
              "Owned end-to-end quarterly campaign execution: budget allocation, channel mix, and real-time optimization.",
              "Orchestrated a 360° peak season campaign with Macro KOL, driving significant uplift in MPU and TPV (+304% vs L6M)."
            ]
          },
          {
            name: "Marketing Analytics & Data-Driven Growth",
            details: [
              "Liaised with Data Services Team to build up and maintain end-to-end dashboards monitoring acquisition, activation, and retention.",
              "Conducted daily and monthly analysis on large-scale user and transaction datasets to identify growth opportunities and optimization levers.",
              "Developed automated reporting workflows using AI-assisted tools and advanced data processing, reducing manual analysis effort."
            ]
          },
          {
            name: "Marketing & Product Operations",
            details: [
              "Developed, set up and optimized promotion schemes to balance acquisition cost and TPV growth.",
              "Key Result: Sustained TPV growth despite pricing pressures (+124% vs L6M). Improved promotion ROI and cost efficiency (↓ CAC ~20%, ↑ LTV/CAC ratio >2.5x)."
            ]
          }
        ],
        skills: ["Strategic Planning", "Data-Driven Decision Making", "Marketing Analytics", "User Acquisition", "Reporting Workflows"]
      },
      {
        title: "GROWTH & MARKETING TRAINEE (MOBILITY SERVICES)",
        date: "May 25 – Oct 25",
        scopes: [
          {
            name: "Integrated Campaigns & Product Launch",
            details: [
              "Led 5 large-scale integrated merchant marketing campaigns with Grab, owning end-to-end strategy and execution.",
              "Co-led GTM new MiniApps (Xanh SM, VNPAY Taxi) defining target segments, value proposition, and approach full funnel.",
              "Contribution: Delivered +10–15% user growth MoM, exceeding KPIs by 110%+."
            ]
          },
          {
            name: "Performance, Optimization & Innovation",
            details: [
              "Defined channel mix and investment allocation, balancing brand-building and conversion to maximize ROI.",
              "Leveraged AI tools for content ideation and performance analysis, accelerating turnaround time and enhancing output quality."
            ]
          }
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
        scopes: [
          {
            name: "Innovation & Portfolio Growth (NPD & PPA)",
            details: [
              "Drove end-to-end execution of 5 NPDs under IBP process.",
              "Contribution: Delivered 100% OTIF launches, with 5 selected SKUs accelerated vs. plan."
            ]
          },
          {
            name: "Integrated Marketing & Brand Building",
            details: [
              "Co-led execution of multiple 360° campaigns, ensuring alignment with global brand platform.",
              "Owned majority of campaign execution (~70%), ensuring timeline, budget, legal compliance, and quality control.",
              "Contribution: All campaigns exceeded KPIs by +133%, delivering +25% uplift across reach, engagement, and sales indicators."
            ]
          },
          {
            name: "Brand Performance & Portfolio Management",
            details: [
              "Conducted monthly business reviews, analyzing sell-in/sell-out and market share using internal data & Nielsen retail audit.",
              "Contribution: Delivered 100% performance tracking cadence, enabling timely interventions and optimization."
            ]
          }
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

                  {role.description && (
                    <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "1rem", fontStyle: "italic" }}>
                      {role.description}
                    </p>
                  )}
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                    {role.scopes.map((scope, sIdx) => (
                      <div key={sIdx}>
                        <h5 style={{ fontSize: "1rem", color: "var(--foreground)", margin: "0 0 0.5rem 0", fontWeight: 600 }}>
                          {scope.name}
                        </h5>
                        <ul style={{ paddingLeft: "1.2rem", color: "var(--text-muted)", listStyleType: "disc" }}>
                          {scope.details.map((detail, dIdx) => (
                            <li key={dIdx} style={{ marginBottom: "0.25rem", fontSize: "0.95rem" }}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Skills Gained Section */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", paddingTop: "1rem", borderTop: "1px dashed var(--border)" }}>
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
