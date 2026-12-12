"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Layered Editorial Photography Composition */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-lg pb-12 pr-6 sm:pb-16 sm:pr-12 lg:mx-0">
            {/* Primary Atelier Still Life */}
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 24 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[3/4] w-[86%] overflow-hidden border border-gold/40 bg-ivory"
            >
              <Image
                src={BOUTIQUE_CONFIG.about.primaryImage}
                alt={BOUTIQUE_CONFIG.about.primaryImageAlt}
                fill
                sizes="(max-width: 1024px) 85vw, 42vw"
                className="object-cover"
              />
            </motion.div>

            {/* Overlapping Macro Fabric Embroidery Detail */}
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 36 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute right-0 bottom-0 w-[48%] border-[6px] border-ivory bg-ivory shadow-[0_18px_40px_-24px_rgba(48,37,33,0.4)] sm:w-[44%]"
            >
              <div className="relative aspect-square w-full overflow-hidden border border-gold/45">
                <Image
                  src={BOUTIQUE_CONFIG.about.detailImage}
                  alt={BOUTIQUE_CONFIG.about.detailImageAlt}
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Editorial Narrative */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pl-6"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
              {BOUTIQUE_CONFIG.about.label}
            </span>
          </div>

          <h2 className="heading-section mt-5 font-serif font-normal text-espresso">
            {BOUTIQUE_CONFIG.about.heading}
          </h2>

          <div className="my-7 flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-gold/75" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
            <span className="h-px w-12 bg-gold/75" />
          </div>

          <p className="max-w-xl font-sans text-base leading-relaxed font-light text-espresso/85 sm:text-[17px]">
            {BOUTIQUE_CONFIG.about.description}
          </p>

          <div className="mt-9 inline-flex items-center gap-3 border-y border-gold/45 py-3 pr-4">
            <span
              className="h-1.5 w-1.5 rotate-45 bg-wine"
              aria-hidden="true"
            />
            <span className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-wine">
              {BOUTIQUE_CONFIG.brand.registeredNote}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
