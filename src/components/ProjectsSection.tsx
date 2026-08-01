"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ProjectDetailModal, { ProjectDetail } from "./ProjectDetailModal";

const PROJECTS: ProjectDetail[] = [
  {
    number: "01",
    title: "Subsea Pipeline Network, North Sea",
    paragraph1:
      "A 120km subsea pipeline connecting offshore platforms to onshore processing terminals, engineered for extreme pressure and corrosive marine environments.",
    paragraph2:
      "The project involved detailed route engineering, corrosion-resistant coating specification, and tie-in design across three offshore platforms, completed on schedule despite challenging North Sea weather windows.",
    image: "/images/hero-2.jpg",
    alt: "Pipeline welder in orange coveralls working amid sparks on an offshore rig deck",
    client: "North Sea Energy Partners",
    location: "North Sea, United Kingdom",
    duration: "18 months",
    scope: [
      "Subsea route survey and geotechnical analysis",
      "Pipeline stress and corrosion engineering",
      "Platform tie-in and riser design",
      "Installation supervision and commissioning",
    ],
  },
  {
    number: "02",
    title: "Gulf FPSO Integration Project",
    paragraph1:
      "Design and integration of a floating production, storage, and offloading unit supporting deepwater operations across multiple subsea wells.",
    paragraph2:
      "Our team led structural and process integration across the topsides, mooring system, and subsea manifolds, coordinating closely with the client's operations team to ensure a smooth transition to first oil.",
    image: "/images/about-2.jpg",
    alt: "Illuminated offshore oil platform at night",
    client: "Gulf Offshore Holdings",
    location: "Gulf of Mexico, USA",
    duration: "26 months",
    scope: [
      "FPSO topsides integration engineering",
      "Mooring and riser system design",
      "Subsea manifold tie-back",
      "Commissioning and start-up support",
    ],
  },
  {
    number: "03",
    title: "Coastal Refinery Modernization",
    paragraph1:
      "Full-scope upgrade of processing units and safety systems at a coastal refinery, delivered without disrupting continuous operations.",
    paragraph2:
      "Delivered in phases to keep the refinery running throughout construction, the modernization upgraded process safety systems, control infrastructure, and key processing units to current industry standards.",
    image: "/images/service-2.jpg",
    alt: "Two engineers in red and blue coveralls walking through a processing plant",
    client: "Coastal Refining Co.",
    location: "Gulf Coast, USA",
    duration: "14 months",
    scope: [
      "Process unit upgrade design",
      "Safety instrumented systems overhaul",
      "Brownfield construction planning",
      "Environmental compliance review",
    ],
  },
  {
    number: "04",
    title: "Powering Energy Infrastructure, One Project at a Time.",
    paragraph1:
      "Engineered to withstand the most demanding operational environments, with robust safety systems and advanced construction methodologies.",
    paragraph2:
      "This flagship development connected multiple production platforms via elevated walkways and shared utility corridors, consolidating operations and reducing long-term maintenance costs.",
    image: "/images/projects-hero.jpg",
    alt: "Aerial view of a connected offshore oil platform complex",
    client: "Major International Operator",
    location: "Offshore Southeast Asia",
    duration: "31 months",
    scope: [
      "Multi-platform field architecture",
      "Elevated walkway and bridge design",
      "Shared utilities and flare system integration",
      "Full EPCI project delivery",
    ],
  },
];

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(PROJECTS.length - 1);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null
  );
  const active = PROJECTS[activeIndex];

  return (
    <section className="relative bg-[#5a5a5a] px-6 py-24 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-16">
        <div className="relative max-w-md pl-14">
          <div className="absolute left-0 top-0 flex h-full w-6 flex-col items-center">
            <span className="h-3 w-px bg-white/40" />
            <span className="mt-3 h-1.5 w-1.5 rounded-full bg-white/50" />
            <span className="flex-1 w-px bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
            <span className="my-3 h-10 w-px bg-white/25" />
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 border-white bg-black/40 text-sm font-bold text-white">
              {active.number}
            </span>
          </div>

          <span
            aria-hidden
            className="pointer-events-none absolute -top-8 left-14 select-none font-heading text-6xl font-extrabold text-white/10 sm:text-7xl"
          >
            PROJECTS
          </span>

          <div key={activeIndex} className="animate-fade-in-up">
            <h2 className="font-heading relative min-h-[8rem] text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {active.title}
            </h2>
            <p className="relative mt-5 text-white/80">{active.paragraph1}</p>
          </div>

          <Link
            href="/projects"
            className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            Explore More
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="relative w-full max-w-xl">
          <div className="relative aspect-[4/3]">
            <button
              type="button"
              onClick={() => setSelectedProject(active)}
              aria-label={`View details for ${active.title}`}
              className="group absolute inset-0 overflow-hidden rounded-tr-3xl"
            >
              {PROJECTS.map((project, index) => (
                <Image
                  key={project.image}
                  src={project.image}
                  alt={project.alt}
                  fill
                  priority={index === activeIndex}
                  className={`object-cover transition-all duration-700 group-hover:scale-105 ${
                    index === activeIndex ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              ))}
              <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
            </button>

            <button
              type="button"
              onClick={() => setSelectedProject(active)}
              aria-label="View project details"
              className="absolute bottom-0 left-1/2 flex h-14 w-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg transition-colors hover:bg-orange-600"
            >
              <span aria-hidden>→</span>
            </button>
          </div>

          <div className="mt-16 flex items-center justify-center gap-3">
            {PROJECTS.map((project, index) => (
              <button
                key={project.image}
                type="button"
                aria-label={`Go to project ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all ${
                  index === activeIndex
                    ? "scale-125 bg-orange-500"
                    : "bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
