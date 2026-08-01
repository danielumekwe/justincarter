import Image from "next/image";
import { Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function ConsultingSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#111111] px-6 py-24 lg:px-16">
      <span
        aria-hidden
        className="font-heading pointer-events-none absolute -top-10 left-0 select-none text-6xl font-extrabold text-white/5 sm:text-7xl"
      >
        CONSULTING
      </span>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:aspect-auto lg:h-[440px]">
            <Image
              src="/images/consulting-worker.jpg"
              alt="Oil rig worker at an offshore platform during golden hour sunset"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        </Reveal>

        <Reveal>
          <h2 className="font-heading relative text-4xl font-semibold leading-tight text-white sm:text-5xl">
            <span className="bg-white/5 [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">
              Have An Upcoming Oil &amp; Gas Project? Let&apos;s Talk Now!
            </span>
          </h2>
          <p className="mt-6 text-white/70">
            Contact Justin Carter Engineering to discuss your offshore or
            onshore engineering requirements. Our multidisciplinary team is
            ready to support your project from concept through completion.
          </p>

          <div className="mt-8 flex items-center gap-4">
            <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-white text-orange-500">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm text-white/60">Call Us Anytime:</div>
              <div className="font-heading text-xl font-bold text-white">
                +1 713 555 0147
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <span
        aria-hidden
        className="absolute right-0 top-1/2 hidden h-24 w-1.5 -translate-y-1/2 rounded-l-full bg-orange-500 lg:block"
      />
    </section>
  );
}
