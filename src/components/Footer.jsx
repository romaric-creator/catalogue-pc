import { Check, Laptop, MapPin, MessageCircle, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactWhatsAppUrl } from "@/lib/whatsapp";

const CATEGORY_LINKS = [
  "Laptop",
  "Laptop Pro",
  "MacBook",
  "Tablette",
  "Stockage",
  "Audio",
  "Chargeur PC",
  "Accessoire",
];

const GUARANTEES = [
  "Livraison partout au Bénin",
  "Paiement à la livraison",
  "Mobile Money accepté",
  "Garantie incluse",
];

export default function Footer({ onOpenAdmin, onSelectCategory }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-grid-dark absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <div className="absolute -top-24 left-1/3 size-80 rounded-full bg-blue-600/20 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 size-72 rounded-full bg-violet-600/15 blur-[100px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr]">
          <div>
            <a href="#top" className="flex w-fit items-center gap-2.5" aria-label="FlexyStore — Accueil">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 text-white shadow-lg shadow-blue-900/40">
                <Laptop className="size-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.15rem] font-extrabold tracking-tight text-white">
                  Flexy<span className="text-gradient">Store</span>
                </span>
                <span className="mt-1 text-[9px] font-semibold tracking-[0.18em] text-slate-400 uppercase">
                  Informatique &amp; High-Tech
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Votre boutique high-tech de confiance au Bénin : laptops, accessoires, stockage et chargeurs
              sélectionnés, vérifiés et livrés rapidement.
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={contactWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2.5 text-emerald-300 transition-colors hover:text-emerald-200"
              >
                <MessageCircle className="size-4" />
                Commander ou demander conseil sur WhatsApp
              </a>
              <p className="flex items-center gap-2.5 text-slate-400">
                <MapPin className="size-4 text-sky-400" />
                Cotonou, Bénin · Livraison dans tout le pays
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Catalogue</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {CATEGORY_LINKS.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="cursor-pointer text-slate-400 transition-colors hover:text-white"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">Nos engagements</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {GUARANTEES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-slate-400">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-dark rounded-3xl p-5">
            <h3 className="font-display text-base font-extrabold text-white">Besoin d'un conseil ?</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
              Décrivez-nous votre besoin et votre budget, on vous propose la meilleure configuration.
            </p>
            <Button variant="whatsapp" size="lg" asChild className="mt-4 w-full">
              <a href={contactWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-[18px]" />
                Écrire sur WhatsApp
              </a>
            </Button>
            <p className="mt-2.5 text-center text-[11px] text-slate-400">Réponse rapide, tous les jours</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© {year} FlexyStore — Tous droits réservés.</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold text-slate-400 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Settings2 className="size-3.5" />
            Espace gestion
          </button>
        </div>
      </div>
    </footer>
  );
}
