"use client";

import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";
import { PaisleyCorner, ArchFrame, DetailedMandala } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

export default function Venue() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const mandalaRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Layer 1: Background slow zoom
    if (bgRef.current) {
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        {
          scale: 1.15,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }

    // Layer 2: Mandala at different speed
    if (mandalaRef.current) {
      gsap.fromTo(
        mandalaRef.current,
        { y: 50, rotation: 0 },
        {
          y: -50,
          rotation: 90,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }

    // Description text clip-path reveal from left
    if (descRef.current) {
      gsap.fromTo(
        descRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: descRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }
  });

  return (
    <section ref={sectionRef} style={{ position: "relative", overflow: "hidden" }}>
      {/* Dark Background with parallax zoom */}
      <div
        ref={bgRef}
        style={{
          position: "absolute",
          inset: "-15%",
          backgroundColor: "#2c2c2c",
        }}
      />

      {/* Detailed Mandala overlay — parallax layer */}
      <div
        ref={mandalaRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <DetailedMandala size={600} color="#c9a84c" opacity={0.03} />
      </div>

      {/* Paisley corners */}
      <PaisleyCorner position="top-left" size={110} opacity={0.05} color="#c9a84c" />
      <PaisleyCorner position="bottom-right" size={110} opacity={0.05} color="#c9a84c" />

      <div style={{ position: "relative", zIndex: 10, padding: "96px 24px" }}>
        {/* Header */}
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: "80px" }}>
            <p className="font-accent" style={{ fontSize: "13px", letterSpacing: "0.4em", textTransform: "uppercase", color: "rgba(201,168,76,0.5)", marginBottom: "16px" }}>
              Where Dreams Come True
            </p>
            <ArchFrame color="#c9a84c" opacity={0.1} width={360}>
              <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 6vw, 4.5rem)", fontWeight: 300, color: "#fffdf7", position: "relative", zIndex: 2 }}>
                The Venue
              </h2>
            </ArchFrame>
            <div className="ornament" style={{ maxWidth: "200px", margin: "20px auto 0" }}>
              <span style={{ color: "#c9a84c", fontSize: "12px" }}>&#10022;</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Content */}
        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "48px",
            alignItems: "center",
          }}
          className="grid-venue"
        >
          {/* Image Placeholder */}
          <AnimatedSection direction="left">
            <div
              style={{
                position: "relative",
                paddingBottom: "125%",
                borderRadius: "16px",
                overflow: "hidden",
                background: "linear-gradient(135deg, rgba(44,44,44,0.6), rgba(44,44,44,0.9))",
                border: "1px solid rgba(201,168,76,0.1)",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    border: "1px solid rgba(201,168,76,0.15)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="rgba(201,168,76,0.25)" strokeWidth="1">
                    <path d="M3 21h18M5 21V7l8-4 8 4v14M9 21v-6h6v6" />
                  </svg>
                </div>
                <span className="font-heading" style={{ fontSize: "18px", color: "rgba(201,168,76,0.25)", fontStyle: "italic" }}>
                  Venue Photo
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Details */}
          <AnimatedSection direction="right">
            <div>
              <h3 className="font-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 300, color: "#f3ecba", marginBottom: "8px" }}>
                City Palace
              </h3>
              <p className="font-heading" style={{ fontSize: "18px", fontStyle: "italic", color: "rgba(255,253,247,0.35)", marginBottom: "24px" }}>
                Udaipur, Rajasthan
              </p>
              <p
                ref={descRef}
                className="font-body"
                style={{ fontSize: "17px", lineHeight: 1.8, color: "rgba(255,253,247,0.5)", marginBottom: "32px" }}
              >
                Nestled on the banks of Lake Pichola, the majestic City Palace stands as a testament to the grandeur of Rajputana heritage. Its marble courtyards, intricate mirror work, and panoramic lake views create the perfect backdrop for our celebration of love.
              </p>

              {/* Info rows */}
              {[
                { label: "Address", value: "City Palace Complex, Old City, Udaipur, Rajasthan 313001" },
                { label: "Nearest Airport", value: "Maharana Pratap Airport (UDR) \u2014 22 km" },
                { label: "Hotel Block", value: "The Oberoi Udaivilas & The Leela Palace" },
              ].map((d) => (
                <div key={d.label} style={{ borderBottom: "1px solid rgba(201,168,76,0.08)", paddingBottom: "16px", marginBottom: "16px" }}>
                  <span className="font-accent" style={{ fontSize: "11px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(201,168,76,0.4)", display: "block", marginBottom: "4px" }}>
                    {d.label}
                  </span>
                  <span className="font-body" style={{ fontSize: "16px", color: "rgba(255,253,247,0.7)" }}>
                    {d.value}
                  </span>
                </div>
              ))}

              <a
                href="#rsvp"
                className="font-accent"
                style={{
                  display: "inline-block",
                  marginTop: "16px",
                  fontSize: "12px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  padding: "14px 32px",
                  border: "1px solid rgba(201,168,76,0.25)",
                  borderRadius: "50px",
                  color: "#c9a84c",
                  textDecoration: "none",
                  transition: "all 0.4s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#c9a84c";
                  e.currentTarget.style.color = "#2c2c2c";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#c9a84c";
                }}
              >
                Reserve Your Seat
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
