"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const GOLD = "#c6a34e";

/**
 * Paisley corner ornament — positioned absolutely in parent.
 * Draws on scroll with subtle rotation.
 */
export function PaisleyCorner({
  position,
  color = GOLD,
  size = 80,
  opacity = 0.1,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  color?: string;
  size?: number;
  opacity?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const paths = ref.current.querySelectorAll("path, circle");

    gsap.fromTo(
      paths,
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          once: true,
        },
      }
    );
  });

  const posStyle: React.CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
    zIndex: 1,
    opacity,
    ...(position === "top-left" && { top: "20px", left: "20px" }),
    ...(position === "top-right" && { top: "20px", right: "20px", transform: "scaleX(-1)" }),
    ...(position === "bottom-left" && { bottom: "20px", left: "20px", transform: "scaleY(-1)" }),
    ...(position === "bottom-right" && { bottom: "20px", right: "20px", transform: "scale(-1)" }),
  };

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      style={posStyle}
    >
      {/* Main paisley curve */}
      <path
        d="M 10 90 Q 10 10 50 10 Q 80 10 80 40 Q 80 65 55 70 Q 35 73 25 60 Q 18 50 25 42 Q 32 35 40 42"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      {/* Inner detail */}
      <path
        d="M 30 55 Q 38 40 50 45 Q 58 48 55 58"
        stroke={color}
        strokeWidth="0.6"
        fill="none"
      />
      {/* Dots along curve */}
      <circle cx="50" cy="15" r="1.5" fill={color} />
      <circle cx="70" cy="25" r="1.2" fill={color} />
      <circle cx="75" cy="45" r="1.2" fill={color} />
      <circle cx="60" cy="65" r="1" fill={color} />
      {/* Leaf extensions */}
      <path d="M 15 80 Q 5 75 10 65" stroke={color} strokeWidth="0.5" fill="none" />
      <path d="M 12 85 Q 0 82 5 72" stroke={color} strokeWidth="0.4" fill="none" />
    </svg>
  );
}

/**
 * Lotus motif — horizontal ornament, draws on scroll.
 */
export function LotusDivider({
  color = GOLD,
  opacity = 0.15,
  width = 200,
}: {
  color?: string;
  opacity?: number;
  width?: number;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const petals = ref.current.querySelectorAll(".lotus-petal");
    gsap.fromTo(
      petals,
      { scaleY: 0, opacity: 0 },
      {
        scaleY: 1,
        opacity: 1,
        stagger: { each: 0.06, from: "center" },
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          once: true,
        },
      }
    );
  });

  return (
    <svg
      ref={ref}
      width={width}
      height={width * 0.3}
      viewBox="0 0 200 60"
      fill="none"
      style={{ display: "block", margin: "0 auto", opacity }}
    >
      {/* Outer petals */}
      <path className="lotus-petal" d="M 100 50 Q 60 25 70 5 Q 80 0 100 30" stroke={color} strokeWidth="0.6" fill="none" style={{ transformOrigin: "100px 50px" }} />
      <path className="lotus-petal" d="M 100 50 Q 140 25 130 5 Q 120 0 100 30" stroke={color} strokeWidth="0.6" fill="none" style={{ transformOrigin: "100px 50px" }} />
      {/* Mid petals */}
      <path className="lotus-petal" d="M 100 50 Q 72 30 80 12 Q 88 5 100 35" stroke={color} strokeWidth="0.5" fill="none" style={{ transformOrigin: "100px 50px" }} />
      <path className="lotus-petal" d="M 100 50 Q 128 30 120 12 Q 112 5 100 35" stroke={color} strokeWidth="0.5" fill="none" style={{ transformOrigin: "100px 50px" }} />
      {/* Inner petals */}
      <path className="lotus-petal" d="M 100 50 Q 85 35 90 18 Q 95 10 100 38" stroke={color} strokeWidth="0.4" fill="none" style={{ transformOrigin: "100px 50px" }} />
      <path className="lotus-petal" d="M 100 50 Q 115 35 110 18 Q 105 10 100 38" stroke={color} strokeWidth="0.4" fill="none" style={{ transformOrigin: "100px 50px" }} />
      {/* Center petal */}
      <path className="lotus-petal" d="M 100 50 Q 98 30 100 10 Q 102 30 100 50" stroke={color} strokeWidth="0.5" fill="none" style={{ transformOrigin: "100px 50px" }} />
      {/* Base */}
      <path className="lotus-petal" d="M 80 52 Q 100 55 120 52" stroke={color} strokeWidth="0.5" fill="none" style={{ transformOrigin: "100px 50px" }} />
      {/* Lines */}
      <line className="lotus-petal" x1="20" y1="50" x2="75" y2="50" stroke={color} strokeWidth="0.3" style={{ transformOrigin: "center" }} />
      <line className="lotus-petal" x1="125" y1="50" x2="180" y2="50" stroke={color} strokeWidth="0.3" style={{ transformOrigin: "center" }} />
    </svg>
  );
}

