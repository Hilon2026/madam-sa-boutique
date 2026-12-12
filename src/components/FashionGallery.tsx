"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";

export function FashionGallery() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = BOUTIQUE_CONFIG.gallery;

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section id="gallery" className="bg-ivory py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-5 border-b border-gold/30 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span className="font-sans text-[11px] font-medium tracking-[0.28em] uppercase text-gold-text">
                {BOUTIQUE_CONFIG.gallerySection.label}
              </span>
            </div>
            <h2 className="heading-section mt-4 font-serif font-normal text-espresso">
              {BOUTIQUE_CONFIG.gallerySection.heading}
            </h2>
          </div>

          <p className="max-w-sm font-sans text-xs leading-relaxed tracking-wide text-espresso/75 sm:text-sm">
            {BOUTIQUE_CONFIG.gallerySection.captionNote}
          </p>
        </motion.div>

        {/* True Editorial Masonry Columns */}
        <div className="mt-12 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {items.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title} (${item.category}) in lightbox`}
                className="relative block w-full overflow-hidden border border-gold/30 bg-cream text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
              >
                <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />

                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#302521]/75 via-[#302521]/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-ivory opacity-0 transition-all duration-400 group-hover:opacity-100">
                    <div>
                      <span className="block font-sans text-[10px] tracking-[0.22em] uppercase text-gold">
                        {item.category}
                      </span>
                      <span className="mt-1 block font-serif text-xl font-normal">
                        {item.title}
                      </span>
                    </div>
                    <span className="inline-flex h-9 w-9 items-center justify-center border border-ivory/40 bg-wine/80 text-ivory">
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </div>
              </button>

              <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
                <span className="font-serif text-lg text-espresso">
                  {item.title}
                </span>
                <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-gold-text">
                  {item.category}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1715]/92 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-gold/40 bg-ivory md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-gold/40 bg-ivory/95 text-wine transition-colors hover:bg-wine hover:text-ivory"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              {/* Image stage */}
              <div className="relative flex h-[56vh] w-full items-center justify-center bg-[#231A17] md:h-[78vh] md:w-2/3">
                <Image
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-contain p-3 sm:p-6"
                />

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-gold/40 bg-ivory/90 text-wine transition-colors hover:bg-wine hover:text-ivory"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-gold/40 bg-ivory/90 text-wine transition-colors hover:bg-wine hover:text-ivory"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>

              {/* Editorial Caption Panel */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:w-1/3">
                <div>
                  <span className="font-sans text-[10px] font-medium tracking-[0.26em] uppercase text-gold-text">
                    {activeItem.category}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl font-normal text-espresso">
                    {activeItem.title}
                  </h3>
                  <div className="my-5 h-px w-12 bg-gold" />
                  <p className="font-sans text-sm leading-relaxed font-light text-espresso/85">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="mt-6 border-t border-gold/30 pt-4">
                  <div className="flex items-center justify-between text-xs text-espresso/70">
                    <span className="font-sans tracking-[0.2em] uppercase">
                      Look {String(activeIndex + 1).padStart(2, "0")} /{" "}
                      {String(items.length).padStart(2, "0")}
                    </span>
                    <span className="font-serif italic text-wine">
                      Style Inspiration
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
