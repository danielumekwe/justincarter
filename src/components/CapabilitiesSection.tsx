import { Anchor, Cpu, Leaf, ShieldAlert, Waves, Workflow } from "lucide-react";
import ScrollCarousel from "./ScrollCarousel";

const CAPABILITIES = [
  { icon: Waves, label: "Pipeline Design" },
  { icon: ShieldAlert, label: "Safety & Risk" },
  { icon: Leaf, label: "Environmental Solutions" },
  { icon: Cpu, label: "Digital Engineering" },
  { icon: Anchor, label: "Subsea Systems" },
  { icon: Workflow, label: "Process Engineering" },
];

export default function CapabilitiesSection() {
  return (
    <section className="bg-white px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="relative text-center">
          <span
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 select-none font-heading text-6xl font-extrabold text-black/5 sm:text-7xl"
          >
            CAPABILITIES
          </span>
          <h2 className="font-heading relative text-4xl font-semibold text-black sm:text-5xl">
            Delivering Engineering Excellence
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-black/60">
            We are an oil and gas engineering firm with over 25 years of
            expertise, delivering comprehensive offshore and onshore
            solutions to global energy partners and clients.
          </p>
        </div>

        <div className="mt-16">
          <ScrollCarousel variant="light">
            {CAPABILITIES.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex h-[170px] w-[160px] flex-shrink-0 flex-col items-center justify-center gap-3 rounded-2xl bg-[#141414] p-4 text-center transition-transform duration-300 ease-out hover:-translate-y-2 hover:rotate-1 hover:shadow-xl sm:h-[185px] sm:w-[190px] sm:p-6 lg:h-[200px] lg:w-[220px]"
              >
                <Icon className="h-8 w-8 text-white" strokeWidth={1.5} />
                <span className="h-6 w-px bg-white/30" />
                <span className="font-heading text-base font-medium text-white sm:text-lg">{label}</span>
              </div>
            ))}
          </ScrollCarousel>
        </div>
      </div>
    </section>
  );
}
