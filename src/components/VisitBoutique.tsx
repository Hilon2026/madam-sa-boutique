"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import { MSMonogram } from "@/components/BrandLogo";

export function VisitBoutique() {
  const shouldReduceMotion = useReducedMotion();
  const [showInteractiveMap, setShowInteractiveMap] = useState(false);

  const { contact, address, brand, maps, visit } = BOUTIQUE_CONFIG;

  return (
    <section
      id="visit-us"
      className="relative bg-cream py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left: Store Information */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
              {visit.label}
            </span>
          </div>

          <h2 className="heading-section mt-4 font-serif font-normal text-espresso">
            {visit.heading}
          </h2>

          <p className="mt-4 font-sans text-base leading-relaxed font-light text-espresso/80">
            {visit.description}
          </p>

          {/* Verified Address Plaque */}
          <div className="mt-8 border border-gold/45 bg-ivory p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
              <MapPin
                className="mt-1 h-5 w-5 shrink-0 text-wine"
                strokeWidth={1.5}
              />
              <div>
                <h3 className="font-serif text-xl font-medium tracking-wider uppercase text-wine">
                  {brand.name}
                </h3>
                <address className="mt-2 font-sans text-sm leading-relaxed not-italic text-espresso/85">
                  {address.line1}
                  <br />
                  {address.line2}
                  <br />
                  {address.line3}
                </address>
              </div>
            </div>

            {/* Configurable optional details — hidden until verified info is provided */}
            {(contact.phone ||
              contact.whatsapp ||
              contact.email ||
              contact.openingHours) && (
              <div className="mt-5 space-y-2.5 border-t border-gold/30 pt-4 text-sm text-espresso/85">
                {contact.phone && (
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-wine" strokeWidth={1.5} />
                    <a
                      href={`tel:${contact.phone}`}
                      className="hover:text-wine"
                    >
                      {contact.phone}
                    </a>
                  </div>
                )}
                {contact.email && (
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-wine" strokeWidth={1.5} />
                    <a
                      href={`mailto:${contact.email}`}
                      className="hover:text-wine"
                    >
                      {contact.email}
                    </a>
                  </div>
                )}
                {contact.openingHours && (
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-wine" strokeWidth={1.5} />
                    <span>{contact.openingHours}</span>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-wine px-6 py-3.5 font-sans text-xs font-medium tracking-[0.2em] uppercase text-ivory transition-colors duration-300 hover:bg-wine-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
              >
                <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{visit.ctaDirections}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Privacy-Friendly Map Preview + On-Demand Google Maps Embed */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:col-span-7"
        >
          <div className="relative overflow-hidden border border-gold/50 bg-ivory p-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/30 bg-ivory sm:aspect-[16/11]">
              {showInteractiveMap ? (
                <iframe
                  title="Madam Sa Boutique — Old Panvel Location Map"
                  src={maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                  allowFullScreen
                />
              ) : (
                <div className="bg-heritage-jaali relative flex h-full w-full flex-col items-center justify-center bg-ivory p-6 text-center sm:p-10">
                  {/* Architectural street/grid artwork */}
                  <svg
                    viewBox="0 0 600 380"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 110H600M0 245H600M150 0V380M430 0V380"
                      stroke="#B99A60"
                      strokeWidth="0.8"
                      strokeOpacity="0.45"
                    />
                    <path
                      d="M65 340C180 260 280 210 540 90"
                      stroke="#641E36"
                      strokeWidth="1.1"
                      strokeOpacity="0.25"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="300"
                      cy="190"
                      r="96"
                      stroke="#B99A60"
                      strokeWidth="0.8"
                      strokeDasharray="3 4"
                      strokeOpacity="0.55"
                    />
                    <circle
                      cx="300"
                      cy="190"
                      r="54"
                      stroke="#641E36"
                      strokeWidth="0.9"
                      strokeOpacity="0.3"
                    />
                  </svg>

                  <div className="relative z-10 flex max-w-md flex-col items-center border border-gold/50 bg-ivory/95 px-6 py-7 backdrop-blur-xs sm:px-9">
                    <MSMonogram className="h-10 w-10" variant="dark" />
                    <span className="mt-3 font-sans text-[10px] font-medium tracking-[0.28em] uppercase text-gold-text">
                      Verified Boutique Location
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl font-normal text-wine">
                      MCCH Society · Old Panvel
                    </h3>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-espresso/80 sm:text-sm">
                      {address.full}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setShowInteractiveMap(true)}
                        className="border border-wine bg-ivory px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-wine transition-colors hover:bg-wine hover:text-ivory"
                      >
                        Load Interactive Map
                      </button>
                      <a
                        href={maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-gold/60 px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.18em] uppercase text-espresso transition-colors hover:border-wine hover:text-wine"
                      >
                        <span>Open Google Maps</span>
                        <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
