"use client";

import Image from "next/image";
import { useEffect } from "react";
import {
  FaBehance,
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaVimeoV,
} from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { IoSendSharp } from "react-icons/io5";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "Twitter", href: "https://twitter.com", Icon: FaTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
  { label: "Behance", href: "https://behance.net", Icon: FaBehance },
  { label: "Vimeo", href: "https://vimeo.com", Icon: FaVimeoV },
];

interface NavLink {
  label: string;
  href: string;
}

interface MenuPanelProps {
  open: boolean;
  onClose: () => void;
  navLinks: NavLink[];
}

export default function MenuPanel({ open, onClose, navLinks }: MenuPanelProps) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden
        className={`fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto bg-white px-8 py-10 shadow-2xl transition-transform duration-300 sm:px-10 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-lg text-black transition-colors hover:bg-black/5"
        >
          &times;
        </button>

        <div className="mt-2">
          <Image
            src="/logo/justin-carter.png"
            alt="Justin Carter Engineering"
            width={913}
            height={280}
            className="h-auto w-[245px]"
          />
        </div>

        <nav className="mt-8 flex flex-col gap-1 border-b border-black/10 pb-6 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="rounded-md py-2 text-sm font-medium text-black/80 transition-colors hover:text-orange-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="mt-8 text-sm leading-7 text-black/70">
          Justin Carter Engineering delivers comprehensive offshore and
          onshore engineering solutions to the global oil and gas industry.
          With decades of technical expertise, we partner with major
          operators to design, construct, and maintain critical energy
          infrastructure.
        </p>

        <h3 className="font-heading mt-10 text-xl font-bold text-black">Get In Touch</h3>
        <ul className="mt-5 flex flex-col gap-5">
          <li className="flex items-start gap-4">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <HiOutlineLocationMarker className="h-5 w-5" />
            </span>
            <span className="text-sm leading-6 text-black/70">
              1200 Energy Plaza, Suite 400,
              <br />
              Houston, Texas 77002,
              <br />
              USA
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <HiOutlinePhone className="h-5 w-5" />
            </span>
            <span className="text-sm leading-6 text-black/70">
              +1 713 555 0147
              <br />
              +1 713 555 0148
            </span>
          </li>
          <li className="flex items-start gap-4">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <HiOutlineMail className="h-5 w-5" />
            </span>
            <span className="text-sm leading-6 text-black/70">
              info@justincarterengineering.us
              <br />
              projects@justincarterengineering.us
            </span>
          </li>
        </ul>

        <h3 className="font-heading mt-10 text-xl font-bold text-black">Subscribe Now</h3>
        <form
          onSubmit={(event) => event.preventDefault()}
          className="mt-4 flex items-center justify-between border-b border-black/20 pb-2"
        >
          <input
            type="email"
            required
            placeholder="Email Address"
            className="w-full bg-transparent text-sm text-black outline-none placeholder:text-black/40"
          />
          <button type="submit" aria-label="Subscribe" className="text-orange-500">
            <IoSendSharp className="h-5 w-5" />
          </button>
        </form>

        <div className="mt-8 flex items-center gap-4 text-orange-500">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="transition-colors hover:text-orange-600"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </aside>
    </>
  );
}
