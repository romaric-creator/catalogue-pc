import productsData from "../../data/products.json";

export const WHATSAPP_NUMBER = "237600000000"; // remplace par ton numero Cameroun (237..., sans +)

export const computers = productsData;

export const SPEC_ICONS = {
  Processeur: "CPU",
  RAM: "RAM",
  Stockage: "SSD",
  Ecran: "LCD",
  Écran: "LCD",
  "Carte graphique": "GPU",
  GPU: "GPU",
  Batterie: "BAT",
  OS: "OS",
  Alimentation: "PWR",
  Tour: "BOX",
  Ports: "I/O",
  Reseau: "NET",
  Réseau: "NET",
  Consommation: "PWR",
  État: "ÉTAT",
  Info: "NFO",
  Mémoire: "MEM",
  Capacité: "CAP",
  Interface: "USB",
  Résolution: "RÉS",
  Taille: "TAIL",
  "Touch Bar": "BAR",
  "Touch ID": "ID",
  Note: "NOTE",
};

export const BADGES = {
  new: {
    label: "Nouveau",
    className: "border-transparent bg-emerald-500 text-white shadow-sm shadow-emerald-500/30",
  },
  promo: {
    label: "Promo",
    className: "border-transparent bg-rose-500 text-white shadow-sm shadow-rose-500/30",
  },
  popular: {
    label: "Populaire",
    className: "border-transparent bg-amber-400 text-amber-950 shadow-sm shadow-amber-500/30",
  },
};