/**
 * Arch frame — decorative arch border for section headers.
 * Draws on scroll.
 */
export function ArchFrame({
  color = GOLD,
  opacity = 0.08,
  width = 320,
  children,
}: {
  color?: string;
  opacity?: number;
  width?: number;
  children?: React.ReactNode;
}) {
  const ref = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    if (!ref.current) return;
    const paths = ref.current.querySelectorAll("path, line");

    paths.forEach((p) => {
      if (p instanceof SVGGeometryElement) {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      }
    });

    gsap.to(paths, {
      strokeDashoffset: 0,
      stagger: 0.08,
      duration: 1.2,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",
        once: true,
      },
    });
  });

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <svg
        ref={ref}
        width={width}
        height={width * 0.5}
        viewBox="0 0 320 160"
        fill="none"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity,
          pointerEvents: "none",
        }}
      >
        {/* Outer arch */}
        <path d="M 30 150 L 30 50 Q 160 -10 290 50 L 290 150" stroke={color} strokeWidth="0.8" />
        {/* Inner arch */}
        <path d="M 50 145 L 50 60 Q 160 10 270 60 L 270 145" stroke={color} strokeWidth="0.5" />
        {/* Keystone */}
        <path d="M 155 8 L 160 0 L 165 8" stroke={color} strokeWidth="0.6" />
        {/* Bottom line */}
        <line x1="30" y1="150" x2="290" y2="150" stroke={color} strokeWidth="0.5" />
        {/* Decorative dots on arch */}
        <path d="M 80 42 L 82 38 L 84 42" stroke={color} strokeWidth="0.3" />
        <path d="M 236 42 L 238 38 L 240 42" stroke={color} strokeWidth="0.3" />
      </svg>
      {children}
    </div>
  );
}

/**
 * Enhanced Mandala — more detailed than the basic one.
 * Multiple concentric rings with petal patterns.
 */
export function DetailedMandala({
  size = 500,
  color = GOLD,
  opacity = 0.05,
  className,
  style,
}: {
  size?: number;
  color?: string;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      fill="none"
      className={className}
      style={{ opacity, ...style }}
    >
      {/* Outer ellipses */}
      {[...Array(16)].map((_, i) => (
        <ellipse key={`e1-${i}`} cx="200" cy="200" rx="190" ry="50" stroke={color} strokeWidth="0.3" transform={`rotate(${i * 22.5} 200 200)`} />
      ))}
      {/* Inner ellipses */}
      {[...Array(12)].map((_, i) => (
        <ellipse key={`e2-${i}`} cx="200" cy="200" rx="130" ry="35" stroke={color} strokeWidth="0.4" transform={`rotate(${i * 30} 200 200)`} />
      ))}
      {/* Petal ring */}
      {[...Array(8)].map((_, i) => (
        <path
          key={`p-${i}`}
          d="M 200 200 Q 200 130 220 120 Q 200 110 200 200"
          stroke={color}
          strokeWidth="0.3"
          transform={`rotate(${i * 45} 200 200)`}
        />
      ))}
      {/* Concentric circles */}
      {[160, 120, 80, 40, 20].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} stroke={color} strokeWidth="0.3" />
      ))}
      {/* Center dot */}
      <circle cx="200" cy="200" r="4" fill={color} opacity="0.5" />
      {/* Radiating lines */}
      {[...Array(24)].map((_, i) => {
        const angle = (i * 15 * Math.PI) / 180;
        const x1 = 200 + 20 * Math.cos(angle);
        const y1 = 200 + 20 * Math.sin(angle);
        const x2 = 200 + 40 * Math.cos(angle);
        const y2 = 200 + 40 * Math.sin(angle);
        return <line key={`l-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.2" />;
      })}
    </svg>
  );
}
