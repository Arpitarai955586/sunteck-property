"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { amenities, amenityCategories } from "@/lib/data";
import {
  MdPool, MdFitnessCenter, MdSelfImprovement, MdSportsBasketball, MdSportsCricket,
  MdDirectionsBike, MdSportsEsports, MdCelebration, MdChildCare, MdPark, MdStorefront,
  MdHomeWork, MdZoomOutMap,
} from "react-icons/md";

const ICONS = {
  clubhouse: MdHomeWork,
  pool: MdPool,
  gym: MdFitnessCenter,
  cricket: MdSportsCricket,
  yoga: MdSelfImprovement,
  basketball: MdSportsBasketball,
  cycling: MdDirectionsBike,
  kids: MdChildCare,
  garden: MdPark,
  games: MdSportsEsports,
  banquet: MdCelebration,
  retail: MdStorefront,
};

const STATS = [
  { value: `${amenities.length}+`, label: "Lifestyle Amenities" },
  { value: "10.2", label: "Acres of Greens" },
  { value: "150", label: "Acre Township" },
];

export default function Amenities({ onLightbox, onEnquire }) {
  const [category, setCategory] = useState("All");
  const sectionRef = useRef(null);

  const showAll = category === "All";
  const visible = showAll ? amenities : amenities.filter((a) => a.category === category);
  const lgCols = showAll || visible.length >= 4 ? "lg:grid-cols-4" : visible.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal, .reveal-zoom").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="amenities" className="section-base bg-navy relative overflow-hidden" ref={sectionRef}>
      <div className="pointer-events-none absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-gold/10 blur-3xl" />

      <h2 className="skew-head reveal"><span>Amenities</span></h2>
      <div className="head-line reveal" style={{ background: "rgba(200,144,45,0.6)" }} />

      <div className="relative max-w-7xl mx-auto px-4">
        <p className="reveal text-center text-white/70 max-w-2xl mx-auto -mt-2 mb-8 text-sm md:text-base leading-relaxed">
          A <span className="text-gold font-semibold">World of Experiences</span> at your doorstep — from a
          resort-style clubhouse to sports grounds, kids&apos; zones and everyday conveniences.
        </p>

        {/* Stats */}
        <div className="reveal grid grid-cols-3 max-w-2xl mx-auto mb-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm divide-x divide-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="py-4 px-2 text-center">
              <p className="font-playfair text-2xl md:text-4xl font-bold text-gold leading-none">{s.value}</p>
              <p className="mt-1.5 text-white/60 text-[10px] md:text-xs tracking-wider uppercase">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Category filter */}
        <div className="reveal flex gap-2 md:justify-center overflow-x-auto pb-2 mb-8 -mx-4 px-4 [scrollbar-width:none]">
          {amenityCategories.map((c) => {
            const count = c === "All" ? amenities.length : amenities.filter((a) => a.category === c).length;
            const active = c === category;
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={active}
                className={`shrink-0 px-4 md:px-5 py-2 rounded-full text-xs md:text-sm font-medium border transition-all duration-300 ${
                  active
                    ? "bg-gold border-gold text-white shadow-lg shadow-gold/30"
                    : "border-white/20 text-white/70 hover:border-gold/60 hover:text-gold"
                }`}
              >
                {c}
                <span className={`ml-1.5 text-[10px] ${active ? "text-white/80" : "text-white/40"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className={`grid grid-cols-2 ${lgCols} auto-rows-[170px] sm:auto-rows-[210px] lg:auto-rows-[230px] grid-flow-dense gap-3 md:gap-4`}>
          {visible.map((item, i) => {
            const Icon = ICONS[item.icon] || MdPark;
            const big = showAll && item.size === "large";
            const wide = showAll && item.size === "wide";
            return (
              <button
                key={`${category}-${item.id}`}
                type="button"
                onClick={() => onLightbox?.(item.src, item.caption)}
                aria-label={`View ${item.caption}`}
                className={`group relative overflow-hidden rounded-2xl text-left ring-1 ring-white/10 hover:ring-2 hover:ring-gold/80 transition-all duration-300 animate-hero-text ${
                  big ? "col-span-2 row-span-2" : wide ? "col-span-2" : ""
                }`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes={big || wide ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent transition-opacity duration-300 group-hover:from-navy/95" />

                <span className={`absolute top-3 left-3 flex items-center justify-center rounded-full bg-gold text-white shadow-lg ${big ? "w-11 h-11" : "w-8 h-8 md:w-9 md:h-9"}`}>
                  <Icon size={big ? 22 : 17} />
                </span>
                <span className="absolute top-3 right-3 hidden sm:flex items-center justify-center w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <MdZoomOutMap size={16} />
                </span>

                <div className={`absolute inset-x-0 bottom-0 ${big ? "p-5 md:p-7" : "p-3 md:p-4"}`}>
                  {big && (
                    <span className="inline-block mb-2 px-2.5 py-0.5 rounded-full bg-gold/90 text-white text-[10px] font-semibold tracking-widest uppercase">
                      Signature
                    </span>
                  )}
                  <h3 className={`font-playfair font-bold text-white leading-tight ${big ? "text-2xl md:text-3xl" : "text-sm md:text-lg"}`}>
                    {item.caption}
                  </h3>
                  <span className="block h-0.5 w-8 bg-gold mt-2 transition-all duration-500 group-hover:w-16" />
                  <p
                    className={`text-white/75 leading-snug transition-all duration-500 ${
                      big
                        ? "mt-2 text-sm md:text-base max-w-md"
                        : "hidden md:block text-xs max-h-0 opacity-0 group-hover:max-h-16 group-hover:opacity-100 group-hover:mt-2"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* CTA */}
        <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center">
          <p className="text-white/70 text-sm">Experience these amenities in person.</p>
          <button onClick={onEnquire} className="btn-gold px-7 py-3 text-sm">
            Book a Site Visit
          </button>
        </div>
      </div>
    </section>
  );
}
