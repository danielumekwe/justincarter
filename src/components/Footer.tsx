"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import {
  HiOutlineLocationMarker,
  HiOutlineMail,
  HiOutlinePhone,
} from "react-icons/hi";
import { IoSendSharp } from "react-icons/io5";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "Twitter", href: "https://twitter.com", Icon: FaTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "YouTube", href: "https://youtube.com", Icon: FaYoutube },
  { label: "Instagram", href: "https://instagram.com", Icon: FaInstagram },
];

const USEFUL_LINKS = [
  { label: "About us", href: "#about" },
  { label: "Our Best Services", href: "#services" },
  { label: "Request Visit", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] pt-24">
      <div className="relative mx-4 overflow-hidden rounded-tl-[100px] rounded-tr-3xl bg-white sm:mx-6 md:mx-10 lg:mx-20">
        <span
          aria-hidden
          className="pointer-events-none absolute right-0 top-0 h-20 w-20 rounded-bl-[80px] bg-orange-500"
        />

        <div className="px-8 pt-16 pb-24 sm:px-12 lg:px-16 lg:pt-[120px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center">
              <Image
                src="/logo/justin-carter.png"
                alt="Justin Carter Engineering"
                width={913}
                height={280}
                className="h-auto w-[220px] sm:w-[260px]"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-black/60">
              Justin Carter Engineering is a premier oil and gas engineering
              firm providing integrated offshore and onshore solutions. We
              partner with global operators to deliver safe, efficient, and
              innovative energy infrastructure projects.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-black/70 transition-colors hover:border-black hover:bg-black hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-black">
              Get In Touch
            </h3>
            <ul className="mt-5 flex flex-col gap-5">
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-black/15 text-black/70">
                  <HiOutlineLocationMarker className="h-5 w-5" />
                </span>
                <span className="text-sm leading-6 text-black/60">
                  1200 Energy Plaza, Suite 400,
                  <br />
                  Houston, Texas 77002,
                  <br />
                  USA
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-black/15 text-black/70">
                  <HiOutlinePhone className="h-5 w-5" />
                </span>
                <span className="text-sm leading-6 text-black/60">
                  +1 713 555 0147
                  <br />
                  +1 713 555 0148
                </span>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-black/15 text-black/70">
                  <HiOutlineMail className="h-5 w-5" />
                </span>
                <span className="text-sm leading-6 text-black/60">
                  info@justincarterengineering.us
                  <br />
                  projects@justincarterengineering.us
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg font-bold text-black">
              Useful Link
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {USEFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 text-sm text-black/60 transition-colors hover:text-orange-500"
                  >
                    <ChevronRight className="h-4 w-4 flex-shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-black/10 pt-10 md:flex-row md:items-center md:justify-between">
          <h3 className="font-heading max-w-md text-2xl font-bold text-black">
            Subscribe To Get The Latest Industry Updates
          </h3>
          <form
            onSubmit={(event) => event.preventDefault()}
            className="flex w-full max-w-md items-center gap-3"
          >
            <input
              type="email"
              required
              placeholder="Enter Email"
              className="w-full rounded-full border border-black/15 px-5 py-3 text-sm text-black outline-none placeholder:text-black/40 focus:border-orange-500"
            />
            <button
              type="submit"
              className="inline-flex flex-shrink-0 items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
            >
              Subscribe Now
              <IoSendSharp className="h-4 w-4" />
            </button>
          </form>
        </div>
        </div>

        <div className="flex w-full flex-col items-center justify-between gap-3 bg-orange-500 px-6 py-5 text-sm text-white sm:flex-row lg:px-16">
          <span>Copyright © 2025 Justin Carter Engineering, All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="transition-colors hover:text-black">
              Terms of service
            </Link>
            <Link href="/privacy" className="transition-colors hover:text-black">
              Privacy policy
            </Link>
            <Link href="/cookies" className="transition-colors hover:text-black">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
