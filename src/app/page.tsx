"use client";

import React, { useMemo, useState } from "react";
import GalleryHeader, { OrientationFilter } from "@/src/components/GalleryHeader";
import MasonryGallery from "@/src/components/MasonryGallery";
import { ARTWORKS, Artwork, Category } from "@/src/data/artworks";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedOrientation, setSelectedOrientation] =
    useState<OrientationFilter>("all");
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);

  const filteredArtworks = useMemo(() => {
    return ARTWORKS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesOrientation =
        selectedOrientation === "all" ||
        item.orientation === selectedOrientation;
      return matchesCategory && matchesOrientation;
    });
  }, [selectedCategory, selectedOrientation]);

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedOrientation("all");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <GalleryHeader
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedOrientation={selectedOrientation}
        onSelectOrientation={setSelectedOrientation}
        totalCount={ARTWORKS.length}
        filteredCount={filteredArtworks.length}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        {/* Minimalist Hero Intro */}
        <section className="mb-8 sm:mb-12 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 mb-2">
            Edition 01 // Digital Visual Vault
          </p>
          <h1 className="text-2xl sm:text-4xl font-light tracking-tight text-white">
            High-resolution worlds crafted for your screen.
          </h1>
        </section>

        {/* Masonry Gallery */}
        <MasonryGallery
          artworks={filteredArtworks}
          onSelectArtwork={(art) => setSelectedArtwork(art)}
          onResetFilters={handleResetFilters}
        />

        {/* Temporary indicator confirming card click before Module 4 Lightbox */}
        {selectedArtwork && (
          <div className="fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-full bg-white text-black font-mono text-xs shadow-2xl flex items-center gap-3">
            <span>Selected: {selectedArtwork.title}</span>
            <button
              type="button"
              onClick={() => setSelectedArtwork(null)}
              className="underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
      </main>
    </div>
  );
}