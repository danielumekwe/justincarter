"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export interface ServiceDetail {
  number: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  paragraph1: string;
  paragraph2: string;
  clients: string;
  projectDate: string;
  completionDate: string;
  locations: string;
  benefitsIntro: string;
  benefits: string[];
}

interface ServiceDetailModalProps {
  service: ServiceDetail | null;
  onClose: () => void;
}

export default function ServiceDetailModal({
  service,
  onClose,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  if (!service) return null;

  const details: [string, string][] = [
    ["Service Category", service.category],
    ["Clients", service.clients],
    ["Project Date", service.projectDate],
    ["Completion Date", service.completionDate],
    ["Locations", service.locations],
  ];

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/70 px-4 py-10 sm:py-16"
      >
        <div
          onClick={(event) => event.stopPropagation()}
          className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl bg-[#141414] shadow-2xl"
        >
          <div className="relative aspect-[16/7] w-full">
            <Image
              src="/images/modal-hero.jpg"
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 768px, 100vw"
            />
          </div>

          <div className="p-6 sm:p-10">
            <span className="text-lg font-medium uppercase tracking-wide text-orange-500">
              {service.category}
            </span>
            <h3 className="font-heading mt-1 text-2xl font-bold text-white">
              {service.title}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div className="space-y-4 text-sm leading-6 text-white/70">
                <p>{service.paragraph1}</p>
                <p>{service.paragraph2}</p>
              </div>

              <dl className="space-y-3 text-sm">
                {details.map(([label, value]) => (
                  <div key={label} className="flex gap-2">
                    <dt className="w-36 flex-shrink-0 text-white/50">
                      {label}:
                    </dt>
                    <dd className="text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </div>

              <div>
                <h4 className="font-heading text-lg font-semibold text-white">
                  Services Benefits:
                </h4>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {service.benefitsIntro}
                </p>
                <ul className="mt-4 space-y-3">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500"
                        strokeWidth={2}
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
            >
              Get in Touch
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="fixed right-6 top-6 z-[60] flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-lg text-white transition-colors hover:bg-black/80"
      >
        &times;
      </button>
    </>
  );
}
