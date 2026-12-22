"use client";
import { useEffect, useRef } from "react";
import { locationPoints } from "@/lib/data";
import { FaTrain, FaLink, FaExternalLinkAlt } from "react-icons/fa";

export default function LocationAdvantage() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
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
    <section id="location" className="section-base bg-light-bg" ref={sectionRef}>
      <h2 className="skew-head reveal"><span>Location Advantage</span></h2>
      <div className="head-line reveal" />

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

          {/* Left: 360° Virtual Tour */}
          <div className="reveal-left flex flex-col">
            {/* 360° Virtual Tour — stretches to match right column height */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl flex-1" style={{ minHeight: "380px" }}>
              <iframe
                src="https://fisheye360.in/view/Sunteck_Naigaon/"
                title="Sunteck Ultra World – 360° Virtual Tour"
                className="absolute inset-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-gold text-white text-xs font-bold px-3 py-1.5 rounded-full tracking-wide shadow">
                🔄 360° Virtual Tour
              </div>
            </div>
            {/* Open in Maps button below */}
            <a
              href="https://www.google.com/maps/search/Sunteck+Ultra+World+Naigaon+West/@19.3654,72.8422,16z"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 self-start inline-flex items-center gap-2 text-xs font-semibold text-white px-4 py-2 rounded-lg"
              style={{ background: "var(--navy)" }}
            >
              <FaExternalLinkAlt size={11} />
              Open in Google Maps
            </a>
          </div>

          {/* Right: Distance list */}
          <div className="reveal-right flex flex-col justify-center">
            <p className="text-gold font-semibold tracking-widest uppercase text-xs mb-3">Connectivity</p>
            <h3 className="font-playfair text-2xl md:text-3xl font-bold text-navy mb-6">
              Strategic Location, <span className="text-gold">Unmatched Access</span>
            </h3>

            <div className="space-y-3">
              {locationPoints.map((point, i) => (
                <div key={i} className="loc-item reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="shrink-0 w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold">
                    {i < 3 ? <FaTrain size={14} /> : <FaLink size={14} />}
                  </div>
                  <div>
                    {point.time && <span className="font-bold text-gold text-sm mr-2">{point.time}</span>}
                    <span className="text-sm text-dark">{point.place}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Centered info box below both columns */}
        <div className="mt-8 reveal">
          <div className="max-w-2xl mx-auto p-5 rounded-xl bg-navy text-white text-sm text-center">
            <p className="font-semibold text-gold mb-1 text-base">Naigaon West, Maharashtra</p>
            <p className="text-white/70 text-xs leading-relaxed">
              Naigaon enjoys excellent connectivity via railways, roadways, and upcoming metro infrastructure connecting it to the broader MMR region.
            </p>
            <a
              href="https://www.google.com/maps/search/Sunteck+Ultra+World+Naigaon+West/@19.3654,72.8422,16z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 mt-3 text-gold text-xs font-semibold hover:underline"
            >
              <FaLink size={11} />
              View on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
