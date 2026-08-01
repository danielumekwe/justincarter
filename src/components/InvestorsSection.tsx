import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Download } from "lucide-react";
import Reveal from "./Reveal";

export default function InvestorsSection() {
  return (
    <section id="investors" className="bg-white px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative">
          <span
            aria-hidden
            className="font-heading pointer-events-none absolute -top-10 left-0 select-none text-6xl font-extrabold text-black/5 sm:text-7xl"
          >
            INVESTORS
          </span>
          <h2 className="font-heading relative text-4xl font-semibold text-black sm:text-5xl">
            Investors
          </h2>
        </Reveal>

        <Reveal className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-black/10 p-8">
            <div className="text-xs text-black/50">JCE Share Price</div>

            <div className="mt-4 flex items-center gap-2">
              <ArrowUp className="h-5 w-5 flex-shrink-0 text-green-600" />
              <span className="font-heading text-3xl font-bold text-black">
                USD 84.50
              </span>
              <span className="text-sm font-semibold text-green-600">
                (+1.35)
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <ArrowUp className="h-5 w-5 flex-shrink-0 text-green-600" />
              <span className="font-heading text-3xl font-bold text-black">
                $3.8B
              </span>
              <span className="text-sm font-semibold text-green-600">
                (+2.1%)
              </span>
            </div>
            <div className="mt-1 text-xs text-black/40">
              Market Capitalization
            </div>

            <p className="mt-6 text-xs leading-5 text-black/50">
              Market data delayed by 20 minutes. For more information,
              please see the{" "}
              <Link href="#" className="underline hover:text-orange-500">
                disclaimer
              </Link>
              .
            </p>
          </div>

          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/projects-hero.jpg"
                alt="Aerial view of an offshore engineering project platform"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <div className="font-heading mt-4 text-lg font-bold text-black">
              Q2 2026 Results
            </div>
            <Link
              href="#"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-2.5 text-sm font-medium text-black transition-colors hover:border-orange-500 hover:text-orange-500"
            >
              Get the Detail
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/dividends-chart.jpg"
                alt="Stock market candlestick chart showing an upward trend"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <div className="font-heading mt-4 text-lg font-bold text-black">
              Dividends
            </div>
            <Link
              href="#"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-black/20 px-5 py-2.5 text-sm font-medium text-black transition-colors hover:border-orange-500 hover:text-orange-500"
            >
              Latest Update
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Link
            href="#"
            className="group flex items-center justify-between rounded-2xl bg-[#111111] px-8 py-8"
          >
            <div>
              <div className="font-heading text-2xl font-bold text-white">
                Annual Report 2025
              </div>
              <div className="mt-2 text-xs text-white/50">PDF / 4.2 MB</div>
            </div>
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition-colors group-hover:bg-orange-600">
              <Download className="h-4 w-4" />
            </span>
          </Link>

          <Link
            href="#"
            className="group flex items-center justify-between rounded-2xl border border-black/10 px-8 py-8"
          >
            <div>
              <div className="font-heading text-2xl font-bold text-black">
                Q1 2026 Earnings Release
              </div>
              <div className="mt-2 text-xs text-black/40">PDF / 355 KB</div>
            </div>
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-black/20 text-black transition-colors group-hover:border-orange-500 group-hover:text-orange-500">
              <Download className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
