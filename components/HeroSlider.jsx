"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { heroSlides } from "@/lib/data";
import {
  FaChevronLeft,
  FaChevronRight,
  FaVolumeMute,
  FaVolumeUp,
  FaPlay,
  FaPause,
  FaExpand,
} from "react-icons/fa";

const HIGHLIGHTS = ["150 Acres Township", "1 & 2 BHK Homes", "Largest Clubhouse"];

export default function HeroSlider({ onEnquire }) {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const bgVideoRef = useRef(null);
  const fgVideoRef = useRef(null);

  const isVideoSlide = heroSlides[current]?.type === "video";

  const goTo = useCallback((idx) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(idx);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const next = useCallback(() => {
    goTo((current + 1) % heroSlides.length);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length);
  }, [current, goTo]);

  useEffect(() => {
    if (isVideoSlide) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isVideoSlide, next]);

  useEffect(() => {
    [bgVideoRef.current, fgVideoRef.current].forEach((vid) => {
      if (!vid) return;
      if (isVideoSlide && isPlaying) vid.play().catch(() => {});
      else vid.pause();
    });
  }, [isVideoSlide, isPlaying]);

  // On desktop the framed video carries the sound; on mobile the full-screen one does
  const audioVideo = () =>
    typeof window !== "undefined" && window.innerWidth >= 1024
      ? fgVideoRef.current
      : bgVideoRef.current;

  const toggleMute = () => {
    const nextMuted = !isMuted;
    [bgVideoRef.current, fgVideoRef.current].forEach((vid) => vid && (vid.muted = true));
    const target = audioVideo();
    if (target) target.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const togglePlay = () => setIsPlaying((p) => !p);

  const openFullscreen = () => {
    const vid = audioVideo();
    if (!vid) return;
    vid.muted = false;
    setIsMuted(false);
    vid.requestFullscreen?.() || vid.webkitEnterFullscreen?.();
  };

  const handleTimeUpdate = (e) => {
    const { currentTime, duration } = e.currentTarget;
    if (duration) setProgress((currentTime / duration) * 100);
  };

  const videoSlide = heroSlides.find((s) => s.type === "video");

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-navy" aria-label="Hero showcase">
      {/* Slides */}
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {slide.type === "video" ? (
            <video
              ref={bgVideoRef}
              src={slide.src}
              poster={slide.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              className="w-full h-full object-cover lg:blur-2xl lg:scale-125 lg:brightness-75"
            />
          ) : (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 1}
              className={`object-cover ${i === current ? "animate-ken-burns" : ""}`}
              sizes="100vw"
            />
          )}
          <div
            className={`absolute inset-0 ${
              slide.type === "video"
                ? "bg-gradient-to-t from-black/85 via-black/30 to-black/50 lg:bg-gradient-to-r lg:from-navy/95 lg:via-navy/60 lg:to-navy/30"
                : "bg-gradient-to-r from-black/75 via-black/40 to-black/20"
            }`}
          />
        </div>
      ))}

      {/* Content */}
      <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 md:px-12 flex items-end lg:items-center pb-40 md:pb-24 lg:pb-0 pt-24">
        <div className="w-full grid lg:grid-cols-2 gap-10 items-center">
          {/* Text */}
          <div key={current} className="text-center lg:text-left animate-hero-text">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full border border-gold/50 bg-black/30 backdrop-blur-sm text-gold text-[11px] md:text-xs font-semibold tracking-[0.3em] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              Premium Luxury Township
            </span>
            <h1 className="font-playfair text-white text-4xl md:text-6xl xl:text-7xl font-bold leading-[1.05] drop-shadow-2xl mb-5">
              Sunteck
              <br className="hidden lg:block" />{" "}
              <span className="bg-gradient-to-r from-gold-light via-gold to-gold-dark bg-clip-text text-transparent">
                Ultra World
              </span>
            </h1>
            <p className="text-white/85 text-base md:text-xl max-w-lg mx-auto lg:mx-0 mb-6 leading-relaxed">
              150 Acres of Aspirational Living in Naigaon West
            </p>
            <div className="hidden sm:flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {HIGHLIGHTS.map((h) => (
                <span key={h} className="px-3 py-1 rounded-md bg-white/10 backdrop-blur-sm border border-white/15 text-white/90 text-xs md:text-sm">
                  {h}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button onClick={onEnquire} className="btn-gold px-8 py-4 text-base animate-pulse-gold">
                Enquire Now
              </button>
              <a
                href="#highlights"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("highlights")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-outline-gold px-8 py-4 text-base text-white border-white hover:bg-white hover:text-navy"
              >
                Explore Project
              </a>
            </div>
          </div>

          {/* Framed video (desktop) */}
          {videoSlide && (
            <div
              className={`hidden lg:flex justify-center transition-all duration-700 ${
                isVideoSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
              }`}
            >
              <div className="relative group">
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gold/30 blur-2xl" />
                <div className="relative h-[68vh] max-h-[640px] aspect-[9/16] rounded-[2rem] overflow-hidden border-2 border-gold/70 shadow-2xl bg-black">
                  <video
                    ref={fgVideoRef}
                    src={videoSlide.src}
                    poster={videoSlide.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold tracking-widest uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    Property Tour
                  </div>
                  <button
                    onClick={openFullscreen}
                    aria-label="Watch full screen"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-gold text-white flex items-center justify-center backdrop-blur-sm transition-colors"
                  >
                    <FaExpand size={12} />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 h-1 bg-white/20">
                    <div className="h-full bg-gold transition-[width] duration-300" style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video controls */}
      {isVideoSlide && (
        <div className="absolute bottom-[5.5rem] md:bottom-6 left-4 md:left-6 z-30 flex items-center gap-2">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="w-10 h-10 rounded-full bg-black/40 hover:bg-gold backdrop-blur-sm border border-white/30 text-white flex items-center justify-center transition-all"
          >
            {isPlaying ? <FaPause size={13} /> : <FaPlay size={13} />}
          </button>
          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="h-10 px-4 rounded-full bg-black/40 hover:bg-gold backdrop-blur-sm border border-white/30 text-white flex items-center gap-2 text-xs font-medium transition-all"
          >
            {isMuted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />}
            <span className="hidden sm:inline">{isMuted ? "Tap for sound" : "Sound on"}</span>
          </button>
        </div>
      )}

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 hover:bg-gold backdrop-blur-sm border border-white/30 text-white hidden md:flex items-center justify-center transition-all duration-200 hover:scale-110"
      >
        <FaChevronLeft size={16} />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 hover:bg-gold backdrop-blur-sm border border-white/30 text-white hidden md:flex items-center justify-center transition-all duration-200 hover:scale-110"
      >
        <FaChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-[6.25rem] md:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {heroSlides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={() => goTo(i)}
            aria-label={`Go to ${slide.type === "video" ? "video" : `slide ${i + 1}`}`}
            className={`transition-all duration-300 rounded-full ${
              i === current ? "w-8 h-2.5 bg-gold" : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 right-6 z-30 text-white/60 text-xs hidden md:flex flex-col items-center gap-1">
        <span className="text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-white/40 animate-pulse" />
      </div>
    </section>
  );
}
