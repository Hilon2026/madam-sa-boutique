import React from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { FashionEditorial } from "@/components/FashionEditorial";
import { BoutiqueExperience } from "@/components/BoutiqueExperience";
import { FashionGallery } from "@/components/FashionGallery";
import { VisitBoutique } from "@/components/VisitBoutique";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { StructuredData } from "@/components/StructuredData";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-wine focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase focus:text-ivory"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <FashionEditorial />
        <BoutiqueExperience />
        <FashionGallery />
        <VisitBoutique />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
