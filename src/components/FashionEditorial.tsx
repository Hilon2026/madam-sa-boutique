"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function FashionEditorial() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Signature Fashion Editorial"
      className="relative isolate overflow-hidden bg-wine-deep py-24 sm:py-28 lg:py-36"
    >
      {/* Full-Width Campaign Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={BOUTIQUE_CONFIG.editorial.image}
          alt={BOUTIQUE_CONFIG.editorial.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-[center_22%] opacity-65"
        />
        {/* Luxury Royal Wine Editorial Overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#380D1C]/95 via-[#641E36]/75 to-[#481326]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#380D1C]/70 via-transparent to-[#380D1C]/40"
          aria-hidden="true"
        />
      </div>

      {/* Inset Champagne Gold Editorial Magazine Border */}
      <div
        className="pointer-events-none absolute inset-4 border border-gold/30 sm:inset-7 lg:inset-10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl py-4 sm:py-8"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.3em] uppercase text-gold">
              {BOUTIQUE_CONFIG.editorial.label}
            </span>
          </div>

          <h2 className="heading-editorial mt-6 font-serif font-normal text-ivory">
            {BOUTIQUE_CONFIG.editorial.headingLine1}
            <span className="mt-1 block italic text-rose">
              {BOUTIQUE_CONFIG.editorial.headingLine2}
            </span>
          </h2>

          <div className="my-7 h-px w-20 bg-gold/75" aria-hidden="true" />

          <p className="max-w-lg font-sans text-base leading-relaxed font-light text-ivory/90 sm:text-lg">
            {BOUTIQUE_CONFIG.editorial.description}
          </p>

          <div className="mt-9">
            <a
              href="#visit-us"
              className="group inline-flex items-center gap-3 border border-gold/75 bg-wine/50 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] uppercase text-ivory backdrop-blur-xs transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-wine focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>{BOUTIQUE_CONFIG.editorial.cta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
