export type Category = "All" | "Cinematic" | "Anime" | "Minimal" | "Sci-Fi";
export type Orientation = "mobile" | "desktop";

export interface Artwork {
  id: string;
  title: string;
  collection: string;
  category: Exclude<Category, "All">;
  orientation: Orientation;
  aspectRatio: string;       // e.g., "9:16" or "16:9"
  resolution: string;        // e.g., "4K UHD" or "8K RAW"
  price: string;             // Display price, e.g., "$3"
  previewUrl: string;        // High-res WebP preview URL
  bmacUrl: string;           // Direct Buy Me a Coffee Extra link
  dominantColor: string;     // Subtle hover glow tint (hex)
}

export const CATEGORIES: Category[] = [
  "All",
  "Cinematic",
  "Anime",
  "Minimal",
  "Sci-Fi",
];

// Placeholder high-res images so you can test immediately; swap with your own URLs later
export const ARTWORKS: Artwork[] = [
  {
    id: "art-01",
    title: "Neon Rain Protocol",
    collection: "Nightfall Series",
    category: "Sci-Fi",
    orientation: "mobile",
    aspectRatio: "9:16",
    resolution: "4K • 2160x3840",
    price: "$3",
    previewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
    bmacUrl: "https://buymeacoffee.com/yourhandle/e/12345",
    dominantColor: "#3b82f6",
  },
  {
    id: "art-02",
    title: "Crimson Horizon",
    collection: "Widescreen Editions",
    category: "Cinematic",
    orientation: "desktop",
    aspectRatio: "16:9",
    resolution: "8K • 7680x4320",
    price: "$5",
    previewUrl: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=1400&auto=format&fit=crop",
    bmacUrl: "https://buymeacoffee.com/yourhandle/e/12346",
    dominantColor: "#ef4444",
  },
  {
    id: "art-03",
    title: "Solitude in Mist",
    collection: "Monochrome Vault",
    category: "Minimal",
    orientation: "mobile",
    aspectRatio: "9:16",
    resolution: "4K • 2160x3840",
    price: "$2",
    previewUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop",
    bmacUrl: "https://buymeacoffee.com/yourhandle/e/12347",
    dominantColor: "#a855f7",
  },
  {
    id: "art-04",
    title: "Celestial Drift",
    collection: "Sakuga Frames",
    category: "Anime",
    orientation: "desktop",
    aspectRatio: "16:9",
    resolution: "4K • 3840x2160",
    price: "$4",
    previewUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=1400&auto=format&fit=crop",
    bmacUrl: "https://buymeacoffee.com/yourhandle/e/12348",
    dominantColor: "#06b6d4",
  },
];