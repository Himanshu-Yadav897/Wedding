"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const images = [
  { label: "First Date", bg: "linear-gradient(145deg, #2a1810, #1a0f06)" },
  { label: "Trip to Jaipur", bg: "linear-gradient(145deg, #1e1208, #0f0804)" },
  { label: "The Proposal", bg: "linear-gradient(145deg, #241208, #1a0f06)" },
  { label: "Engagement Day", bg: "linear-gradient(145deg, #201410, #0f0804)" },
  { label: "Pre-Wedding Shoot", bg: "linear-gradient(145deg, #1a0f06, #2a1810)" },
  { label: "With Family", bg: "linear-gradient(145deg, #1e1208, #1a0f06)" },
];

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useGSAP(() => {
    if (isMobile || !sectionRef.current || !trackRef.current) return;

    const track = trackRef.current;
    const cards = track.querySelectorAll<HTMLElement>(".h-gallery-card");
    const totalScroll = track.scrollWidth - window.innerWidth;

    // Pin section and scrub horizontal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: () => `+=${totalScroll}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(track, {
      x: -totalScroll,
      ease: "none",
    });

    // Scale cards at center
    cards.forEach((card) => {
      gsap.fromTo(
        card,
        { scale: 0.85, opacity: 0.6 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            containerAnimation: tl,
            start: "left 80%",
            end: "left 20%",
            scrub: true,
          },
        }
      );
    });
  }, [isMobile]);

  // Mobile: vertical stagger
  if (isMobile) {
    return (
      <section
        id="gallery"
        style={{
          padding: "96px 24px",
          background: "linear-gradient(180deg, #faf7f0 0%, #f5efe3 50%, #faf7f0 100%)",
        }}
      >
        <GalleryHeader />
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "14px",
          }}
        >
          {images.map((img) => (
            <GalleryCard key={img.label} img={img} />
          ))}
        </div>
      </section>
    );
  }

  // Desktop: horizontal scroll-jacking
  return (
    <section
      id="gallery"
      ref={sectionRef}
      style={{
        overflow: "hidden",
        background: "linear-gradient(180deg, #faf7f0 0%, #f5efe3 50%, #faf7f0 100%)",
      }}
    >
      <div
        style={{
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <GalleryHeader />
        <div
          ref={trackRef}
          style={{
            display: "flex",
            gap: "24px",
            paddingLeft: "5vw",
            paddingRight: "5vw",
            width: "fit-content",
          }}
        >
          {images.map((img) => (
            <div key={img.label} className="h-gallery-card" style={{ flexShrink: 0 }}>
              <GalleryCard img={img} horizontal />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryHeader() {
  return (
    <div style={{ textAlign: "center", marginBottom: "48px", padding: "0 24px" }}>
      <p
        className="font-accent"
        style={{
          fontSize: "12px",
          letterSpacing: "0.45em",
          textTransform: "uppercase",
          color: "rgba(139,105,20,0.5)",
          marginBottom: "12px",
        }}
      >
        Moments We Cherish
      </p>
      <h2
        className="font-heading"
        style={{
          fontSize: "clamp(2.8rem, 6vw, 4rem)",
          fontWeight: 300,
          color: "#2c2c2c",
        }}
      >
        Our Gallery
      </h2>
      <div className="ornament" style={{ maxWidth: "180px", margin: "16px auto 0" }}>
        <span style={{ color: "#c6a34e", fontSize: "12px" }}>&#10022;</span>
      </div>
      <p
        className="font-body"
        style={{
          fontSize: "16px",
          fontStyle: "italic",
          color: "rgba(44,44,44,0.35)",
          marginTop: "16px",
        }}
      >
        Replace with your beautiful photos
      </p>
    </div>
  );
}

function GalleryCard({
  img,
  horizontal,
}: {
  img: { label: string; bg: string };
  horizontal?: boolean;
}) {
  return (
    <div
      style={{
        position: "relative",
        width: horizontal ? "clamp(280px, 28vw, 420px)" : "100%",
        paddingBottom: horizontal ? "120%" : "130%",
        borderRadius: "12px",
        overflow: "hidden",
        background: img.bg,
        border: "1px solid rgba(198,163,78,0.08)",
        cursor: "pointer",
        transition: "transform 0.5s, box-shadow 0.5s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Corner ornaments */}
      <div style={{ position: "absolute", top: "12px", left: "12px", width: "24px", height: "24px", borderTop: "1px solid rgba(198,163,78,0.2)", borderLeft: "1px solid rgba(198,163,78,0.2)" }} />
      <div style={{ position: "absolute", top: "12px", right: "12px", width: "24px", height: "24px", borderTop: "1px solid rgba(198,163,78,0.2)", borderRight: "1px solid rgba(198,163,78,0.2)" }} />
      <div style={{ position: "absolute", bottom: "12px", left: "12px", width: "24px", height: "24px", borderBottom: "1px solid rgba(198,163,78,0.2)", borderLeft: "1px solid rgba(198,163,78,0.2)" }} />
      <div style={{ position: "absolute", bottom: "12px", right: "12px", width: "24px", height: "24px", borderBottom: "1px solid rgba(198,163,78,0.2)", borderRight: "1px solid rgba(198,163,78,0.2)" }} />

      {/* Center icon */}
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "16px" }}>
        <div style={{ width: "48px", height: "48px", borderRadius: "50%", border: "1px solid rgba(198,163,78,0.15)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "10px" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(198,163,78,0.3)" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <polyline points="21 15 16 10 5 21" />
          </svg>
        </div>
        <span className="font-heading" style={{ fontSize: "14px", color: "rgba(198,163,78,0.25)", fontStyle: "italic" }}>
          {img.label}
        </span>
      </div>

      {/* Hover overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, transparent 50%, rgba(26,15,6,0.8) 100%)",
          opacity: 0,
          transition: "opacity 0.4s",
          display: "flex",
          alignItems: "flex-end",
          padding: "20px",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0")}
      >
        <span className="font-accent" style={{ fontSize: "11px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(232,213,163,0.7)" }}>
          {img.label}
        </span>
      </div>
    </div>
  );
}
