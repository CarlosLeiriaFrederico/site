"use client";

import Image from "next/image";
import clsx from "clsx";

type BrandLogoProps = {
  className?: string;
  size?: "hero" | "nav" | "footer";
};

export default function BrandLogo({
  className,
  size = "hero",
}: BrandLogoProps) {
  const isHero = size === "hero";
  const isFooter = size === "footer";
  
  return (
    <div className={clsx("flex flex-col items-start text-left", className)}>
      {/* Logo Image */}
      <div className={clsx(
        "relative shrink-0 transition-all",
        isHero ? "h-28 w-44" : "h-14 w-24"
      )}>
        <Image
          src="/logo-afk.png"
          alt="AFK Digital Logo"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Main Text: AFK DIGITAL */}
      <div className={clsx(
        "font-montserrat uppercase tracking-[0.25em] font-bold leading-none",
        isHero ? "text-[2.6rem] mt-4" : "text-[1.2rem] mt-2"
      )}>
        <span className="text-black">AFK</span>{" "}
        <span className="text-[#ea1616]">DIGITAL</span>
      </div>

      {/* Tagline */}
      {!isFooter && (
        <div className={clsx(
          "flex items-center gap-2 uppercase font-medium tracking-[0.3em] text-black/60",
          isHero ? "text-[0.65rem] mt-3" : "text-[0.4rem] mt-1"
        )}>
          <span>Soluções</span>
          <span className="h-1 w-1 rounded-full bg-[#ea1616]" />
          <span>Comércio</span>
          <span className="h-1 w-1 rounded-full bg-[#ea1616]" />
          <span>Prestação de Serviços</span>
        </div>
      )}

      {/* Decorative Dots (Hero only) */}
      {isHero && (
        <div className="flex items-center gap-1.5 mt-6">
          <span className="h-1.5 w-1.5 rounded-full bg-black/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#ea1616]" />
          <span className="h-1.5 w-1.5 rounded-full bg-black/80" />
        </div>
      )}
    </div>
  );
}
