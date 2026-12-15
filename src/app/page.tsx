"use client";

import React, { useMemo, useState } from "react";
import GalleryHeader, { OrientationFilter } from "@/src/components/GalleryHeader";
import { ARTWORKS, Category } from "@/src/data/artworks";

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [selectedOrientation, setSelectedOrientation] =
    useState<OrientationFilter>("all");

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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-2">
            Module 2 Verification
          </p>
          <h1 className="text-2xl sm:text-4xl font-light tracking-tight text-white">
            High-resolution visual editions.
          </h1>
        </div>

        {/* Temporary state preview until Module 3 builds the Masonry Grid */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#111114]/70 p-6 font-mono text-xs text-zinc-400 space-y-2">
          <div>Active Category: <span className="text-white">{selectedCategory}</span></div>
          <div>Active Orientation: <span className="text-white">{selectedOrientation}</span></div>
          <div>
            Matching Items:{" "}
            <span className="text-white">
              {filteredArtworks.length > 0
                ? filteredArtworks.map((a) => a.title).join(", ")
                : "None for this filter combination"}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}