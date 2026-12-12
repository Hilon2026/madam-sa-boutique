import React from "react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function AnnouncementBar() {
  return (
    <div className="bg-wine text-ivory border-b border-gold/30">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center">
        <span
          className="hidden h-1 w-1 rotate-45 bg-gold sm:inline-block"
          aria-hidden="true"
        />
        <p className="font-sans text-[11px] font-normal tracking-[0.22em] uppercase text-ivory/95 sm:text-xs">
          {BOUTIQUE_CONFIG.brand.announcement}
        </p>
        <span
          className="hidden h-1 w-1 rotate-45 bg-gold sm:inline-block"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
