import { WHATSAPP_NUMBER } from "@/data/computers";
import { formatPrice } from "@/lib/utils";

export function productWhatsAppUrl(pc) {
  const specs = Object.entries(pc.specs || {})
    .map(([label, value]) => `  - ${label} : ${value}`)
    .join("\n");
  const message =
    `Bonjour FlexyStore,\n\nJe suis intéressé(e) par :\n\n` +
    `*${pc.nom}* — ${formatPrice(pc.prix)}\n\n` +
    `Caractéristiques :\n${specs || "  - Voir fiche produit"}\n\n` +
    `Merci de me recontacter.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function cartWhatsAppUrl(items) {
  const lines = items
    .map((item) => `  • ${item.nom} x${item.qty} — ${formatPrice(item.prix)}`)
    .join("\n");
  const total = items.reduce((sum, item) => sum + (Number(item.prix) || 0) * item.qty, 0);
  const totalLine = total > 0 ? `\n\nTotal estimé : ${formatPrice(total)}` : "";
  const message =
    `Bonjour FlexyStore,\n\nJe souhaite commander :\n\n${lines}${totalLine}\n\n` +
    `Merci de confirmer la disponibilité et la livraison.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function contactWhatsAppUrl(
  message = "Bonjour FlexyStore, j'aimerais avoir un conseil sur un produit."
) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
