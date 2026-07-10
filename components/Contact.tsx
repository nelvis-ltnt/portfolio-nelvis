"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, User, MessageSquare, Loader2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [chatMessages, setChatMessages] = useState<{sender: "bot" | "user", text: string}[]>([
    { sender: "bot", text: "Hi there! I'm Nelvis's virtual assistant. Would you like to leave a message for him?" }
  ]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message.trim() || !formData.email.trim() || !formData.name.trim()) return;

    // Add user message to chat UI
    setChatMessages(prev => [...prev, { sender: "user", text: formData.message }]);
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus("success");
        setChatMessages(prev => [...prev, { sender: "bot", text: "Thanks! I've sent your message directly to Nelvis's email (tan.lt.nhat@gmail.com). He will get back to you soon!" }]);
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setChatMessages(prev => [...prev, { sender: "bot", text: "Oops, something went wrong while sending the email. Please try again later." }]);
      }
    } catch (error) {
      setStatus("error");
      setChatMessages(prev => [...prev, { sender: "bot", text: "Oops, a network error occurred." }]);
    }
  };

  return (
    <section id="contact" style={{ padding: "6rem 0", background: "linear-gradient(to bottom, var(--background), var(--secondary))" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 className="section-title" style={{ marginBottom: "1rem" }}>Get In Touch</h2>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px", margin: "0 auto" }}>
            Interested in collaborating or have an opportunity? Drop a message below and it will be sent directly to <strong>tan.lt.nhat@gmail.com</strong>.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "stretch" }}>
          {/* Contact Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ display: "flex", flexDirection: "column", justifyContent: "center", background: "var(--primary)", color: "white" }}
          >
            <h3 style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>Let's talk business.</h3>
            <p style={{ marginBottom: "2rem", opacity: 0.9 }}>
              I am currently open to new opportunities in Business Intelligence and Growth Analytics.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <User size={20} />
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>Name</div>
                  <div style={{ fontWeight: 600 }}>Tan, Le Tran Nhat (Nelvis)</div>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageSquare size={20} />
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>Email</div>
                  <div style={{ fontWeight: 600 }}>tan.lt.nhat@gmail.com</div>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Send size={20} />
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>Phone</div>
                  <div style={{ fontWeight: 600 }}>0834 200 604</div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>LinkedIn</div>
                  <a href="https://www.linkedin.com/in/nhattanletran/" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, textDecoration: "underline" }}>
                    linkedin.com/in/nhattanletran
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </div>
                <div>
                  <div style={{ fontSize: "0.875rem", opacity: 0.7 }}>GitHub</div>
                  <a href="https://github.com/nelvis-ltnt" target="_blank" rel="noopener noreferrer" style={{ fontWeight: 600, textDecoration: "underline" }}>
                    github.com/nelvis-ltnt
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Interactive Chat Box */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: "0", overflow: "hidden", display: "flex", flexDirection: "column", height: "500px" }}
          >
            <div style={{ background: "var(--background)", padding: "1rem 1.5rem", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#10b981" }}></div>
              <span style={{ fontWeight: 600, color: "var(--primary)" }}>Leave your message here</span>
            </div>
            
            {/* Chat History */}
            <div style={{ flex: 1, padding: "1.5rem", overflowY: "auto", display: "flex", flexDirection: "column", gap: "1rem", background: "rgba(255,255,255,0.3)" }}>
              <AnimatePresence>
                {chatMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    style={{
                      alignSelf: msg.sender === "bot" ? "flex-start" : "flex-end",
                      background: msg.sender === "bot" ? "white" : "var(--primary)",
                      color: msg.sender === "bot" ? "var(--foreground)" : "white",
                      padding: "10px 16px",
                      borderRadius: "16px",
                      borderBottomLeftRadius: msg.sender === "bot" ? "4px" : "16px",
                      borderBottomRightRadius: msg.sender === "user" ? "4px" : "16px",
                      maxWidth: "80%",
                      boxShadow: "0 2px 5px rgba(0,0,0,0.05)"
                    }}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Chat Input Form */}
            <div style={{ padding: "1.5rem", background: "white", borderTop: "1px solid var(--border)" }}>
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    style={{ flex: 1, padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border)", outline: "none", background: "var(--background)" }}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    style={{ flex: 1, padding: "10px 14px", borderRadius: "8px", border: "1px solid var(--border)", outline: "none", background: "var(--background)" }}
                  />
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <input
                    type="text"
                    name="message"
                    placeholder="Type a message..."
                    required
                    value={formData.message}
                    onChange={handleChange}
                    style={{ flex: 1, padding: "12px 14px", borderRadius: "8px", border: "1px solid var(--border)", outline: "none", background: "var(--background)" }}
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={status === "loading"}
                    style={{ padding: "12px", minWidth: "50px", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    {status === "loading" ? <Loader2 size={18} className="floating" style={{ animationDuration: "1s" }} /> : <Send size={18} />}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
