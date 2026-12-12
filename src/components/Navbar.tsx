"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Menu, X } from "lucide-react";
import { BOUTIQUE_CONFIG } from "@/config/boutique";
import { BrandLogo, MSMonogram } from "@/components/BrandLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-gold/30 shadow-[0_10px_30px_-22px_rgba(48,37,33,0.28)]"
            : "bg-ivory/85 backdrop-blur-sm border-b border-gold/15"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#home"
            aria-label="Madam Sa Boutique — Home"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-wine"
          >
            <BrandLogo variant="dark" size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {BOUTIQUE_CONFIG.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-1 font-sans text-xs font-medium tracking-[0.2em] uppercase text-espresso/85 transition-colors hover:text-wine focus:outline-none focus-visible:text-wine"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center lg:flex">
            <a
              href="#visit-us"
              className="inline-flex items-center gap-2 border border-wine px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-wine transition-all duration-300 hover:bg-wine hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-wine focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
            >
              Visit Our Boutique
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-gold/40 text-wine transition-colors hover:bg-cream lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.25 }}
            className="fixed inset-0 z-50 bg-espresso/45 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: shouldReduceMotion ? 0.01 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-ivory px-6 py-6 shadow-2xl border-l border-gold/35"
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
            >
              <div>
                <div className="flex items-center justify-between border-b border-gold/30 pb-5">
                  <BrandLogo variant="dark" size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-10 w-10 items-center justify-center border border-gold/40 text-wine transition-colors hover:bg-cream"
                  >
                    <X className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-1">
                  {BOUTIQUE_CONFIG.navigation.map((item, idx) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: shouldReduceMotion ? 0 : 0.03 * idx + 0.04,
                        duration: 0.22,
                      }}
                      className="flex items-center justify-between border-b border-gold/20 py-4 font-serif text-2xl font-normal tracking-wide text-espresso transition-colors hover:text-wine"
                    >
                      <span>{item.label}</span>
                      <span className="font-sans text-[11px] tracking-[0.2em] text-gold-text">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-8">
                  <a
                    href="#visit-us"
                    onClick={() => setMobileOpen(false)}
                    className="flex w-full items-center justify-center gap-2 bg-wine px-6 py-3.5 font-sans text-xs font-medium tracking-[0.2em] uppercase text-ivory transition-colors hover:bg-wine-deep"
                  >
                    Visit Our Boutique
                  </a>
                </div>
              </div>

              <div className="border-t border-gold/30 pt-5">
                <div className="flex items-start gap-3 text-espresso/80">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-wine"
                    strokeWidth={1.5}
                  />
                  <p className="text-xs leading-relaxed">
                    {BOUTIQUE_CONFIG.address.full}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-serif text-sm italic text-wine">
                    {BOUTIQUE_CONFIG.brand.tagline}
                  </span>
                  <MSMonogram className="h-7 w-7 opacity-80" variant="dark" />
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
