"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smartphone, Monitor, Layers } from "lucide-react";
import { CATEGORIES, Category, Orientation } from "@/src/data/artworks";

export type OrientationFilter = "all" | Orientation;

interface GalleryHeaderProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
  selectedOrientation: OrientationFilter;
  onSelectOrientation: (orientation: OrientationFilter) => void;
  totalCount: number;
  filteredCount: number;
}

const ORIENTATION_OPTIONS: {
  value: OrientationFilter;
  label: string;
  icon: React.ReactNode;
}[] = [
  { value: "all", label: "All", icon: <Layers className="w-3.5 h-3.5" /> },
  { value: "mobile", label: "9:16", icon: <Smartphone className="w-3.5 h-3.5" /> },
  { value: "desktop", label: "16:9", icon: <Monitor className="w-3.5 h-3.5" /> },
];

export default function GalleryHeader({
  selectedCategory,
  onSelectCategory,
  selectedOrientation,
  onSelectOrientation,
  totalCount,
  filteredCount,
}: GalleryHeaderProps) {
  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-xl bg-[#070709]/75 border-b border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-col gap-4">
        {/* Top Row: Minimalist Brand & Live Catalog Counter */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="text-lg sm:text-xl font-medium tracking-[0.2em] uppercase text-white">
              Aether
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              / Curated AI Visuals
            </span>
          </div>

          <div className="font-mono text-xs text-zinc-400 bg-white/[0.03] border border-white/[0.08] px-3 py-1 rounded-full">
            Showing <span className="text-white">{filteredCount}</span> of{" "}
            <span>{totalCount}</span>
          </div>
        </div>

        {/* Bottom Row: Category Pills & Orientation Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          {/* Category Filter Pills */}
          <nav
            aria-label="Artwork categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive ? "text-black" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </nav>

          {/* Aspect Ratio / Orientation Filter */}
          <div
            role="group"
            aria-label="Screen orientation filter"
            className="inline-flex items-center self-start sm:self-auto p-1 rounded-full bg-white/[0.03] border border-white/[0.08]"
          >
            {ORIENTATION_OPTIONS.map((option) => {
              const isActive = selectedOrientation === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onSelectOrientation(option.value)}
                  className={`relative flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    isActive ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeOrientationPill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.12] border border-white/[0.1] -z-10"
                    />
                  )}
                  {option.icon}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}