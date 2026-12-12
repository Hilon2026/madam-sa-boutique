"use client";

import React from "react";
import { ArrowUp, ExternalLink } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import { BrandLogo } from "@/components/BrandLogo";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-wine-deep text-ivory border-t border-gold/35">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-gold/25 pb-12 md:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <BrandLogo variant="light" size="md" />
            <p className="mt-4 font-serif text-lg italic text-rose">
              {BOUTIQUE_CONFIG.brand.tagline}
            </p>
            <p className="mt-3 max-w-xs font-sans text-xs leading-relaxed text-ivory/75">
              A contemporary Indian fashion boutique rooted in timeless
              craftsmanship and elegance in Old Panvel, Maharashtra.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {BOUTIQUE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-sm font-light text-ivory/85 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Boutique Address & Registration */}
          <div className="md:col-span-5">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.26em] uppercase text-gold">
              Boutique Address
            </h3>
            <address className="mt-4 font-sans text-sm leading-relaxed font-light not-italic text-ivory/85">
              <span className="block font-medium text-ivory">
                {BOUTIQUE_CONFIG.brand.name}
              </span>
              {BOUTIQUE_CONFIG.address.line1}
              <br />
              {BOUTIQUE_CONFIG.address.line2}
              <br />
              {BOUTIQUE_CONFIG.address.line3}
            </address>

            <a
              href={BOUTIQUE_CONFIG.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 border-b border-gold/60 pb-1 font-sans text-xs tracking-[0.2em] uppercase text-gold transition-colors hover:border-ivory hover:text-ivory"
            >
              <span>Get Directions</span>
              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>

            {/* Verified Registration Details */}
            <div className="mt-6 space-y-1 border-t border-gold/20 pt-4 font-sans text-xs text-ivory/70">
              <p>
                Legal Business Name:{" "}
                <span className="text-ivory/90">
                  {BOUTIQUE_CONFIG.legal.legalBusinessName}
                </span>
              </p>
              <p>
                GSTIN:{" "}
                <span className="tracking-wider text-ivory/90">
                  {BOUTIQUE_CONFIG.legal.gstin}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center font-sans text-xs font-light text-ivory/75 sm:text-left">
            &copy; {currentYear} Madam Sa Boutique. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2 font-sans text-[11px] tracking-[0.2em] uppercase text-ivory/90 transition-colors hover:border-gold hover:bg-wine hover:text-ivory"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
