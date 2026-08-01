"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";

const TESTIMONIALS = [
  {
    quote:
      "The onshore facility design and EPCI management provided by Justin Carter Engineering was outstanding. Their team optimized our processing plant layout, reduced construction costs by 15%, and ensured full API compliance from day one.",
    name: "Alexan Micelito",
    title: "VP Engineering",
    avatar: "/images/avatar-1.jpg",
  },
  {
    quote:
      "Justin Carter Engineering's offshore platform team delivered exceptional structural and subsea engineering for our deepwater project. Their attention to safety and regulatory detail gave us complete confidence from FEED through installation.",
    name: "Diane Castellano",
    title: "Director of Operations",
    avatar: "/images/avatar-2.jpg",
  },
  {
    quote:
      "Their pipeline integrity program identified critical risks early and helped us extend asset life well beyond projected estimates. The reporting and communication throughout the engagement were first-class.",
    name: "Marcus Whitfield",
    title: "Head of Asset Integrity",
    avatar: "/images/avatar-3.jpg",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((current) => (current + 1) % TESTIMONIALS.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const testimonial = TESTIMONIALS[active];

  return (
    <section className="bg-white px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative max-w-xl">
          <span
            aria-hidden
            className="font-heading pointer-events-none absolute -top-10 left-0 select-none text-6xl font-extrabold text-black/5 sm:text-7xl"
          >
            TESTIMONIALS
          </span>
          <h2 className="font-heading relative text-4xl font-semibold text-black sm:text-5xl">
            What Our Clients Say
          </h2>
          <p className="relative mt-4 text-black/60">
            Real feedback from the operators and partners we&apos;ve worked
            with.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <div key={active} className="animate-fade-in-up relative">
              <div className="flex gap-1 text-orange-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5" fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <p className="relative mt-6 max-w-lg pr-12 text-xl leading-relaxed text-black/80">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <span
                aria-hidden
                className="font-heading pointer-events-none absolute right-0 top-4 select-none text-8xl leading-none text-orange-500/20"
              >
                &rdquo;
              </span>

              <div className="mt-8 flex items-center gap-4">
                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <div className="font-heading font-bold text-black">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-black/50">{testimonial.title}</div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2">
                {TESTIMONIALS.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    aria-label={`Go to testimonial ${index + 1}`}
                    onClick={() => setActive(index)}
                    className={`h-1 rounded-full transition-all ${
                      index === active
                        ? "w-10 bg-orange-500"
                        : "w-6 bg-black/15 hover:bg-black/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="relative h-[420px] w-full">
            <div className="absolute left-0 top-0 h-64 w-64 overflow-hidden rounded-3xl shadow-xl sm:h-72 sm:w-72">
              <Image
                src="/images/testimonial-2.jpg"
                alt="Engineer working on scaffolding at an industrial site"
                fill
                className="object-cover"
                sizes="288px"
              />
            </div>
            <div className="absolute bottom-0 right-0 h-64 w-64 overflow-hidden rounded-3xl shadow-xl sm:h-72 sm:w-72">
              <Image
                src="/images/consulting-worker.jpg"
                alt="Oil rig worker at an offshore platform during golden hour sunset"
                fill
                className="object-cover"
                sizes="288px"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
