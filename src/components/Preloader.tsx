"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollTrigger } from "@/lib/gsap-init";

export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3200);
    document.body.style.overflow = show ? "hidden" : "";

    // Refresh ScrollTrigger positions after preloader exits
    if (!show) {
      const refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 900); // after exit animation completes
      return () => {
        clearTimeout(timer);
        clearTimeout(refreshTimer);
        document.body.style.overflow = "";
      };
    }

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "linear-gradient(160deg, #0f0804 0%, #1a0f06 40%, #0f0804 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "0px",
          }}
        >
          {/* Outer mandala ring */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
            animate={{ opacity: 0.08, scale: 1, rotate: 360 }}
            transition={{ duration: 3, ease: "linear" }}
            style={{ position: "absolute", width: "500px", height: "500px" }}
          >
            <svg viewBox="0 0 400 400" style={{ width: "100%", height: "100%" }}>
              {[...Array(16)].map((_, i) => (
                <ellipse key={i} cx="200" cy="200" rx="180" ry="40" fill="none" stroke="#c6a34e" strokeWidth="0.4" transform={`rotate(${i * 22.5} 200 200)`} />
              ))}
              <circle cx="200" cy="200" r="160" fill="none" stroke="#c6a34e" strokeWidth="0.3" />
              <circle cx="200" cy="200" r="120" fill="none" stroke="#c6a34e" strokeWidth="0.3" />
            </svg>
          </motion.div>

          {/* Top decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "120px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, #c6a34e, transparent)",
              marginBottom: "28px",
            }}
          />

          {/* Om / Shubh symbol */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
            style={{
              fontSize: "32px",
              color: "#c6a34e",
              marginBottom: "20px",
              filter: "drop-shadow(0 0 20px rgba(198,163,78,0.3))",
            }}
          >
            &#x0950;
          </motion.div>

          {/* Names */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-heading"
            style={{
              fontSize: "clamp(2.6rem, 8vw, 4rem)",
              fontWeight: 300,
              color: "#e8d5a3",
              letterSpacing: "0.1em",
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            Arjun
          </motion.h1>

          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="text-shimmer font-heading"
            style={{ fontSize: "clamp(1.5rem, 5vw, 2.5rem)", fontStyle: "italic", display: "block", margin: "4px 0" }}
          >
            &
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-heading"
            style={{
              fontSize: "clamp(2.6rem, 8vw, 4rem)",
              fontWeight: 300,
              color: "#e8d5a3",
              letterSpacing: "0.1em",
              lineHeight: 1.1,
              textAlign: "center",
            }}
          >
            Ananya
          </motion.h1>

          {/* Bottom decorative line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: "120px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, #c6a34e, transparent)",
              marginTop: "28px",
            }}
          />

          {/* Loading bar */}
          <motion.div
            style={{
              position: "absolute",
              bottom: "48px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
              className="font-accent"
              style={{ fontSize: "11px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(198,163,78,0.3)" }}
            >
              A Celebration of Love
            </motion.p>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80px" }}
              transition={{ duration: 1.5, delay: 1.8, ease: "easeInOut" }}
              style={{ height: "1px", background: "#c6a34e", borderRadius: "1px" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
