import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

const TILES = [
  {
    label: "Latest news",
    href: "#blog",
    image: "/images/blog-1.jpg",
    alt: "Engineers reviewing plans at an outdoor site",
    external: false,
  },
  {
    label: "Investors",
    href: "#investors",
    image: "/images/hero-3.jpg",
    alt: "Offshore crew operating deck machinery",
    external: false,
  },
  {
    label: "Sustainability",
    href: "#",
    image: "/images/sustainability.jpg",
    alt: "Technicians installing rooftop solar panels",
    external: false,
  },
  {
    label: "Careers",
    href: "#",
    image: "/images/hero-1.jpg",
    alt: "Two offshore workers in orange coveralls scanning the horizon",
    external: true,
  },
];

export default function CompanyOverviewSection() {
  return (
    <section className="bg-white px-6 py-16 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="max-w-2xl rounded-2xl border border-black/15 p-8 text-black/70">
            <p>
              Justin Carter Engineering is a global oil and gas engineering
              firm. We design, construct, and maintain offshore and onshore
              infrastructure — from platform design to pipeline integrity.
              We also support clients advancing digital engineering, safety
              systems, and sustainable energy solutions. Our purpose is to
              engineer a safer, more reliable energy future, today and
              tomorrow.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {TILES.map((tile) => (
            <Link key={tile.label} href={tile.href} className="group block">
              <div className="relative aspect-square overflow-hidden rounded-2xl">
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                />
              </div>
              <div className="mt-3 flex items-center gap-1 text-base font-medium text-black">
                {tile.label}
                {tile.external && <ArrowUpRight className="h-4 w-4" />}
              </div>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
