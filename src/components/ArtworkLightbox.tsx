"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ExternalLink,
  Smartphone,
  Monitor,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import { Artwork } from "@/src/data/artworks";

interface ArtworkLightboxProps {
  artwork: Artwork | null;
  onClose: () => void;
}

type PreviewMode = "raw" | "phone" | "desktop";

export default function ArtworkLightbox({
  artwork,
  onClose,
}: ArtworkLightboxProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>("raw");

  // Reset preview mode whenever a new artwork opens + lock body scroll + Esc to close
  useEffect(() => {
    if (!artwork) return;

    setPreviewMode("raw");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [artwork, onClose]);

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={artwork.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0d0d10] border border-white/[0.1] shadow-2xl grid grid-cols-1 lg:grid-cols-[1.45fr_0.85fr]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.15] border border-white/10 text-zinc-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Stage: Raw Artwork or Device Mockup */}
            <div className="relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[480px] lg:min-h-[600px] p-6 sm:p-10 bg-[#070709] border-b lg:border-b-0 lg:border-r border-white/[0.07]">
              {/* Subtle dominant color glow behind stage */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${artwork.dominantColor}24, transparent 68%)`,
                }}
                className="pointer-events-none absolute inset-0"
              />

              {/* Mode Switcher */}
              <div className="relative z-10 mb-6 inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/[0.09]">
                <button
                  type="button"
                  onClick={() => setPreviewMode("raw")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    previewMode === "raw"
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Artwork</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("phone")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    previewMode === "phone"
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Phone</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("desktop")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    previewMode === "desktop"
                      ? "bg-white text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
              </div>

              {/* Stage Canvas */}
              <div className="relative z-10 w-full flex items-center justify-center">
                {previewMode === "raw" && (
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl ${
                      artwork.orientation === "mobile"
                        ? "w-[260px] sm:w-[300px] aspect-[9/16]"
                        : "w-full max-w-xl aspect-[16/9]"
                    }`}
                  >
                    <Image
                      src={artwork.previewUrl}
                      alt={artwork.title}
                      fill
                      sizes="(max-width: 1024px) 90vw, 60vw"
                      className="object-cover select-none"
                      draggable={false}
                    />
                  </div>
                )}

                {previewMode === "phone" && (
                  <div className="relative w-[245px] sm:w-[270px] aspect-[9/19.5] rounded-[42px] p-2.5 bg-zinc-900 border-[3px] border-zinc-700 shadow-2xl">
                    {/* Dynamic Island */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 w-20 h-5 rounded-full bg-black" />
                    <div className="relative w-full h-full rounded-[32px] overflow-hidden bg-black">
                      <Image
                        src={artwork.previewUrl}
                        alt={`${artwork.title} on phone`}
                        fill
                        sizes="300px"
                        className="object-cover select-none"
                        draggable={false}
                      />
                      {/* Minimalist lockscreen clock */}
                      <div className="relative z-10 pt-12 text-center text-white drop-shadow">
                        <p className="text-4xl font-light tracking-tight">
                          09:41
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-widest opacity-80 mt-0.5">
                          Lock Screen Preview
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {previewMode === "desktop" && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    <div className="relative w-full aspect-[16/10] rounded-t-2xl p-2.5 bg-zinc-900 border-2 border-zinc-700 shadow-2xl">
                      <div className="relative w-full h-full rounded-lg overflow-hidden bg-black">
                        <Image
                          src={artwork.previewUrl}
                          alt={`${artwork.title} on desktop`}
                          fill
                          sizes="640px"
                          className="object-cover select-none"
                          draggable={false}
                        />
                      </div>
                    </div>
                    <div className="w-28 h-3 bg-zinc-800 rounded-b-lg border-x border-b border-zinc-700" />
                  </div>
                )}
              </div>
            </div>

            {/* Right Panel: Metadata & Buy Me a Coffee Checkout */}
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
                  {artwork.collection}
                </p>
                <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-white mb-4">
                  {artwork.title}
                </h2>

                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-3xl font-medium text-white">
                    {artwork.price}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    Single Edition License
                  </span>
                </div>

                {/* Spec Grid */}
                <dl className="grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-5 font-mono text-xs">
                  <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
                    <dt className="text-zinc-500 mb-1">Category</dt>
                    <dd className="text-zinc-200">{artwork.category}</dd>
                  </div>
                  <div className="rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
                    <dt className="text-zinc-500 mb-1">Aspect Ratio</dt>
                    <dd className="text-zinc-200">{artwork.aspectRatio}</dd>
                  </div>
                  <div className="col-span-2 rounded-xl bg-white/[0.02] border border-white/[0.06] p-3">
                    <dt className="text-zinc-500 mb-1">Master File Resolution</dt>
                    <dd className="text-zinc-200">{artwork.resolution}</dd>
                  </div>
                </dl>
              </div>

              {/* Buy Me a Coffee CTA */}
              <div className="space-y-3">
                <a
                  href={artwork.bmacUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-full bg-white hover:bg-zinc-200 text-black font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Checkout on Buy Me a Coffee</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-zinc-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>
                    Opens BMAC in a new tab • Uncompressed download
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}