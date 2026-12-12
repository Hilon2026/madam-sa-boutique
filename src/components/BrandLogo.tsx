import React from "react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

interface MonogramProps {
  className?: string;
  variant?: "dark" | "light";
}

export function MSMonogram({
  className = "h-10 w-10",
  variant = "dark",
}: MonogramProps) {
  const primaryStroke = variant === "light" ? "#FBF6ED" : "#641E36";
  const accentStroke = "#B99A60";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle octagonal / heritage arch frame */}
      <circle
        cx="32"
        cy="32"
        r="29"
        stroke={accentStroke}
        strokeWidth="0.9"
        strokeOpacity="0.8"
      />
      <circle
        cx="32"
        cy="32"
        r="25.5"
        stroke={accentStroke}
        strokeWidth="0.5"
        strokeOpacity="0.45"
        strokeDasharray="2 2"
      />
      {/* Top ornamental diamond */}
      <path
        d="M32 4.5L34.2 7.2L32 9.9L29.8 7.2L32 4.5Z"
        stroke={accentStroke}
        strokeWidth="0.9"
      />
      {/* Interlocking thin-line M and S */}
      <path
        d="M17.5 43V22.5L26.5 34.5L35.5 22.5V43"
        stroke={primaryStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M45.8 25.4C45.8 22.9 43.2 21.6 40.4 21.6C37.5 21.6 35.3 23.2 35.3 25.6C35.3 28.2 37.8 29.4 40.9 30.6C44.3 31.9 46.5 33.4 46.5 36.7C46.5 39.9 43.7 42.3 39.9 42.3C36.8 42.3 34.4 40.9 33.5 38.7"
        stroke={accentStroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Delicate bottom flourish */}
      <line
        x1="22"
        y1="48.5"
        x2="42"
        y2="48.5"
        stroke={accentStroke}
        strokeWidth="0.8"
        strokeOpacity="0.75"
      />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "dark" | "light";
  showMonogram?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showMonogram = true,
  size = "md",
  className = "",
}: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-ivory" : "text-wine";
  const subColor =
    variant === "light" ? "text-gold" : "text-espresso/80";

  const sizing = {
    sm: {
      monogram: "h-8 w-8",
      title: "text-lg sm:text-xl tracking-[0.16em]",
      sub: "text-[9px] tracking-[0.38em]",
    },
    md: {
      monogram: "h-10 w-10",
      title: "text-xl sm:text-2xl tracking-[0.18em]",
      sub: "text-[9.5px] tracking-[0.42em]",
    },
    lg: {
      monogram: "h-12 w-12",
      title: "text-2xl sm:text-3xl tracking-[0.2em]",
      sub: "text-[10px] tracking-[0.46em]",
    },
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {showMonogram && (
        <MSMonogram className={sizing.monogram} variant={variant} />
      )}
      <div className="flex flex-col items-start leading-none">
        <span
          className={`font-serif font-medium uppercase ${sizing.title} ${titleColor}`}
        >
          {BOUTIQUE_CONFIG.brand.displayLineOne}
        </span>
        <span
          className={`mt-1 font-sans font-normal uppercase ${sizing.sub} ${subColor}`}
        >
          {BOUTIQUE_CONFIG.brand.displayLineTwo}
        </span>
      </div>
    </div>
  );
}
