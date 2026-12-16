"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, Sparkles } from "lucide-react";
import { Artwork } from "@/src/data/artworks";

interface MasonryGalleryProps {
  artworks: Artwork[];
  onSelectArtwork: (artwork: Artwork) => void;
  onResetFilters: () => void;
}

export default function MasonryGallery({
  artworks,
  onSelectArtwork,
  onResetFilters,
}: MasonryGalleryProps) {
  if (artworks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-24 px-4 text-center border border-dashed border-white/[0.08] rounded-3xl bg-white/[0.01]"
      >
        <Sparkles className="w-6 h-6 text-zinc-500 mb-3" />
        <h3 className="text-base font-medium text-zinc-200 mb-1">
          No artworks match this combination
        </h3>
        <p className="text-sm text-zinc-500 mb-5 max-w-sm">
          Try switching the screen orientation back to All or exploring another visual collection.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider bg-white text-black hover:bg-zinc-200 transition-colors cursor-pointer"
        >
          Reset Filters
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
    >
      <AnimatePresence mode="popLayout">
        {artworks.map((art, index) => {
          const isPortrait = art.orientation === "mobile";

          return (
            <motion.article
              key={art.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{
                opacity: { duration: 0.25 },
                scale: { duration: 0.25 },
                layout: { type: "spring", stiffness: 350, damping: 30 },
              }}
              onClick={() => onSelectArtwork(art)}
              className="group relative break-inside-avoid rounded-2xl overflow-hidden bg-[#111114] border border-white/[0.08] hover:border-white/25 transition-colors duration-300 cursor-pointer"
            >
              {/* Dominant-color ambient hover aura */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${art.dominantColor}33, transparent 70%)`,
                }}
                className="pointer-events-none absolute -inset-4 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500 -z-10"
              />

              {/* Aspect-ratio container so images render crisply without layout jump */}
              <div
                className={`relative w-full overflow-hidden bg-zinc-900 ${
                  isPortrait ? "aspect-[9/16]" : "aspect-[16/9]"
                }`}
              >
                <Image
                  src={art.previewUrl}
                  alt={art.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={index < 4}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] select-none"
                  draggable={false}
                />

                {/* Top-right subtle price badge (always visible, ultra-clean) */}
                <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 font-mono text-xs text-white">
                  {art.price}
                </div>

                {/* Hover-revealed glassmorphic bottom bar */}
                <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 mb-0.5">
                      {art.category} • {art.aspectRatio}
                    </p>
                    <h2 className="text-sm sm:text-base font-medium text-white leading-snug">
                      {art.title}
                    </h2>
                  </div>

                  <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-black text-xs font-medium shadow-lg">
                    <Maximize2 className="w-3 h-3" />
                    Inspect
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}