"use client";

import { useEffect } from "react";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export interface ProjectDetail {
  number: string;
  title: string;
  image: string;
  alt: string;
  paragraph1: string;
  paragraph2: string;
  client: string;
  location: string;
  duration: string;
  scope: string[];
}

interface ProjectDetailModalProps {
  project: ProjectDetail | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  const details: [string, string][] = [
    ["Client", project.client],
    ["Location", project.location],
    ["Duration", project.duration],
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
              src={project.image}
              alt={project.alt}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 768px, 100vw"
            />
          </div>

          <div className="p-6 sm:p-10">
            <span className="text-lg font-medium uppercase tracking-wide text-orange-500">
              Project {project.number}
            </span>
            <h3 className="font-heading mt-1 text-2xl font-bold text-white">
              {project.title}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
              <div className="space-y-4 text-sm leading-6 text-white/70">
                <p>{project.paragraph1}</p>
                <p>{project.paragraph2}</p>
              </div>

              <dl className="space-y-3 text-sm">
                {details.map(([label, value]) => (
                  <div key={label} className="flex gap-2">
                    <dt className="w-24 flex-shrink-0 text-white/50">
                      {label}:
                    </dt>
                    <dd className="text-white">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10">
              <h4 className="font-heading text-lg font-semibold text-white">Project Scope:</h4>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {project.scope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/80"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500"
                      strokeWidth={2}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
            >
              Discuss a Project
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
