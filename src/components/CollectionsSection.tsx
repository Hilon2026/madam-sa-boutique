"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, X } from "lucide-react";
import {
  BOUTIQUE_CONFIG,
  type CollectionCategory,
} from "@/config/boutique";

export function CollectionsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCollection, setSelectedCollection] =
    useState<CollectionCategory | null>(null);

  useEffect(() => {
    if (!selectedCollection) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCollection(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedCollection]);

  const [ethnic, festive, contemporary, everyday, occasion] =
    BOUTIQUE_CONFIG.collections;

  return (
    <section
      id="collections"
      className="relative bg-ivory py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-gold/30 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
                {BOUTIQUE_CONFIG.collectionsSection.label}
              </span>
            </div>
            <h2 className="heading-section mt-4 font-serif font-normal text-espresso">
              {BOUTIQUE_CONFIG.collectionsSection.heading}
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed font-light text-espresso/80 sm:text-base">
            {BOUTIQUE_CONFIG.collectionsSection.description}
          </p>
        </motion.div>

        {/* Asymmetrical Editorial Grid — Row 1 (2 contrasting scales) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12 lg:gap-10">
          {ethnic && (
            <CollectionCard
              item={ethnic}
              index={0}
              className="md:col-span-7"
              aspectClass="aspect-[3/4] sm:aspect-[4/4.6]"
              archTop
              onSelect={setSelectedCollection}
            />
          )}
          {festive && (
            <CollectionCard
              item={festive}
              index={1}
              className="md:col-span-5 md:mt-14"
              aspectClass="aspect-[3/4]"
              onSelect={setSelectedCollection}
            />
          )}
        </div>

        {/* Asymmetrical Editorial Grid — Row 2 (3 varied editorial rhythms) */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-14 md:grid-cols-12 lg:gap-10">
          {contemporary && (
            <CollectionCard
              item={contemporary}
              index={2}
              className="md:col-span-4"
              aspectClass="aspect-[3/4]"
              onSelect={setSelectedCollection}
            />
          )}
          {everyday && (
            <CollectionCard
              item={everyday}
              index={3}
              className="md:col-span-4 md:mt-10"
              aspectClass="aspect-[3/4]"
              onSelect={setSelectedCollection}
            />
          )}
          {occasion && (
            <CollectionCard
              item={occasion}
              index={4}
              className="md:col-span-4"
              aspectClass="aspect-[3/4]"
              accentBorder
              onSelect={setSelectedCollection}
            />
          )}
        </div>

        <p className="mt-12 text-center font-sans text-xs tracking-[0.14em] uppercase text-espresso/60">
          {BOUTIQUE_CONFIG.collectionsSection.disclaimer}
        </p>
      </div>

      {/* Style Inspiration Quick-View Modal */}
      <AnimatePresence>
        {selectedCollection && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/75 p-4 backdrop-blur-xs"
            onClick={() => setSelectedCollection(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="collection-modal-title"
          >
            <motion.div
              initial={
                shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden border border-gold/45 bg-ivory md:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedCollection(null)}
                aria-label="Close style preview"
                className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center border border-gold/45 bg-ivory/90 text-wine transition-colors hover:bg-wine hover:text-ivory"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="relative aspect-[3/4] w-full bg-cream md:col-span-6">
                <Image
                  src={selectedCollection.image}
                  alt={selectedCollection.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover object-top"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-6">
                <div>
                  <span className="font-sans text-[11px] tracking-[0.26em] uppercase text-gold-text">
                    {selectedCollection.subtitle}
                  </span>
                  <h3
                    id="collection-modal-title"
                    className="mt-2 font-serif text-3xl font-normal text-espresso"
                  >
                    {selectedCollection.title}
                  </h3>
                  <div className="my-5 h-px w-14 bg-gold" />
                  <p className="font-sans text-sm leading-relaxed text-espresso/85">
                    {selectedCollection.description}
                  </p>
                  <p className="mt-4 font-serif text-base italic text-wine">
                    {selectedCollection.fabricNote}
                  </p>
                  <p className="mt-5 border-l-2 border-gold/60 pl-3 font-sans text-xs leading-relaxed text-espresso/70">
                    Style direction curated for visual inspiration. Visit our
                    Old Panvel boutique to explore our latest in-store looks.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href="#visit-us"
                    onClick={() => setSelectedCollection(null)}
                    className="inline-flex items-center justify-center gap-2 bg-wine px-5 py-3 font-sans text-xs font-medium tracking-[0.2em] uppercase text-ivory transition-colors hover:bg-wine-deep"
                  >
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>Visit Our Boutique</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface CollectionCardProps {
  item: CollectionCategory;
  index: number;
  className?: string;
  aspectClass: string;
  archTop?: boolean;
  accentBorder?: boolean;
  onSelect: (item: CollectionCategory) => void;
}

function CollectionCard({
  item,
  index,
  className = "",
  aspectClass,
  archTop = false,
  accentBorder = false,
  onSelect,
}: CollectionCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex flex-col ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
      >
        <div
          className={`relative w-full overflow-hidden bg-cream ${aspectClass} ${
            archTop ? "arch-frame" : ""
          } ${
            accentBorder
              ? "border border-wine/40 p-1.5"
              : "border border-gold/35"
          }`}
        >
          <div
            className={`relative h-full w-full overflow-hidden ${
              archTop ? "arch-frame" : ""
            }`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 38vw"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
              aria-hidden="true"
            />
            <span className="absolute top-4 left-4 bg-ivory/90 px-2.5 py-1 font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-wine backdrop-blur-xs">
              0{index + 1}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-start justify-between gap-4 border-b border-gold/25 pb-4">
          <div>
            <p className="font-sans text-[10px] font-medium tracking-[0.24em] uppercase text-gold-text">
              {item.subtitle}
            </p>
            <h3 className="mt-1 font-serif text-xl font-normal text-espresso transition-colors duration-300 group-hover:text-wine lg:text-2xl xl:text-[26px]">
              {item.title}
            </h3>
            <p className="mt-1.5 font-sans text-sm font-light text-espresso/75">
              {item.description}
            </p>
          </div>
          <span
            className="mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-gold/45 text-wine transition-all duration-300 group-hover:border-wine group-hover:bg-wine group-hover:text-ivory"
            aria-hidden="true"
          >
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
