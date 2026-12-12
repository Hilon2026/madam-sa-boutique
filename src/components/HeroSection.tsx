"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import { MSMonogram } from "@/components/BrandLogo";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const textVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.75,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ivory pt-7 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-16"
    >
      {/* Subtle architectural background tone on right */}
      <div
        className="pointer-events-none absolute top-0 right-0 hidden h-full w-1/3 bg-cream/65 lg:block"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Editorial Column (~42%) */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5 lg:pr-4">
          <motion.div
            custom={0.05}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
              {BOUTIQUE_CONFIG.hero.label}
            </span>
          </motion.div>

          <motion.h1
            custom={0.18}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="heading-hero mt-6 font-serif font-normal text-espresso"
          >
            {BOUTIQUE_CONFIG.hero.headingLine1}
            <span className="mt-1 block italic font-normal text-wine">
              {BOUTIQUE_CONFIG.hero.headingLine2}
            </span>
          </motion.h1>

          <motion.div
            custom={0.28}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="my-6 h-px w-20 bg-gold/75"
            aria-hidden="true"
          />

          <motion.p
            custom={0.34}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="max-w-md font-sans text-base leading-relaxed font-light text-espresso/85 sm:text-[17px]"
          >
            {BOUTIQUE_CONFIG.hero.description}
          </motion.p>

          <motion.div
            custom={0.44}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="mt-7 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#collections"
              className="group inline-flex items-center justify-center gap-2.5 whitespace-nowrap bg-wine px-6 py-3.5 font-sans text-xs font-medium tracking-[0.18em] uppercase text-ivory transition-all duration-300 hover:bg-wine-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              <span>{BOUTIQUE_CONFIG.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
            <a
              href="#visit-us"
              className="inline-flex items-center justify-center whitespace-nowrap border border-wine/45 px-6 py-3.5 font-sans text-xs font-medium tracking-[0.18em] uppercase text-wine transition-all duration-300 hover:border-wine hover:bg-wine/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              {BOUTIQUE_CONFIG.hero.secondaryCta}
            </a>
          </motion.div>

          {/* Subtle scroll indicator */}
          <motion.a
            href="#about"
            custom={0.56}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="mt-8 hidden items-center gap-3 text-espresso/65 transition-colors hover:text-wine lg:inline-flex"
          >
            <span className="relative flex h-8 w-px overflow-hidden bg-gold/30">
              <span
                className={`h-3 w-full bg-wine ${
                  shouldReduceMotion ? "" : "animate-bounce"
                }`}
              />
            </span>
            <span className="font-sans text-[10px] tracking-[0.28em] uppercase">
              Scroll to explore
            </span>
          </motion.a>
        </div>

        {/* Right Fashion Editorial Frame (~58%) */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 1.04 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 1.0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto max-w-xl lg:ml-auto lg:max-w-none"
          >
            {/* Offset subtle gold architectural hairline frame */}
            <div
              className="pointer-events-none absolute -top-3 -right-3 bottom-4 left-4 hidden border border-gold/55 arch-frame sm:block"
              aria-hidden="true"
            />

            <div className="relative aspect-[3/4] w-full overflow-hidden arch-frame border border-gold/40 bg-cream sm:aspect-[4/5] lg:aspect-[5/6] lg:max-h-[660px]">
              <Image
                src={BOUTIQUE_CONFIG.hero.image}
                alt={BOUTIQUE_CONFIG.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top"
              />
              {/* Soft subtle edge vignette for editorial depth */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Subtle editorial crest badge */}
            <div className="absolute bottom-4 left-4 flex items-center gap-3 border border-gold/50 bg-ivory/95 px-4 py-2.5 backdrop-blur-xs sm:bottom-6 sm:left-6">
              <MSMonogram className="h-7 w-7" variant="dark" />
              <div className="leading-tight">
                <p className="font-serif text-sm italic text-wine">
                  {BOUTIQUE_CONFIG.brand.tagline}
                </p>
                <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-espresso/75">
                  Old Panvel · Maharashtra
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
