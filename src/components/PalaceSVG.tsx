"use client";

import { useRef } from "react";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

/**
 * Rajasthani Palace silhouette — gold line-art SVG
 * Draws stroke-by-stroke on initial load, then parallax-rises on scroll.
 */
export default function PalaceSVG() {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!svgRef.current || !wrapRef.current) return;

    const paths = svgRef.current.querySelectorAll<SVGElement>(".palace-stroke");

    // Set up stroke-dashoffset for draw animation
    paths.forEach((path) => {
      if (path instanceof SVGGeometryElement) {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      }
    });

    // Draw the palace on load with stagger
    gsap.to(paths, {
      strokeDashoffset: 0,
      duration: 2,
      stagger: 0.08,
      delay: 1.2,
      ease: "power2.inOut",
    });

    // Fade in the fill elements after draw completes
    const fills = svgRef.current.querySelectorAll(".palace-fill");
    gsap.fromTo(
      fills,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.5,
        delay: 2.8,
        stagger: 0.1,
        ease: "power1.in",
      }
    );

    // Parallax: palace rises slightly as you scroll
    gsap.to(wrapRef.current, {
      y: -60,
      ease: "none",
      scrollTrigger: {
        trigger: wrapRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });
  });

  const S = "#c6a34e"; // gold stroke
  const F = "rgba(198,163,78,0.03)"; // faint fill

  return (
    <div
      ref={wrapRef}
      style={{
        position: "absolute",
        bottom: "-2%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "clamp(600px, 80vw, 1100px)",
        pointerEvents: "none",
        zIndex: 1,
      }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: "100%", height: "auto", opacity: 0.12 }}
      >
        {/* ═══ BASE PLATFORM ═══ */}
        <line className="palace-stroke" x1="50" y1="480" x2="950" y2="480" stroke={S} strokeWidth="1.5" />
        <line className="palace-stroke" x1="80" y1="470" x2="920" y2="470" stroke={S} strokeWidth="0.8" />
        {/* Steps */}
        <path className="palace-stroke" d="M 200 480 L 200 470 L 800 470 L 800 480" stroke={S} strokeWidth="0.8" />
        <path className="palace-stroke" d="M 250 470 L 250 462 L 750 462 L 750 470" stroke={S} strokeWidth="0.6" />

        {/* ═══ MAIN WALL ═══ */}
        <rect className="palace-stroke" x="200" y="300" width="600" height="170" stroke={S} strokeWidth="0.8" rx="2" />
        <rect className="palace-fill" x="200" y="300" width="600" height="170" fill={F} />

        {/* ═══ ARCHED DOORWAYS (5) ═══ */}
        {[300, 400, 500, 600, 700].map((cx, i) => (
          <g key={`arch-${i}`}>
            <path
              className="palace-stroke"
              d={`M ${cx - 25} 470 L ${cx - 25} 370 Q ${cx} 340 ${cx + 25} 370 L ${cx + 25} 470`}
              stroke={S}
              strokeWidth="0.8"
            />
            {/* Arch keystone */}
            <circle className="palace-fill" cx={cx} cy={355} r="3" fill={S} opacity="0.3" />
          </g>
        ))}

        {/* ═══ JHAROKHA WINDOWS (upper row) ═══ */}
        {[280, 380, 500, 620, 720].map((cx, i) => (
          <g key={`jharokha-${i}`}>
            <path
              className="palace-stroke"
              d={`M ${cx - 15} 340 L ${cx - 15} 310 Q ${cx} 295 ${cx + 15} 310 L ${cx + 15} 340`}
              stroke={S}
              strokeWidth="0.6"
            />
            {/* Balcony ledge */}
            <line className="palace-stroke" x1={cx - 20} y1={340} x2={cx + 20} y2={340} stroke={S} strokeWidth="0.5" />
            {/* Bracket */}
            <path className="palace-stroke" d={`M ${cx - 18} 340 Q ${cx - 15} 348 ${cx - 8} 348`} stroke={S} strokeWidth="0.4" />
            <path className="palace-stroke" d={`M ${cx + 18} 340 Q ${cx + 15} 348 ${cx + 8} 348`} stroke={S} strokeWidth="0.4" />
          </g>
        ))}

        {/* ═══ CENTER DOME (Main Cupola) ═══ */}
        <path
          className="palace-stroke"
          d="M 420 300 L 420 240 Q 500 160 580 240 L 580 300"
          stroke={S}
          strokeWidth="1"
        />
        <path className="palace-fill" d="M 420 300 L 420 240 Q 500 160 580 240 L 580 300 Z" fill={F} />

        {/* Dome finial (kalash) */}
        <line className="palace-stroke" x1="500" y1="165" x2="500" y2="140" stroke={S} strokeWidth="0.8" />
        <circle className="palace-stroke" cx="500" cy="135" r="6" stroke={S} strokeWidth="0.6" />
        <path className="palace-stroke" d="M 497 129 L 500 120 L 503 129" stroke={S} strokeWidth="0.5" />

        {/* Dome ribs */}
        <path className="palace-stroke" d="M 460 280 Q 500 190 540 280" stroke={S} strokeWidth="0.3" />
        <path className="palace-stroke" d="M 440 290 Q 500 200 560 290" stroke={S} strokeWidth="0.3" />

        {/* Dome window */}
        <path
          className="palace-stroke"
          d="M 485 260 Q 500 245 515 260 L 515 280 L 485 280 Z"
          stroke={S}
          strokeWidth="0.5"
        />

        {/* ═══ LEFT TOWER ═══ */}
        <rect className="palace-stroke" x="150" y="260" width="80" height="210" stroke={S} strokeWidth="0.8" />
        <rect className="palace-fill" x="150" y="260" width="80" height="210" fill={F} />

        {/* Left tower dome */}
        <path className="palace-stroke" d="M 150 260 L 150 230 Q 190 195 230 230 L 230 260" stroke={S} strokeWidth="0.8" />
        <line className="palace-stroke" x1="190" y1="200" x2="190" y2="185" stroke={S} strokeWidth="0.6" />
        <circle className="palace-stroke" cx="190" cy="181" r="4" stroke={S} strokeWidth="0.5" />

        {/* Left tower windows */}
        <path className="palace-stroke" d="M 175 320 Q 190 308 205 320 L 205 350 L 175 350 Z" stroke={S} strokeWidth="0.5" />
        <path className="palace-stroke" d="M 175 380 Q 190 368 205 380 L 205 410 L 175 410 Z" stroke={S} strokeWidth="0.5" />

        {/* ═══ RIGHT TOWER ═══ */}
        <rect className="palace-stroke" x="770" y="260" width="80" height="210" stroke={S} strokeWidth="0.8" />
        <rect className="palace-fill" x="770" y="260" width="80" height="210" fill={F} />

        {/* Right tower dome */}
        <path className="palace-stroke" d="M 770 260 L 770 230 Q 810 195 850 230 L 850 260" stroke={S} strokeWidth="0.8" />
        <line className="palace-stroke" x1="810" y1="200" x2="810" y2="185" stroke={S} strokeWidth="0.6" />
        <circle className="palace-stroke" cx="810" cy="181" r="4" stroke={S} strokeWidth="0.5" />

        {/* Right tower windows */}
        <path className="palace-stroke" d="M 795 320 Q 810 308 825 320 L 825 350 L 795 350 Z" stroke={S} strokeWidth="0.5" />
        <path className="palace-stroke" d="M 795 380 Q 810 368 825 380 L 825 410 L 795 410 Z" stroke={S} strokeWidth="0.5" />

        {/* ═══ OUTER MINARETS ═══ */}
        {/* Left minaret */}
        <rect className="palace-stroke" x="90" y="320" width="40" height="150" stroke={S} strokeWidth="0.6" />
        <path className="palace-stroke" d="M 90 320 Q 110 290 130 320" stroke={S} strokeWidth="0.6" />
        <line className="palace-stroke" x1="110" y1="295" x2="110" y2="282" stroke={S} strokeWidth="0.5" />
        <circle className="palace-stroke" cx="110" cy="279" r="3" stroke={S} strokeWidth="0.4" />

        {/* Right minaret */}
        <rect className="palace-stroke" x="870" y="320" width="40" height="150" stroke={S} strokeWidth="0.6" />
        <path className="palace-stroke" d="M 870 320 Q 890 290 910 320" stroke={S} strokeWidth="0.6" />
        <line className="palace-stroke" x1="890" y1="295" x2="890" y2="282" stroke={S} strokeWidth="0.5" />
        <circle className="palace-stroke" cx="890" cy="279" r="3" stroke={S} strokeWidth="0.4" />

        {/* ═══ BATTLEMENTS ═══ */}
        {Array.from({ length: 25 }, (_, i) => {
          const x = 210 + i * 24;
          if (x > 790) return null;
          return (
            <rect
              key={`bat-${i}`}
              className="palace-stroke"
              x={x}
              y="294"
              width="12"
              height="8"
              stroke={S}
              strokeWidth="0.4"
            />
          );
        })}

        {/* ═══ DECORATIVE LOTUS at base ═══ */}
        <g className="palace-fill" opacity="0.4">
          {/* Left lotus */}
          <path d="M 180 460 Q 190 445 200 460" stroke={S} strokeWidth="0.5" fill="none" />
          <path d="M 175 460 Q 190 440 205 460" stroke={S} strokeWidth="0.3" fill="none" />
          {/* Right lotus */}
          <path d="M 800 460 Q 810 445 820 460" stroke={S} strokeWidth="0.5" fill="none" />
          <path d="M 795 460 Q 810 440 825 460" stroke={S} strokeWidth="0.3" fill="none" />
          {/* Center lotus */}
          <path d="M 490 458 Q 500 440 510 458" stroke={S} strokeWidth="0.5" fill="none" />
          <path d="M 485 458 Q 500 435 515 458" stroke={S} strokeWidth="0.4" fill="none" />
          <path d="M 480 458 Q 500 430 520 458" stroke={S} strokeWidth="0.3" fill="none" />
        </g>

        {/* ═══ SIDE WINGS ═══ */}
        {/* Left wing wall */}
        <path className="palace-stroke" d="M 50 480 L 50 380 L 150 380 L 150 470" stroke={S} strokeWidth="0.5" />
        <path className="palace-stroke" d="M 70 380 Q 100 365 130 380" stroke={S} strokeWidth="0.4" />
        {/* Right wing wall */}
        <path className="palace-stroke" d="M 950 480 L 950 380 L 850 380 L 850 470" stroke={S} strokeWidth="0.5" />
        <path className="palace-stroke" d="M 870 380 Q 900 365 930 380" stroke={S} strokeWidth="0.4" />

        {/* ═══ SMALL CHHATRIS (canopy domes) ═══ */}
        {/* Left chhatri */}
        <g>
          <line className="palace-stroke" x1="320" y1="300" x2="320" y2="270" stroke={S} strokeWidth="0.5" />
          <line className="palace-stroke" x1="340" y1="300" x2="340" y2="270" stroke={S} strokeWidth="0.5" />
          <path className="palace-stroke" d="M 315 270 Q 330 255 345 270" stroke={S} strokeWidth="0.5" />
          <line className="palace-stroke" x1="330" y1="258" x2="330" y2="250" stroke={S} strokeWidth="0.4" />
        </g>
        {/* Right chhatri */}
        <g>
          <line className="palace-stroke" x1="660" y1="300" x2="660" y2="270" stroke={S} strokeWidth="0.5" />
          <line className="palace-stroke" x1="680" y1="300" x2="680" y2="270" stroke={S} strokeWidth="0.5" />
          <path className="palace-stroke" d="M 655 270 Q 670 255 685 270" stroke={S} strokeWidth="0.5" />
          <line className="palace-stroke" x1="670" y1="258" x2="670" y2="250" stroke={S} strokeWidth="0.4" />
        </g>

        {/* ═══ REFLECTION / WATER LINE ═══ */}
        <line className="palace-stroke" x1="100" y1="490" x2="900" y2="490" stroke={S} strokeWidth="0.3" opacity="0.3" />
        <line className="palace-stroke" x1="150" y1="495" x2="850" y2="495" stroke={S} strokeWidth="0.2" opacity="0.2" />
        <line className="palace-stroke" x1="200" y1="500" x2="800" y2="500" stroke={S} strokeWidth="0.15" opacity="0.1" />
      </svg>
    </div>
  );
}
