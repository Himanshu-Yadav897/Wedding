"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import AnimatedSection from "./AnimatedSection";
import { LotusDivider, PaisleyCorner } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", guests: "1", attending: "", message: "" });
  const cardRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<(HTMLElement | null)[]>([]);

  useGSAP(() => {
    if (!cardRef.current) return;

    // Card scales from 0.9 -> 1 on enter
    gsap.fromTo(
      cardRef.current,
      { scale: 0.9, opacity: 0, y: 40 },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          once: true,
        },
      }
    );

    // Form fields slide in from alternating left/right
    fieldRefs.current.forEach((field, i) => {
      if (!field) return;
      const fromLeft = i % 2 === 0;
      gsap.fromTo(
        field,
        { x: fromLeft ? -40 : 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.15 + i * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    });
  });

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(198,163,78,0.15)",
    padding: "12px 0",
    fontSize: "17px",
    color: "#e8d5a3",
    outline: "none",
    fontFamily: "'Cormorant', Georgia, serif",
    transition: "border-color 0.3s",
  };

  return (
    <section
      id="rsvp"
      style={{
        padding: "96px 24px",
        background: "linear-gradient(180deg, #faf7f0 0%, #f5efe3 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(to right, transparent, rgba(198,163,78,0.2), transparent)" }} />

      {/* Decorative paisley */}
      <PaisleyCorner position="top-right" size={100} opacity={0.05} color="#8b6914" />
      <PaisleyCorner position="bottom-left" size={100} opacity={0.05} color="#8b6914" />

      <AnimatedSection>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <p className="font-accent" style={{ fontSize: "12px", letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(139,105,20,0.5)", marginBottom: "12px" }}>
            We Would Be Honoured
          </p>
          <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 6vw, 4rem)", fontWeight: 300, color: "#2c2c2c" }}>
            RSVP
          </h2>
          <div className="ornament" style={{ maxWidth: "180px", margin: "16px auto 0" }}>
            <span style={{ color: "#c6a34e", fontSize: "12px" }}>&#10022;</span>
          </div>
          <p className="font-body" style={{ fontSize: "16px", fontStyle: "italic", color: "rgba(44,44,44,0.4)", marginTop: "16px" }}>
            Kindly respond by November 15, 2026
          </p>
          <LotusDivider color="#8b6914" opacity={0.1} width={140} />
        </div>
      </AnimatedSection>

      {/* Dark form container — GSAP scale entrance */}
      <div
        ref={cardRef}
        style={{
          maxWidth: "520px",
          margin: "0 auto",
          background: "linear-gradient(160deg, #1a0f06, #241608)",
          borderRadius: "20px",
          padding: "clamp(28px, 5vw, 48px)",
          border: "1px solid rgba(198,163,78,0.1)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.15)",
          opacity: 0,
        }}
      >
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -20 }}
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              {["name", "email"].map((field, idx) => (
                <div
                  key={field}
                  ref={(el) => { fieldRefs.current[idx] = el; }}
                  style={{ opacity: 0 }}
                >
                  <label>
                    <span className="font-accent" style={{ fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(198,163,78,0.35)", display: "block", marginBottom: "6px" }}>
                      {field === "name" ? "Full Name" : "Email Address"}
                    </span>
                    <input
                      type={field === "email" ? "email" : "text"}
                      required
                      value={field === "name" ? form.name : form.email}
                      onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      placeholder={field === "name" ? "Your full name" : "your@email.com"}
                      className="font-body"
                      style={inputStyle}
                      onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#c6a34e")}
                      onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(198,163,78,0.15)")}
                    />
                  </label>
                </div>
              ))}

              <div
                ref={(el) => { fieldRefs.current[2] = el; }}
                style={{ opacity: 0 }}
              >
                <label>
                  <span className="font-accent" style={{ fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(198,163,78,0.35)", display: "block", marginBottom: "6px" }}>
                    Number of Guests
                  </span>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="font-body"
                    style={{ ...inputStyle, cursor: "pointer", appearance: "none" as const, backgroundColor: "transparent" }}
                    onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#c6a34e")}
                    onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(198,163,78,0.15)")}
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n} style={{ backgroundColor: "#1a0f06", color: "#e8d5a3" }}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div
                ref={(el) => { fieldRefs.current[3] = el; }}
                style={{ opacity: 0 }}
              >
                <span className="font-accent" style={{ fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(198,163,78,0.35)", display: "block", marginBottom: "10px" }}>
                  Will You Be Attending?
                </span>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {["Joyfully Accept", "Regretfully Decline"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm({ ...form, attending: opt })}
                      className="font-body"
                      style={{
                        flex: "1 1 auto",
                        minWidth: "140px",
                        padding: "11px 8px",
                        borderRadius: "50px",
                        border: form.attending === opt ? "1px solid #c6a34e" : "1px solid rgba(198,163,78,0.12)",
                        backgroundColor: form.attending === opt ? "rgba(198,163,78,0.1)" : "transparent",
                        color: form.attending === opt ? "#d4a94b" : "rgba(232,213,163,0.35)",
                        fontSize: "13px",
                        cursor: "pointer",
                        transition: "all 0.3s",
                      }}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div
                ref={(el) => { fieldRefs.current[4] = el; }}
                style={{ opacity: 0 }}
              >
                <label>
                  <span className="font-accent" style={{ fontSize: "10px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(198,163,78,0.35)", display: "block", marginBottom: "6px" }}>
                    A Message For The Couple
                  </span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={3}
                    placeholder="Your warm wishes..."
                    className="font-body"
                    style={{ ...inputStyle, resize: "none" }}
                    onFocus={(e) => (e.currentTarget.style.borderBottomColor = "#c6a34e")}
                    onBlur={(e) => (e.currentTarget.style.borderBottomColor = "rgba(198,163,78,0.15)")}
                  />
                </label>
              </div>

              <div
                ref={(el) => { fieldRefs.current[5] = el; }}
                style={{ opacity: 0 }}
              >
                <button
                  type="submit"
                  className="font-accent"
                  style={{
                    width: "100%",
                    marginTop: "8px",
                    fontSize: "11px",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    padding: "16px",
                    background: "linear-gradient(135deg, #c6a34e, #a88a3a)",
                    color: "#1a0f06",
                    border: "none",
                    borderRadius: "50px",
                    cursor: "pointer",
                    transition: "all 0.4s",
                    fontWeight: 600,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.9"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  Send RSVP
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              style={{ textAlign: "center", padding: "48px 0" }}
            >
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }} style={{ fontSize: "52px", marginBottom: "20px" }}>
                &#x1F64F;
              </motion.div>
              <h3 className="font-heading" style={{ fontSize: "2rem", fontWeight: 300, color: "#e8d5a3", marginBottom: "10px" }}>
                Thank You, {form.name}!
              </h3>
              <p className="font-body" style={{ fontSize: "16px", fontStyle: "italic", color: "rgba(232,213,163,0.4)" }}>
                Your response has been received. We look forward to celebrating with you!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
