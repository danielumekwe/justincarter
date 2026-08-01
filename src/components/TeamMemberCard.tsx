"use client";

import Image from "next/image";
import { Phone } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const SOCIALS = [
  { label: "Facebook", href: "https://facebook.com", Icon: FaFacebookF },
  { label: "Twitter", href: "https://twitter.com", Icon: FaTwitter },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: FaLinkedinIn },
];

interface TeamMemberCardProps {
  name: string;
  title: string;
  gradient: string;
  image?: string;
}

export default function TeamMemberCard({
  name,
  title,
  gradient,
  image,
}: TeamMemberCardProps) {
  return (
    <div className="team-card group relative h-[440px] w-[380px] flex-shrink-0 overflow-hidden rounded-2xl">
      {image ? (
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
          sizes="380px"
        />
      ) : (
        <div className={`absolute inset-0 ${gradient}`} />
      )}
      <div className="pointer-events-none absolute right-0 top-0 h-14 w-14 bg-[#0d0d0d] [clip-path:polygon(0_0,100%_0,100%_100%)]" />

      <div className="panel absolute left-6 right-6 top-[325px] bottom-6 flex flex-col rounded-2xl bg-[rgba(23,23,23,0.7)] p-5 backdrop-blur-[5px] transition-all duration-[400ms] ease-out group-hover:top-6 group-hover:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-bold text-white">{name}</h3>
            <p className="text-sm text-white/70">{title}</p>
          </div>
          <a
            href="tel:+17135550147"
            aria-label={`Call ${name}`}
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 text-white transition-colors hover:bg-white hover:text-orange-500"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-auto flex items-center gap-4 pt-4 opacity-0 invisible transition-all duration-[400ms] group-hover:opacity-100 group-hover:visible">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>

      <style jsx>{`
        .panel {
          mask-image: url("/shapes/panel-notch-sm.svg");
          -webkit-mask-image: url("/shapes/panel-notch-sm.svg");
          mask-size: 100% 100%;
          -webkit-mask-size: 100% 100%;
          mask-repeat: no-repeat;
          -webkit-mask-repeat: no-repeat;
        }
        .team-card:hover .panel {
          mask-image: url("/shapes/panel-notch-lg.svg");
          -webkit-mask-image: url("/shapes/panel-notch-lg.svg");
        }
      `}</style>
    </div>
  );
}
