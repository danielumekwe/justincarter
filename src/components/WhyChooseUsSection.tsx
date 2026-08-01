import Image from "next/image";
import { CheckCircle2, Play } from "lucide-react";

const REASONS = [
  "HSE Excellence",
  "Regulatory Compliance",
  "API/ASME Certified Engineers",
  "Advanced Simulation & Testing",
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative z-10 bg-white px-6 pb-0 pt-12 lg:px-16">
      <div className="relative mx-auto max-w-6xl">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-2 top-1/3 hidden h-3 w-3 rounded-full bg-orange-500 lg:block"
        />

        <div className="relative z-10 mb-[-260px] flex flex-col overflow-hidden rounded-3xl bg-neutral-100 shadow-2xl md:flex-row">
          <div className="flex flex-col justify-center p-10 md:w-1/2 md:p-14">
            <h2 className="font-heading text-4xl font-semibold leading-tight text-black">
              Why Choose Us For Oil &amp; Gas Engineering
            </h2>
            <p className="mt-4 text-black/60">
              Justin Carter Engineering delivers specialized offshore and
              onshore solutions that emphasize technical excellence,
              operational safety, and regulatory compliance across the global
              energy
              sector.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {REASONS.map((reason) => (
                <div
                  key={reason}
                  className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
                >
                  <CheckCircle2
                    className="h-5 w-5 flex-shrink-0 text-orange-500"
                    strokeWidth={2}
                  />
                  <span className="text-sm font-medium text-black">
                    {reason}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[440px] w-full md:w-1/2">
            <Image
              src="/images/hero-2.jpg"
              alt="Offshore crew performing maintenance work on rig equipment"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="pointer-events-none absolute right-0 top-0 h-14 w-14 bg-white [clip-path:polygon(0_0,100%_0,100%_100%)]" />

            <button
              type="button"
              aria-label="Play video"
              className="absolute bottom-8 right-8 flex h-14 w-14 items-center justify-center rounded-full bg-white/25 text-white backdrop-blur-sm transition-colors hover:bg-white/40"
            >
              <Play className="h-5 w-5 translate-x-0.5" fill="currentColor" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
