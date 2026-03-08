"use client";

import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";
import { PaisleyCorner, DetailedMandala } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const events = [
  {
    name: "Mehendi",
    date: "December 13, 2026",
    time: "3:00 PM Onwards",
    venue: "The Leela Palace Poolside",
    desc: "An afternoon of colours, music, and celebration as our hands are adorned with beautiful henna patterns.",
    icon: "\u{1F33F}",
    accent: "#7a916d",
    bg: "linear-gradient(145deg, rgba(122,145,109,0.08), rgba(122,145,109,0.02))",
    border: "rgba(122,145,109,0.12)",
  },
  {
    name: "Sangeet",
    date: "December 14, 2026",
    time: "7:00 PM Onwards",
    venue: "Jagmandir Island Palace",
    desc: "A night of dance, music, and performances under the stars. Come ready to celebrate with your best moves!",
    icon: "\u{1F3B6}",
    accent: "#c6a34e",
    bg: "linear-gradient(145deg, rgba(198,163,78,0.08), rgba(198,163,78,0.02))",
    border: "rgba(198,163,78,0.12)",
  },
  {
    name: "Wedding Ceremony",
    date: "December 15, 2026",
    time: "10:00 AM \u2014 Sacred Hour",
    venue: "City Palace Manek Chowk",
    desc: "The sacred ceremony where two souls become one. Join us as we take our pheras and begin this beautiful journey.",
    icon: "\u{1F525}",
    accent: "#6b1d2a",
    bg: "linear-gradient(145deg, rgba(107,29,42,0.06), rgba(107,29,42,0.01))",
    border: "rgba(107,29,42,0.1)",
  },
  {
    name: "Reception",
    date: "December 15, 2026",
    time: "7:00 PM Onwards",
    venue: "The Oberoi Udaivilas Ballroom",
    desc: "An evening of grand celebration, fine dining, and dancing to mark the beginning of our new life together.",
    icon: "\u2728",
    accent: "#c6a34e",
    bg: "linear-gradient(145deg, rgba(245,230,224,0.3), rgba(245,230,224,0.05))",
    border: "rgba(198,163,78,0.1)",
  },
];

export default function Events() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!gridRef.current) return;

    // Cards enter with 3D tilt + stagger
    cardRefs.current.forEach((card, i) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          rotateX: 15,
          scale: 0.9,
          opacity: 0,
          y: 60,
        },
        {
          rotateX: 0,
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        }
      );

      // Subtle ongoing scroll-based tilt
      gsap.to(card, {
        rotateX: -3,
        y: -10,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
  });

  return (
    <section
      id="events"
      style={{
        padding: "96px 24px",
        background: "linear-gradient(160deg, #1a0f06 0%, #241608 40%, #1a0f06 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background mandala */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
        <DetailedMandala size={700} opacity={0.025} />
      </div>

      {/* Paisley corners */}
      <PaisleyCorner position="top-left" size={100} opacity={0.06} />
      <PaisleyCorner position="bottom-right" size={100} opacity={0.06} />

      <AnimatedSection>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p className="font-accent" style={{ fontSize: "12px", letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(198,163,78,0.45)", marginBottom: "12px" }}>
            Join The Celebration
          </p>
          <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 6vw, 4rem)", fontWeight: 300, color: "#e8d5a3" }}>
            Wedding Events
          </h2>
          <div className="ornament" style={{ maxWidth: "180px", margin: "16px auto 0" }}>
            <span style={{ color: "rgba(198,163,78,0.4)", fontSize: "12px" }}>&#10022;</span>
          </div>
        </div>
      </AnimatedSection>

      <div
        ref={gridRef}
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          gap: "20px",
          perspective: "1000px",
        }}
      >
        {events.map((event, i) => (
          <div
            key={event.name}
            ref={(el) => { cardRefs.current[i] = el; }}
            style={{
              borderRadius: "16px",
              padding: "clamp(24px, 4vw, 36px)",
              background: event.bg,
              border: `1px solid ${event.border}`,
              height: "100%",
              transition: "transform 0.4s, box-shadow 0.4s, border-color 0.4s",
              cursor: "default",
              backdropFilter: "blur(4px)",
              transformStyle: "preserve-3d",
              opacity: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `0 12px 40px rgba(198,163,78,0.08)`;
              e.currentTarget.style.borderColor = event.accent;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.borderColor = event.border;
            }}
          >
            <span style={{ fontSize: "32px", display: "block", marginBottom: "16px" }}>
              {event.icon}
            </span>

            <h3 className="font-heading" style={{ fontSize: "clamp(1.5rem, 3vw, 1.9rem)", fontWeight: 300, color: "#e8d5a3", marginBottom: "6px" }}>
              {event.name}
            </h3>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <span className="font-accent" style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(198,163,78,0.5)" }}>
                {event.date}
              </span>
              <span style={{ width: "3px", height: "3px", borderRadius: "50%", backgroundColor: "rgba(198,163,78,0.3)" }} />
              <span className="font-accent" style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(198,163,78,0.5)" }}>
                {event.time}
              </span>
            </div>

            <p className="font-heading" style={{ fontSize: "16px", fontStyle: "italic", color: "rgba(232,213,163,0.3)", marginBottom: "10px" }}>
              {event.venue}
            </p>

            <p className="font-body" style={{ fontSize: "16px", lineHeight: 1.7, color: "rgba(232,213,163,0.4)" }}>
              {event.desc}
            </p>

            <div style={{ marginTop: "20px", height: "1px", width: "32px", background: `linear-gradient(to right, ${event.accent}, transparent)`, transition: "width 0.6s" }} />
          </div>
        ))}
      </div>
    </section>
  );
}
