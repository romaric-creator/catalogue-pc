import {
  BatteryCharging,
  BatteryFull,
  Cable,
  Clapperboard,
  Gamepad2,
  HardDrive,
  Headphones,
  Keyboard,
  Laptop,
  LaptopMinimal,
  Monitor,
  Mouse,
  Package,
  PlugZap,
  Smartphone,
  Tablet,
} from "lucide-react";

export const CATEGORY_META = {
  Laptop: {
    icon: Laptop,
    bg: "from-blue-50 via-white to-sky-50",
    tile: "from-blue-600 to-sky-500",
  },
  "Laptop Pro": {
    icon: LaptopMinimal,
    bg: "from-indigo-50 via-white to-violet-50",
    tile: "from-indigo-600 to-violet-500",
  },
  "Laptop 2-en-1": {
    icon: Laptop,
    bg: "from-cyan-50 via-white to-blue-50",
    tile: "from-cyan-500 to-blue-600",
  },
  MacBook: {
    icon: LaptopMinimal,
    bg: "from-slate-100 via-white to-slate-50",
    tile: "from-slate-700 to-slate-500",
  },
  Tablette: {
    icon: Tablet,
    bg: "from-sky-50 via-white to-cyan-50",
    tile: "from-sky-500 to-cyan-500",
  },
  Desktop: {
    icon: Monitor,
    bg: "from-violet-50 via-white to-purple-50",
    tile: "from-violet-600 to-purple-500",
  },
  Moniteur: {
    icon: Monitor,
    bg: "from-teal-50 via-white to-emerald-50",
    tile: "from-teal-600 to-emerald-500",
  },
  Stockage: {
    icon: HardDrive,
    bg: "from-amber-50 via-white to-orange-50",
    tile: "from-amber-500 to-orange-500",
  },
  Informatique: {
    icon: Mouse,
    bg: "from-slate-50 via-white to-blue-50",
    tile: "from-slate-600 to-blue-500",
  },
  Accessoire: {
    icon: Keyboard,
    bg: "from-rose-50 via-white to-orange-50",
    tile: "from-rose-500 to-orange-400",
  },
  "Chargeur PC": {
    icon: PlugZap,
    bg: "from-orange-50 via-white to-amber-50",
    tile: "from-orange-500 to-amber-500",
  },
  "Chargeur Tel": {
    icon: BatteryCharging,
    bg: "from-lime-50 via-white to-emerald-50",
    tile: "from-lime-500 to-emerald-500",
  },
  "Câble/Vidéo": {
    icon: Cable,
    bg: "from-teal-50 via-white to-cyan-50",
    tile: "from-teal-500 to-cyan-500",
  },
  Téléphonie: {
    icon: Smartphone,
    bg: "from-emerald-50 via-white to-teal-50",
    tile: "from-emerald-500 to-teal-500",
  },
  Audio: {
    icon: Headphones,
    bg: "from-pink-50 via-white to-rose-50",
    tile: "from-pink-500 to-rose-500",
  },
  Gaming: {
    icon: Gamepad2,
    bg: "from-purple-50 via-white to-fuchsia-50",
    tile: "from-purple-600 to-fuchsia-500",
  },
  Multimédia: {
    icon: Clapperboard,
    bg: "from-sky-50 via-white to-indigo-50",
    tile: "from-sky-500 to-indigo-500",
  },
  Batterie: {
    icon: BatteryFull,
    bg: "from-yellow-50 via-white to-amber-50",
    tile: "from-yellow-500 to-amber-500",
  },
};

export const DEFAULT_CATEGORY_META = {
  icon: Package,
  bg: "from-slate-50 via-white to-slate-100",
  tile: "from-slate-600 to-slate-400",
};

export function getCategoryMeta(category) {
  return CATEGORY_META[category] || DEFAULT_CATEGORY_META;
}

export const SHOWCASE_CATEGORIES = [
  "Laptop",
  "MacBook",
  "Tablette",
  "Stockage",
  "Audio",
  "Chargeur PC",
  "Câble/Vidéo",
  "Accessoire",
];
