"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  FaHome, FaCity, FaSun, FaBuilding, FaTree, FaLeaf,
} from "react-icons/fa";

const uspIcons = {
  1: <FaHome size={28} className="text-gold" />,
  2: <FaCity size={28} className="text-gold" />,
  3: <FaSun size={28} className="text-gold" />,
  4: <FaBuilding size={28} className="text-gold" />,
  5: <FaTree size={28} className="text-gold" />,
  6: <FaLeaf size={28} className="text-gold" />,
};

const projectHighlights = [
  { id: 1, title: "Ultra Spacious & Well-Designed Homes" },
  { id: 2, title: "World-Class Gated Community Living" },
  { id: 3, title: "Mesmerising Views" },
  { id: 4, title: "Largest Clubhouse in Naigaon" },
  { id: 5, title: "150 Acres: The Largest Township of the Western Suburbs" },
  { id: 6, title: "10.2 Acres of Lush Green Expanse" },
];

export default function ProjectHighlights() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-zoom").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="highlights" className="section-base bg-white" ref={sectionRef}>
      <h2 className="skew-head reveal"><span>Project Highlights</span></h2>
      <div className="head-line reveal" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

          {/* ── Left: Image ── */}
          <div className="reveal-left flex flex-col">
            {/* group on container so zoom applies cleanly to image inside */}
            <div
              className="group relative rounded-2xl overflow-hidden shadow-2xl flex-1"
              style={{ minHeight: "320px" }}
            >
              <Image
                src="/images/highlight.jpg"
                alt="Sunteck Ultra World – Project Highlight"
                fill
                quality={100}
                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
              />
              {/* subtle overlay on hover */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-700 pointer-events-none" />
            </div>
          </div>

          {/* ── Right: USP Grid ── */}
          <div className="reveal-right flex flex-col justify-center gap-4">
            <p className="text-gold font-semibold tracking-widest uppercase text-xs">Why Choose Us</p>
            <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-navy leading-tight">
              An Address That Defines{" "}
              <span className="text-gold">Aspirational Living</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {projectHighlights.map((item, i) => (
                <div
                  key={item.id}
                  className="usp-card reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className="shrink-0">{uspIcons[item.id]}</span>
                  <p className="text-sm text-dark font-medium leading-snug">{item.title}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
