"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import AnimatedSection from "./AnimatedSection";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const WEDDING_DATE = new Date("2026-12-15T10:00:00+05:30");

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);
  const [odometerDone, setOdometerDone] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    const tick = () => {
      const diff = WEDDING_DATE.getTime() - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Odometer roll-up animation
  useGSAP(() => {
    if (!sectionRef.current || !mounted || odometerDone) return;

    const targets = [timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds];

    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top 80%",
      once: true,
      onEnter: () => {
        targets.forEach((target, i) => {
          const el = numberRefs.current[i];
          if (!el) return;

          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.5 + i * 0.2,
            ease: "power2.out",
            snap: { val: 1 },
            onUpdate: () => {
              el.textContent = String(Math.floor(counter.val)).padStart(2, "0");
            },
            onComplete: () => {
              if (i === targets.length - 1) {
                setOdometerDone(true);
              }
            },
          });
        });
      },
    });
  }, [mounted, odometerDone]);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        padding: "80px 24px",
        background: "linear-gradient(180deg, #1a0f06 0%, #241608 50%, #1a0f06 100%)",
        textAlign: "center",
        borderTop: "1px solid rgba(198,163,78,0.08)",
        borderBottom: "1px solid rgba(198,163,78,0.08)",
      }}
    >
      <AnimatedSection>
        <p
          className="font-accent"
          style={{ fontSize: "12px", letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(198,163,78,0.4)", marginBottom: "12px" }}
        >
          Save The Date
        </p>
        <h2
          className="font-heading"
          style={{ fontSize: "clamp(2.1rem, 5vw, 2.8rem)", fontWeight: 300, color: "#e8d5a3", marginBottom: "48px" }}
        >
          Counting Down To Forever
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "clamp(12px, 3vw, 32px)",
            maxWidth: "550px",
            margin: "0 auto",
          }}
        >
          {units.map((unit, i) => (
            <div key={unit.label} style={{ display: "flex", alignItems: "center", gap: "clamp(12px, 3vw, 32px)" }}>
              <div
                style={{
                  textAlign: "center",
                  minWidth: "clamp(48px, 12vw, 80px)",
                  padding: "16px 8px",
                  borderRadius: "12px",
                  background: "rgba(198,163,78,0.04)",
                  border: "1px solid rgba(198,163,78,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  ref={(el) => { numberRefs.current[i] = el; }}
                  className="font-heading"
                  style={{
                    fontSize: "clamp(2.4rem, 6vw, 3.5rem)",
                    fontWeight: 300,
                    color: "#d4a94b",
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {mounted
                    ? odometerDone
                      ? String(unit.value).padStart(2, "0")
                      : "00"
                    : "--"
                  }
                </div>
                <span
                  className="font-accent"
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(198,163,78,0.3)",
                    marginTop: "8px",
                    display: "block",
                  }}
                >
                  {unit.label}
                </span>
              </div>
              {i < units.length - 1 && (
                <span style={{ color: "rgba(198,163,78,0.2)", fontSize: "clamp(1.2rem, 3vw, 2rem)", fontWeight: 300, marginTop: "-12px" }}>
                  :
                </span>
              )}
            </div>
          ))}
        </div>
      </AnimatedSection>
    </section>
  );
}
