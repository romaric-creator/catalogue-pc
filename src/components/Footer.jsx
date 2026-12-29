import { Check, MapPin, MessageCircle, Settings2 } from "lucide-react";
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
  "Livraison partout au Cameroun",
  "Paiement à la livraison",
  "Mobile Money accepté",
  "Garantie incluse",
];

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenAdmin, onSelectCategory }) {

  return (
    <footer className="border-t border-neutral-200/80 bg-white text-neutral-600">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          <div>
            <a href="#top" className="text-base font-semibold tracking-tight text-neutral-950">
              FlexyStore
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-500">
              Matériel informatique et accessoires sélectionnés, vérifiés et livrés partout au Cameroun.
            </p>
            <div className="mt-4 space-y-2 text-xs text-neutral-500">
              <a
                href={contactWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-fit items-center gap-2 font-medium text-neutral-800 transition-colors hover:text-neutral-950"
              >
                <MessageCircle className="size-3.5 text-whatsapp" />
                Discuter sur WhatsApp
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="size-3.5 text-neutral-400" />
                Douala, Cameroun
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider text-neutral-950 uppercase">Catalogue</h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-1">
              {CATEGORY_LINKS.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(category)}
                    className="cursor-pointer text-neutral-500 transition-colors hover:text-neutral-950"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium tracking-wider text-neutral-950 uppercase">Engagements</h3>
            <ul className="mt-3 space-y-2 text-xs">
              {GUARANTEES.map((item) => (
                <li key={item} className="flex items-center gap-2 text-neutral-500">
                  <Check className="size-3.5 shrink-0 text-neutral-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-neutral-200/80 bg-neutral-50 p-5">
            <h3 className="text-sm font-semibold text-neutral-950">Besoin d'un conseil ?</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">
              Indiquez-nous votre besoin et votre budget pour recevoir une recommandation adaptée.
            </p>
            <Button variant="outline" size="sm" asChild className="mt-4 w-full bg-white">
              <a href={contactWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-3.5 text-whatsapp" />
                Écrire sur WhatsApp
              </a>
            </Button>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse items-center justify-between gap-3 border-t border-neutral-200/80 pt-6 text-xs text-neutral-400 sm:flex-row">
          <p>© {CURRENT_YEAR} FlexyStore</p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex cursor-pointer items-center gap-1.5 text-neutral-500 transition-colors hover:text-neutral-950"
          >
            <Settings2 className="size-3.5" />
            Gestion
          </button>
        </div>
      </div>
    </footer>
  );
}
