"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceDetailModal, { ServiceDetail } from "./ServiceDetailModal";

interface Service extends ServiceDetail {
  description: string;
  reverse: boolean;
}

const SERVICES: Service[] = [
  {
    number: "01",
    category: "Offshore Engineering",
    title: "Offshore Platform Engineering",
    description:
      "Designing and constructing fixed and floating offshore platforms, subsea production systems, and marine terminals. Incorporating advanced structural analysis, corrosion protection, and dynamic positioning systems. Our post-installation support ensures operational continuity throughout the asset lifecycle.",
    image: "/images/service-1.jpg",
    alt: "Offshore oil platform illuminated at dusk with a purple sky",
    reverse: false,
    paragraph1:
      "Our offshore engineering services encompass fixed platform design, floating production systems, and subsea infrastructure development. We deliver integrated solutions that optimize production while maintaining the highest safety and environmental standards.",
    paragraph2:
      "From FEED through detailed engineering and installation support, Justin Carter Engineering manages complex offshore projects for major global operators, ensuring regulatory compliance and operational excellence across the full asset lifecycle.",
    clients: "Major Gulf Operator",
    projectDate: "13 June, 2023",
    completionDate: "22 July, 2025",
    locations: "Gulf of Mexico, USA",
    benefitsIntro:
      "We provide comprehensive offshore engineering solutions tailored to each client's operational requirements. Our multidisciplinary approach ensures seamless integration of structural, process, and subsea systems.",
    benefits: [
      "Integrated topsides and jacket design",
      "Subsea production system engineering",
      "Flow assurance and pipeline routing",
      "Installation and hookup support",
      "Asset integrity management programs",
    ],
  },
  {
    number: "02",
    category: "Onshore Engineering",
    title: "Onshore Facility Design",
    description:
      "Engineering onshore oil and gas processing facilities, LNG terminals, and petrochemical plants. Incorporating process optimization, safety systems, and environmental compliance. Using advanced 3D modeling and digital twin technology to ensure precision from concept to commissioning.",
    image: "/images/service-2.jpg",
    alt: "Two engineers in red and blue coveralls walking through a processing plant",
    reverse: true,
    paragraph1:
      "Our onshore engineering team delivers full-spectrum facility design for processing plants, refineries, and LNG terminals. We integrate process optimization with rigorous safety and environmental compliance from the earliest design stages.",
    paragraph2:
      "Using advanced 3D modeling and digital twin technology, Justin Carter Engineering ensures every onshore facility is built to precise specifications, from concept through commissioning and long-term operation.",
    clients: "National Petrochemical Co.",
    projectDate: "4 March, 2022",
    completionDate: "18 September, 2024",
    locations: "Jubail, Saudi Arabia",
    benefitsIntro:
      "Our onshore engineering solutions are tailored to demanding process environments, balancing throughput, safety, and regulatory compliance at every stage.",
    benefits: [
      "Process plant and refinery design",
      "LNG terminal engineering",
      "Process safety management systems",
      "Modular construction planning",
      "Material selection for extreme conditions",
    ],
  },
  {
    number: "03",
    category: "Field Development",
    title: "Field Development & EPCI",
    description:
      "Integrated field development planning, engineering, procurement, construction, and installation (EPCI) services. From front-end engineering design (FEED) to full project execution, we manage complex offshore and onshore developments for major oil and gas operators.",
    image: "/images/service-3.jpg",
    alt: "Offshore crew in safety gear preparing a lifeboat on a platform deck",
    reverse: false,
    paragraph1:
      "We provide integrated field development planning and full EPCI execution, taking projects from front-end engineering design through procurement, construction, and installation.",
    paragraph2:
      "Justin Carter Engineering manages complex offshore and onshore developments end-to-end, coordinating multidisciplinary teams to deliver major oil and gas projects safely, on schedule, and within budget.",
    clients: "International Energy Consortium",
    projectDate: "9 January, 2021",
    completionDate: "30 November, 2024",
    locations: "Offshore West Africa",
    benefitsIntro:
      "Our EPCI teams manage every phase of field development, giving clients a single point of accountability from concept to first production.",
    benefits: [
      "Front-end engineering design (FEED)",
      "Procurement and vendor management",
      "Offshore construction and installation",
      "Commissioning and start-up support",
      "Project and schedule management",
    ],
  },
  {
    number: "04",
    category: "Asset Integrity",
    title: "Asset Integrity & Maintenance",
    description:
      "Comprehensive asset integrity management, inspection, maintenance, and modification services. Ensuring regulatory compliance, extending asset life, and optimizing performance through risk-based inspection and reliability-centered maintenance programs.",
    image: "/images/service-4.jpg",
    alt: "Aerial view of an offshore platform near the coastline with support vessels",
    reverse: true,
    paragraph1:
      "Our asset integrity programs cover inspection, maintenance, and modification services that keep critical infrastructure compliant, reliable, and safe throughout its operating life.",
    paragraph2:
      "We apply risk-based inspection and reliability-centered maintenance methodologies to extend asset life and optimize performance, minimizing unplanned downtime for our clients.",
    clients: "Regional Pipeline Operator",
    projectDate: "21 May, 2023",
    completionDate: "14 February, 2025",
    locations: "Gulf Coast, USA",
    benefitsIntro:
      "We help operators protect their assets and their people with integrity programs built around real operating risk, not just inspection schedules.",
    benefits: [
      "Risk-based inspection planning",
      "Corrosion and structural monitoring",
      "Reliability-centered maintenance",
      "Regulatory compliance management",
      "Life extension and modification studies",
    ],
  },
];

export default function ServicesSection() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <section id="services" className="bg-[#111111] px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-white/10 pb-12">
          <div className="relative max-w-xl">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 left-0 select-none font-heading text-6xl font-extrabold text-white/5 sm:text-7xl"
            >
              SERVICES
            </span>
            <h2 className="font-heading relative text-4xl font-semibold text-white sm:text-5xl">
              We Provide Our Services
            </h2>
            <p className="relative mt-4 text-white/70">
              We are an oil and gas engineering firm with over 25 years of
              expertise, and our main goal is to provide exceptional
              technical solutions to our partners and clients worldwide.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            All Services
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="divide-y divide-white/10">
          {SERVICES.map((service) => (
            <div
              key={service.number}
              className={`flex flex-col gap-10 py-14 md:items-center ${
                service.reverse ? "md:flex-row-reverse" : "md:flex-row"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelected(service)}
                aria-label={`View details for ${service.title}`}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-tr-3xl md:w-1/2"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
              </button>

              <div className="flex gap-6 md:w-1/2">
                <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-white/20 text-sm font-semibold text-white">
                  {service.number}
                </span>
                <div>
                  <span className="text-lg font-medium uppercase tracking-wide text-orange-500">
                    Oil & Gas Engineering
                  </span>
                  <h3 className="font-heading mt-1 text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    {service.description}
                  </p>
                  <div className="mt-6 border-t border-white/10 pt-6">
                    <button
                      type="button"
                      onClick={() => setSelected(service)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      View Details
                      <span aria-hidden>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailModal service={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
