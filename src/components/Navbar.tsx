"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Our Story", href: "#story" },
  { name: "Events", href: "#events" },
  { name: "Gallery", href: "#gallery" },
  { name: "RSVP", href: "#rsvp" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: "all 0.5s ease",
          backgroundColor: scrolled ? "rgba(26, 15, 6, 0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          padding: scrolled ? "10px 0" : "20px 0",
          borderBottom: scrolled ? "1px solid rgba(198, 163, 78, 0.1)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <motion.a
            href="#home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="font-heading"
            style={{
              fontSize: "28px",
              fontWeight: 300,
              letterSpacing: "0.12em",
              color: "#d4a94b",
              textDecoration: "none",
            }}
          >
            A <span style={{ color: "#c6a34e", fontStyle: "italic", fontSize: "24px" }}>&</span> A
          </motion.a>

          {/* Desktop Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
            className="nav-desktop"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "36px",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-accent nav-link"
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase" as const,
                  color: scrolled ? "rgba(212,169,75,0.6)" : "rgba(44,44,44,0.5)",
                  textDecoration: "none",
                  transition: "color 0.3s",
                  position: "relative",
                  paddingBottom: "4px",
                }}
              >
                {link.name}
              </a>
            ))}
          </motion.div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="nav-mobile-btn"
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              flexDirection: "column",
              gap: "6px",
              padding: "8px",
              zIndex: 110,
            }}
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 8.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: "block", width: "28px", height: "1.5px", backgroundColor: mobileOpen ? "#d4a94b" : scrolled ? "#d4a94b" : "#2c2c2c", transition: "background-color 0.3s" }}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              style={{ display: "block", width: "20px", height: "1.5px", backgroundColor: mobileOpen ? "#d4a94b" : scrolled ? "#d4a94b" : "#2c2c2c", transition: "background-color 0.3s", marginLeft: "auto" }}
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -8.5 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: "block", width: "28px", height: "1.5px", backgroundColor: mobileOpen ? "#d4a94b" : scrolled ? "#d4a94b" : "#2c2c2c", transition: "background-color 0.3s" }}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 99,
              background: "linear-gradient(160deg, #1a0f06 0%, #2a1810 40%, #1a0f06 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            {/* Decorative mandala in background */}
            <div
              className="animate-spin-slow"
              style={{
                position: "absolute",
                width: "300px",
                height: "300px",
                opacity: 0.04,
              }}
            >
              <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
                {[...Array(8)].map((_, i) => (
                  <ellipse key={i} cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#c6a34e" strokeWidth="0.5" transform={`rotate(${i * 22.5} 200 200)`} />
                ))}
              </svg>
            </div>

            {/* Nav Links */}
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="font-heading"
                style={{
                  fontSize: "32px",
                  fontWeight: 300,
                  letterSpacing: "0.15em",
                  color: "rgba(212,169,75,0.8)",
                  textDecoration: "none",
                  padding: "12px 0",
                  textTransform: "uppercase" as const,
                  transition: "color 0.3s",
                }}
              >
                {link.name}
              </motion.a>
            ))}

            {/* Bottom ornament */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="ornament"
              style={{ maxWidth: "120px", marginTop: "32px" }}
            >
              <span style={{ color: "rgba(212,169,75,0.3)", fontSize: "10px" }}>✦</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
