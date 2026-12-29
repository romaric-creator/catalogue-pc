import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value) {
  const n = Number(value) || 0;
  return new Intl.NumberFormat("fr-FR").format(n);
}

export function formatPrice(prix) {
  const n = Number(prix) || 0;
  return n > 0 ? `${formatNumber(n)} FCFA` : "Prix sur demande";
}

export function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
