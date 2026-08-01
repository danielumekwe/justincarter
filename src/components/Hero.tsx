"use client";

import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { useEffect, useState } from "react";

const SOCIAL_LINKS = [
  { label: "TWITTER", href: "https://twitter.com" },
  { label: "INSTAGRAM", href: "https://instagram.com" },
  { label: "FACEBOOK", href: "https://facebook.com" },
];

const HERO_SUBHEADING =
  "Delivering integrated offshore and onshore engineering solutions that power the global energy sector. From platform design to pipeline integrity, we ensure every project meets the highest standards of safety and performance.";

const SLIDES = [
  {
    src: "/images/hero-1.jpg",
    alt: "Two offshore workers in orange coveralls scanning the horizon from a platform deck",
    heading: "We Engineer Your Energy Future",
  },
  {
    src: "/images/hero-2.jpg",
    alt: "Pipeline welder in orange coveralls working amid sparks on an offshore rig deck",
    heading: "Engineering Excellence For Oil & Gas",
  },
  {
    src: "/images/hero-3.jpg",
    alt: "Offshore crew operating deck machinery with the coastline visible in the distance",
    heading: "Offshore & Onshore Energy Solutions",
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative flex h-[780px] max-h-[85vh] w-full bg-black pt-2">
      {/* Left social sidebar */}
      <div className="hidden w-20 flex-shrink-0 flex-col items-center justify-center gap-6 lg:flex">
        {SOCIAL_LINKS.map((social, index) => (
          <div key={social.href} className="flex flex-col items-center gap-6">
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium tracking-[0.3em] text-white/70 transition-colors hover:text-orange-500 [writing-mode:vertical-rl]"
            >
              {social.label}
            </a>
            {index < SOCIAL_LINKS.length - 1 && (
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
            )}
          </div>
        ))}
      </div>

      {/* Image panel */}
      <div className="relative flex flex-1 items-center overflow-hidden rounded-tl-[48px]">
        {SLIDES.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
            sizes="100vw"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/10 to-transparent" />

        {/* Chamfered top-right corner */}
        <div className="pointer-events-none absolute right-0 top-0 h-16 w-16 bg-black [clip-path:polygon(0_0,100%_0,100%_100%)]" />

        {/* Slide content */}
        <div className="relative z-10 flex w-full flex-col items-start gap-8 px-6 sm:px-10 lg:block lg:px-16">
          <div className="max-w-2xl lg:max-w-[62%]">
            <h1
              key={activeSlide}
              className="font-heading animate-fade-in-up min-h-[110px] text-[42px] font-bold leading-[1.1] text-white sm:min-h-[155px] sm:text-[56px] lg:min-h-[252px] lg:text-[80px] lg:leading-[94px]"
            >
              {SLIDES[activeSlide].heading}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
              {HERO_SUBHEADING}
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
            >
              Request Consultation
              <span aria-hidden>→</span>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Play video"
            className="relative flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors hover:bg-white/40 lg:absolute lg:left-[72%] lg:top-[30%] lg:h-20 lg:w-20 lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            <span
              aria-hidden
              className="absolute -inset-3 rounded-full border border-white/30"
            />
            <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
          </button>
        </div>

        {/* Watermark */}
        <span
          aria-hidden
          className="font-heading pointer-events-none absolute -bottom-6 left-4 select-none whitespace-nowrap text-[3.5rem] font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.25)] sm:text-[5rem] md:text-[6.5rem]"
        >
          JUSTIN CARTER
        </span>

        {/* Slide indicators */}
        <div className="absolute bottom-8 right-8 flex items-center gap-3">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setActiveSlide(index)}
              className={`h-1 rounded-full transition-all ${
                index === activeSlide
                  ? "w-10 bg-orange-500"
                  : "w-6 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Right scroll indicator */}
      <div className="hidden w-20 flex-shrink-0 flex-col items-center justify-center gap-4 lg:flex">
        <span className="text-sm font-medium tracking-[0.3em] text-white/70 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span aria-hidden className="text-white/70">
          ↓
        </span>
      </div>
    </section>
  );
}
