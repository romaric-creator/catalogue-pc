import productsData from "../../data/products.json";

export const WHATSAPP_NUMBER = "22912345678"; // remplace par ton numero (avec indicatif, sans +)

export const computers = productsData;

export const SPEC_ICONS = {
  Processeur: "CPU",
  RAM: "RAM",
  Stockage: "SSD",
  Ecran: "LCD",
  "Carte graphique": "GPU",
  Batterie: "BAT",
  OS: "OS",
  Alimentation: "PWR",
  Tour: "BOX",
  Ports: "I/O",
  Reseau: "NET",
  Consommation: "PWR",
  État: "ÉTT",
  Info: "NFO",
  Mémoire: "MEM",
  Capacité: "CAP",
  Interface: "USB",
  Résolution: "RES",
  Taille: "SZ",
};

export const BADGES = {
  new:     { label: "Nouveau",   cls: "badge-new" },
  promo:   { label: "Promo",     cls: "badge-promo" },
  popular: { label: "Populaire", cls: "badge-popular" },
};
