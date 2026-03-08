"use client";

import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";
import { LotusDivider, PaisleyCorner } from "./Ornaments";
import { useGSAP } from "@/hooks/useGSAP";
import { gsap, ScrollTrigger } from "@/lib/gsap-init";

const timeline = [
  {
    year: "2020",
    title: "First Meeting",
    desc: "Destiny brought us together at a friend's Diwali celebration. One conversation turned into many, and we knew something magical had begun.",
  },
  {
    year: "2022",
    title: "The Journey Together",
    desc: "Through countless chai dates, midnight drives, and adventures across India — from the ghats of Varanasi to the shores of Goa — our love deepened.",
  },
  {
    year: "2025",
    title: "The Proposal",
    desc: "Under a canopy of stars at the Taj Lake Palace, Arjun asked the question that would change our lives forever. She said yes, with tears of joy.",
  },
  {
    year: "2026",
    title: "Forever Begins",
    desc: "Surrounded by our loved ones in the royal city of Udaipur, we begin our forever. This is just the start of our beautiful story.",
  },
];

export default function OurStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const descRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Vertical line draws downward as you scroll
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 60%",
            scrub: 1,
          },
        }
      );
    }

    // Timeline dots pulse with gold glow
    dotRefs.current.forEach((dot) => {
      if (!dot) return;
      ScrollTrigger.create({
        trigger: dot,
        start: "top 70%",
        once: true,
        onEnter: () => {
          gsap.fromTo(
            dot,
            { scale: 0, backgroundColor: "#faf7f0" },
            {
              scale: 1,
              backgroundColor: "#c6a34e",
              duration: 0.6,
              ease: "back.out(2)",
            }
          );
          gsap.to(dot, {
            boxShadow: "0 0 12px rgba(198,163,78,0.6), 0 0 24px rgba(198,163,78,0.3)",
            duration: 0.8,
            delay: 0.3,
            yoyo: true,
            repeat: 1,
          });
        },
      });
    });

    // Word reveal stagger on descriptions
    descRefs.current.forEach((desc) => {
      if (!desc) return;
      const text = desc.textContent || "";
      const words = text.split(" ");
      desc.textContent = "";
      words.forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = (i > 0 ? " " : "") + word;
        span.style.display = "inline";
        span.style.opacity = "0";
        span.style.filter = "blur(4px)";
        span.classList.add("story-word");
        desc.appendChild(span);
      });

      gsap.fromTo(
        desc.querySelectorAll(".story-word"),
        { opacity: 0, filter: "blur(4px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.03,
          duration: 0.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: desc,
            start: "top 80%",
            once: true,
          },
        }
      );
    });
  });

  return (
    <section
      id="story"
      ref={sectionRef}
      style={{
        padding: "96px 24px",
        background: "linear-gradient(180deg, #faf7f0 0%, #f5efe3 50%, #faf7f0 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative paisley corners */}
      <PaisleyCorner position="top-right" size={120} opacity={0.06} color="#8b6914" />
      <PaisleyCorner position="bottom-left" size={120} opacity={0.06} color="#8b6914" />

      {/* Header */}
      <AnimatedSection>
        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <p className="font-accent" style={{ fontSize: "12px", letterSpacing: "0.45em", textTransform: "uppercase", color: "rgba(139,105,20,0.5)", marginBottom: "12px" }}>
            How It All Started
          </p>
          <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 6vw, 4rem)", fontWeight: 300, color: "#2c2c2c" }}>
            Our Story
          </h2>
          <div className="ornament" style={{ maxWidth: "180px", margin: "16px auto 0" }}>
            <span style={{ color: "#c6a34e", fontSize: "12px" }}>&#10022;</span>
          </div>
          <LotusDivider color="#8b6914" opacity={0.12} width={160} />
        </div>
      </AnimatedSection>

      {/* Timeline */}
      <div style={{ maxWidth: "720px", margin: "0 auto", position: "relative" }}>
        {/* Desktop center line — GSAP draws this */}
        <div
          ref={lineRef}
          className="md-line-center"
          style={{
            position: "absolute",
            left: "20px",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "linear-gradient(to bottom, transparent, rgba(198,163,78,0.5), transparent)",
            transformOrigin: "top center",
          }}
        />

        {/* Mobile left line */}
        <div
          className="md-line-mobile"
          style={{
            position: "absolute",
            left: "20px",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "linear-gradient(to bottom, transparent, rgba(198,163,78,0.3), transparent)",
          }}
        />

        {timeline.map((item, i) => (
          <AnimatedSection key={item.year} delay={i * 0.15} direction={i % 2 === 0 ? "left" : "right"}>
            <div
              style={{ position: "relative", marginBottom: "56px", paddingLeft: "48px" }}
              className={i % 2 === 0 ? "md-pr-half md-text-right" : "md-pl-half md-text-left"}
            >
              {/* Mobile dot */}
              <div
                className="md-dot-mobile"
                ref={(el) => { dotRefs.current[i * 2] = el; }}
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "8px",
                  width: "13px",
                  height: "13px",
                  borderRadius: "50%",
                  border: "2px solid #c6a34e",
                  backgroundColor: "#faf7f0",
                  zIndex: 2,
                  transition: "box-shadow 0.4s",
                }}
              />

              {/* Desktop dot */}
              <div
                className="md-dot-center"
                ref={(el) => { dotRefs.current[i * 2 + 1] = el; }}
                style={{
                  position: "absolute",
                  left: "14px",
                  top: "8px",
                  width: "13px",
                  height: "13px",
                  borderRadius: "50%",
                  border: "2px solid #c6a34e",
                  backgroundColor: "#faf7f0",
                  zIndex: 2,
                  transition: "box-shadow 0.4s",
                }}
              />

              <span
                className="font-accent"
                style={{
                  display: "inline-block",
                  fontSize: "11px",
                  letterSpacing: "0.2em",
                  color: "#8b6914",
                  backgroundColor: "rgba(198,163,78,0.1)",
                  padding: "5px 18px",
                  borderRadius: "20px",
                  marginBottom: "12px",
                  border: "1px solid rgba(198,163,78,0.15)",
                }}
              >
                {item.year}
              </span>

              <h3 className="font-heading" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 400, color: "#2c2c2c", marginBottom: "8px" }}>
                {item.title}
              </h3>

              <p
                ref={(el) => { descRefs.current[i] = el; }}
                className="font-body"
                style={{ fontSize: "17px", lineHeight: 1.75, color: "rgba(44,44,44,0.55)", maxWidth: "340px", display: "inline-block" }}
              >
                {item.desc}
              </p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
