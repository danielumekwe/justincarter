import Image from "next/image";
import Link from "next/link";
import { Building2, Factory, Gauge } from "lucide-react";

const FEATURES = [
  {
    icon: Building2,
    title: "Offshore Engineering",
    description:
      "Comprehensive offshore platform design, subsea systems engineering, and floating production solutions. We deliver integrated topsides, jackets, and FPSO modifications that withstand harsh marine environments while maximizing production efficiency.",
  },
  {
    icon: Factory,
    title: "Onshore Engineering",
    description:
      "Full-spectrum onshore facility engineering including processing plants, refineries, and pipeline terminals. Our designs incorporate advanced process safety management, modular construction techniques, and rigorous material selection for extreme operating conditions.",
  },
  {
    icon: Gauge,
    title: "Pipeline & Flow Assurance",
    description:
      "End-to-end pipeline engineering, flow assurance analysis, and integrity management. We design subsea and onshore pipeline systems, pressure vessels, and storage facilities built to API, ASME, and international oil & gas standards.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-[#111111] px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="relative max-w-xl">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 left-0 select-none font-heading text-6xl font-extrabold text-white/5 sm:text-7xl"
            >
              ABOUT
            </span>
            <h2 className="font-heading relative text-4xl font-semibold text-white sm:text-5xl">
              About Us
            </h2>
            <p className="relative mt-4 text-white/70">
              We are a leading oil and gas engineering firm with over 25
              years of expertise, dedicated to delivering innovative offshore
              and onshore solutions to energy operators worldwide.
            </p>
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            Learn More
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-tr-3xl">
            <Image
              src="/images/about-1.jpg"
              alt="Offshore drilling platform silhouetted at sunset"
              fill
              className="object-cover"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-tr-3xl">
            <Image
              src="/images/about-2.jpg"
              alt="Illuminated offshore oil platform at night"
              fill
              className="object-cover"
              sizes="(min-width: 640px) 50vw, 100vw"
            />
          </div>
        </div>

        <p className="mx-auto mt-16 max-w-4xl text-center text-2xl font-normal leading-relaxed text-white/90">
          Justin Carter Engineering specializes in comprehensive energy
          infrastructure services, from subsea engineering to onshore
          facility design. Our commitment to precision engineering ensures
          safe, efficient, and sustainable operations across every project
          phase.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-white/15">
                <Icon className="h-6 w-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
