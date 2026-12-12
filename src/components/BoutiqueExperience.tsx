"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

function PhilosophyIcon({ id }: { id: string }) {
  const common = {
    viewBox: "0 0 40 40",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-9 w-9",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "timeless-elegance":
      return (
        <svg {...common}>
          <path
            d="M20 4C24.5 11 28 16 28 21.5C28 26.5 24.4 30.5 20 30.5C15.6 30.5 12 26.5 12 21.5C12 16 15.5 11 20 4Z"
            stroke="#641E36"
            strokeWidth="1.2"
          />
          <path
            d="M20 11C22.5 15.5 24 18.8 24 22C24 24.8 22.2 27 20 27C17.8 27 16 24.8 16 22C16 18.8 17.5 15.5 20 11Z"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
          <line
            x1="10"
            y1="35"
            x2="30"
            y2="35"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
        </svg>
      );
    case "individual-style":
      return (
        <svg {...common}>
          <circle cx="20" cy="20" r="14" stroke="#B99A60" strokeWidth="1.1" />
          <path
            d="M20 9L23.5 16.5L31 20L23.5 23.5L20 31L16.5 23.5L9 20L16.5 16.5L20 9Z"
            stroke="#641E36"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="20" r="2" stroke="#B99A60" strokeWidth="1.1" />
        </svg>
      );
    case "beautiful-details":
      return (
        <svg {...common}>
          <path
            d="M8 20C13 13 27 13 32 20C27 27 13 27 8 20Z"
            stroke="#641E36"
            strokeWidth="1.2"
          />
          <path
            d="M14 20L20 14L26 20L20 26L14 20Z"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
          <line
            x1="20"
            y1="6"
            x2="20"
            y2="11"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
          <line
            x1="20"
            y1="29"
            x2="20"
            y2="34"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path
            d="M11 33V19C11 12.5 15 8 20 6C25 8 29 12.5 29 19V33"
            stroke="#641E36"
            strokeWidth="1.2"
          />
          <path
            d="M15 33V20.5C15 16.2 17.2 13 20 11.5C22.8 13 25 16.2 25 20.5V33"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
          <line
            x1="7"
            y1="33"
            x2="33"
            y2="33"
            stroke="#B99A60"
            strokeWidth="1.1"
          />
        </svg>
      );
  }
}

export function BoutiqueExperience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="The Boutique Philosophy"
      className="relative bg-cream py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle Dusty Rose editorial wash band */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-rose/20"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
              {BOUTIQUE_CONFIG.experience.label}
            </span>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </div>

          <h2 className="heading-section mt-4 font-serif font-normal text-espresso">
            {BOUTIQUE_CONFIG.experience.heading}
          </h2>
        </motion.div>

        {/* Clean 4-column hairline-divided philosophy strip */}
        <div className="mt-14 border-y border-gold/40 bg-ivory/75">
          <div className="grid grid-cols-1 divide-y divide-gold/30 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {BOUTIQUE_CONFIG.experience.features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-start px-7 py-9 sm:border-b sm:border-gold/25 sm:odd:border-r lg:border-b-0 lg:odd:border-r-0"
              >
                <div className="flex w-full items-center justify-between">
                  <PhilosophyIcon id={feature.id} />
                  <span className="font-serif text-lg italic text-gold-text/80">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-serif text-2xl font-normal text-wine">
                  {feature.title}
                </h3>

                <div className="my-3.5 h-px w-10 bg-gold/70" aria-hidden="true" />

                <p className="font-sans text-sm leading-relaxed font-light text-espresso/80">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
