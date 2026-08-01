"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fadeTimer = setTimeout(() => setFadingOut(true), 1400);
    const removeTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = previousOverflow;
    }, 1800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Justin Carter Engineering"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="animate-fade-in-up flex w-full max-w-md flex-col items-center px-8">
        <Image
          src="/logo/justin-carter.png"
          alt="Justin Carter Engineering"
          width={913}
          height={280}
          priority
          className="h-auto w-[240px] sm:w-[280px]"
        />
        <div className="relative mt-8 h-1 w-64 overflow-hidden rounded-full bg-[#eeeeee] sm:w-72">
          <div className="animate-preloader-sweep absolute inset-y-0 left-0 w-1/2 rounded-full bg-orange-500" />
        </div>
      </div>
    </div>
  );
}
