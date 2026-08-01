import { DollarSign, Globe2, MapPin } from "lucide-react";
import Reveal from "./Reveal";

interface Location {
  name: string;
  type: "hq" | "office" | "site";
  x: number;
  y: number;
}

const LOCATIONS: Location[] = [
  { name: "Alaska", type: "site", x: 8, y: 12 },
  { name: "Canada", type: "site", x: 18, y: 19 },
  { name: "Houston", type: "hq", x: 24, y: 34 },
  { name: "Gulf of Mexico", type: "site", x: 26, y: 45 },
  { name: "Norway", type: "office", x: 51, y: 12 },
  { name: "Nigeria", type: "site", x: 52, y: 49 },
  { name: "Qatar", type: "office", x: 64, y: 37 },
  { name: "China", type: "site", x: 82, y: 27 },
  { name: "Malaysia", type: "site", x: 81, y: 53 },
  { name: "Australia", type: "site", x: 84, y: 72 },
];

const MARKER_STYLES: Record<Location["type"], string> = {
  hq: "",
  office: "h-2 w-2 bg-orange-500 sm:h-2.5 sm:w-2.5",
  site: "h-2 w-2 rounded-full bg-orange-400 ring-2 ring-white sm:h-2.5 sm:w-2.5",
};

export default function WorldwideOperationsSection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative flex flex-wrap items-start justify-between gap-10">
          <div className="relative max-w-xl">
            <span
              aria-hidden
              className="font-heading pointer-events-none absolute -top-10 left-0 select-none text-6xl font-extrabold text-black/5 sm:text-7xl"
            >
              GLOBAL
            </span>
            <h2 className="font-heading relative text-4xl font-semibold text-black sm:text-5xl">
              Worldwide Operations
            </h2>
            <p className="relative mt-4 text-black/60">
              We deliver offshore and onshore engineering solutions across
              the globe, partnering with operators to design, construct, and
              maintain critical energy infrastructure on a worldwide basis.
            </p>
          </div>

          <div className="flex gap-10">
            <div>
              <Globe2 className="h-7 w-7 text-orange-500" strokeWidth={1.5} />
              <div className="font-heading mt-2 text-3xl font-bold text-black">
                14
              </div>
              <div className="mt-1 max-w-[11rem] text-xs font-semibold uppercase tracking-wide text-black/70">
                Countries with operations and activities
              </div>
            </div>
            <div>
              <DollarSign className="h-7 w-7 text-orange-500" strokeWidth={1.5} />
              <div className="font-heading mt-2 text-3xl font-bold text-black">
                $2.5B
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-black/70">
                In managed project value
              </div>
              <div className="text-xs text-black/40">
                Across active engagements
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="relative mt-16 w-full">
          <div
            className="relative w-full"
            style={{ aspectRatio: "2776 / 1163" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/world-map.svg"
              alt="World map showing Justin Carter Engineering's project locations"
              className="absolute inset-0 h-full w-full object-contain"
            />

            {LOCATIONS.map((location) => (
              <div
                key={location.name}
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2"
              >
                {location.type === "hq" ? (
                  <MapPin
                    className="h-3 w-3 flex-shrink-0 fill-orange-600 text-orange-600 sm:h-4 sm:w-4"
                    strokeWidth={1.5}
                  />
                ) : (
                  <span
                    className={`flex-shrink-0 ${MARKER_STYLES[location.type]}`}
                  />
                )}
                <span className="h-px w-2 flex-shrink-0 border-t border-dashed border-black/30 sm:w-5" />
                <span className="whitespace-nowrap text-[9px] font-semibold text-black sm:text-xs">
                  {location.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-black/10 pt-8 text-sm text-black/70">
            <span className="text-xs font-semibold uppercase tracking-wide text-black/40">
              Key
            </span>
            <span className="flex items-center gap-2">
              <MapPin
                className="h-4 w-4 fill-orange-600 text-orange-600"
                strokeWidth={1.5}
              />
              Headquarters
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-orange-500" />
              Regional Office
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400 ring-2 ring-white ring-offset-1 ring-offset-white" />
              Project Site
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
