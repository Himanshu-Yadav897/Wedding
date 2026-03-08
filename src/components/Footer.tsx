"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import AnimatedSection from "./AnimatedSection";
import { DetailedMandala, LotusDivider } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

export default function Footer() {
  const hashtagRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!hashtagRef.current) return;

    const target = "#ArjunWedsAnanya";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#&";
    const el = hashtagRef.current;

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        let iteration = 0;
        const interval = setInterval(() => {
          el.textContent = target
            .split("")
            .map((char, i) => {
              if (i < iteration) return target[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");

          if (iteration >= target.length) {
            clearInterval(interval);
          }

          iteration += 1 / 2;
        }, 30);
      },
    });
  });

  return (
    <footer
      style={{
        padding: "72px 24px",
        background: "linear-gradient(180deg, #1a0f06 0%, #0f0a04 100%)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(to right, transparent, rgba(198,163,78,0.15), transparent)" }} />

      {/* Background detailed mandala */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div className="animate-spin-slow">
          <DetailedMandala size={400} opacity={0.025} />
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 10, maxWidth: "500px", margin: "0 auto" }}>
        <AnimatedSection>
          <h2 className="font-heading" style={{ fontSize: "clamp(2.1rem, 5vw, 2.8rem)", fontWeight: 300, color: "#e8d5a3" }}>
            Arjun{" "}
            <span className="text-shimmer" style={{ fontStyle: "italic", fontSize: "0.8em" }}>&</span>{" "}
            Ananya
          </h2>

          <p className="font-accent" style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(198,163,78,0.3)", marginTop: "14px" }}>
            December 15, 2026 &middot; Udaipur
          </p>

          <div style={{ margin: "24px auto" }}>
            <LotusDivider color="#c6a34e" opacity={0.1} width={120} />
          </div>

          <p
            ref={hashtagRef}
            className="font-heading"
            style={{
              display: "inline-block",
              fontSize: "24px",
              fontStyle: "italic",
              color: "rgba(198,163,78,0.4)",
              cursor: "default",
              fontVariantNumeric: "tabular-nums",
              letterSpacing: "0.02em",
            }}
          >
            #ArjunWedsAnanya
          </p>

          <p className="font-body" style={{ fontSize: "16px", fontStyle: "italic", color: "rgba(232,213,163,0.15)", marginTop: "28px", lineHeight: 1.8, maxWidth: "380px", marginLeft: "auto", marginRight: "auto" }}>
            &ldquo;Two souls with but a single thought, two hearts that beat as one.&rdquo;
          </p>

          <div style={{ marginTop: "48px", paddingTop: "20px", borderTop: "1px solid rgba(198,163,78,0.06)" }}>
            <p className="font-accent" style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(232,213,163,0.1)" }}>
              Made with love
            </p>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
}
