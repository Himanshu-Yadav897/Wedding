"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import GoldParticles from "./GoldParticles";
import { PaisleyCorner, DetailedMandala } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

function SplitText({ text, delay = 0 }: { text: string; delay?: number }) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    const chars = containerRef.current.querySelectorAll(".split-char");

    gsap.fromTo(
      chars,
      { opacity: 0, rotateX: -90, y: 40 },
      {
        opacity: 1,
        rotateX: 0,
        y: 0,
        stagger: 0.06,
        duration: 0.8,
        delay,
        ease: "back.out(1.7)",
      }
    );
  });

  return (
    <span ref={containerRef} style={{ display: "inline-block", perspective: "500px" }}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="split-char"
          style={{
            display: "inline-block",
            opacity: 0,
            transformStyle: "preserve-3d",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const mandalaRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current || !imageRef.current) return;

    // The image is very tall. We translate it upward as user scrolls
    // so the pinned viewport reveals the image from top to bottom.
    const img = imageRef.current;

    // Wait for image to load to get real height
    const setupScroll = () => {
      const imgHeight = img.offsetHeight;
      const viewportHeight = window.innerHeight;
      const scrollDistance = imgHeight - viewportHeight;

      if (scrollDistance <= 0) return;

      gsap.to(img, {
        y: -scrollDistance,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${scrollDistance}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Content fades out as we scroll past the first viewport
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          opacity: 0,
          y: -60,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${viewportHeight * 0.5}`,
            scrub: 1,
          },
        });
      }

      // Mandala fades + rotates
      if (mandalaRef.current) {
        gsap.to(mandalaRef.current, {
          rotation: 90,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${viewportHeight}`,
            scrub: 1,
          },
        });
      }

      // Corners fade out
      cornersRef.current.forEach((corner, i) => {
        if (!corner) return;
        const dirs = [
          { x: -20, y: -20 },
          { x: 20, y: -20 },
          { x: -20, y: 20 },
          { x: 20, y: 20 },
        ];
        gsap.to(corner, {
          x: dirs[i].x,
          y: dirs[i].y,
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${viewportHeight * 0.5}`,
            scrub: 1,
          },
        });
      });
    };

    if (img.complete) {
      setupScroll();
    } else {
      img.addEventListener("load", setupScroll, { once: true });
    }
  });

  const cornerStyles = [
    { top: "24px", left: "24px", borderTop: "1px solid rgba(198,163,78,0.2)", borderLeft: "1px solid rgba(198,163,78,0.2)" },
    { top: "24px", right: "24px", borderTop: "1px solid rgba(198,163,78,0.2)", borderRight: "1px solid rgba(198,163,78,0.2)" },
    { bottom: "24px", left: "24px", borderBottom: "1px solid rgba(198,163,78,0.2)", borderLeft: "1px solid rgba(198,163,78,0.2)" },
    { bottom: "24px", right: "24px", borderBottom: "1px solid rgba(198,163,78,0.2)", borderRight: "1px solid rgba(198,163,78,0.2)" },
  ] as const;

  return (
    <section
      id="home"
      ref={sectionRef}
      style={{
        position: "relative",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {/* ═══ TALL IMAGE — scrolls inside pinned viewport ═══ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src="/image.png"
        alt="Palace"
        className="hero-image"
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          height: "auto",
          willChange: "transform",
        }}
      />


      {/* ═══ DECORATIVE LAYERS ═══ */}
      <GoldParticles />

      {/* Mandala */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        <div ref={mandalaRef} style={{ width: "650px", height: "650px" }}>
          <DetailedMandala size={650} opacity={0.04} style={{ width: "100%", height: "100%" }} />
        </div>
      </div>

      {/* Paisley corners */}
      <PaisleyCorner position="top-left" size={100} opacity={0.08} />
      <PaisleyCorner position="top-right" size={100} opacity={0.08} />

      {/* Corner Frames */}
      {cornerStyles.map((s, i) => (
        <motion.div
          key={i}
          ref={(el) => { cornersRef.current[i] = el; }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          style={{ position: "absolute", width: "90px", height: "90px", zIndex: 9, ...s }}
        />
      ))}

    </section>
  );
}
