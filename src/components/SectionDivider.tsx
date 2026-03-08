"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface SectionDividerProps {
  variant?: "gold-on-dark" | "gold-on-light";
}

export default function SectionDivider({ variant = "gold-on-dark" }: SectionDividerProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const isDark = variant === "gold-on-dark";

  const lineColor = isDark ? "rgba(198,163,78,0.2)" : "rgba(198,163,78,0.3)";
  const dotColor = isDark ? "rgba(198,163,78,0.35)" : "rgba(198,163,78,0.5)";
  const bg = isDark
    ? "linear-gradient(180deg, #1a0f06, #1e1208, #1a0f06)"
    : "linear-gradient(180deg, #faf7f0, #f5efe3, #faf7f0)";

  return (
    <div
      ref={ref}
      style={{
        padding: "0",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        height: "80px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", maxWidth: "400px", padding: "0 24px" }}>
        {/* Left line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, transparent, ${lineColor})`, transformOrigin: "right" }}
        />

        {/* Left paisley */}
        <motion.svg
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          width="16" height="16" viewBox="0 0 24 24" fill="none"
        >
          <path d="M12 2C8 2 4 6 4 12s4 8 8 10c0-4 2-8 4-10S16 6 12 2z" fill={dotColor} />
        </motion.svg>

        {/* Center diamond */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 0 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: 45 } : {}}
          transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
          style={{
            width: "8px",
            height: "8px",
            backgroundColor: dotColor,
            boxShadow: `0 0 12px ${dotColor}`,
          }}
        />

        {/* Right paisley */}
        <motion.svg
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          style={{ transform: "scaleX(-1)" }}
        >
          <path d="M12 2C8 2 4 6 4 12s4 8 8 10c0-4 2-8 4-10S16 6 12 2z" fill={dotColor} />
        </motion.svg>

        {/* Right line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${lineColor}, transparent)`, transformOrigin: "left" }}
        />
      </div>
    </div>
  );
}
