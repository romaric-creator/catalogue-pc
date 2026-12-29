import { Check, MessageCircle, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { BADGES, SPEC_ICONS } from "@/data/computers";
import { cn, formatPrice } from "@/lib/utils";
import { productWhatsAppUrl } from "@/lib/whatsapp";

export default function ProductDialog({ pc, open, onOpenChange, onAdd }) {
  const badge = pc?.badge ? BADGES[pc.badge] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0">
        {pc && (
          <div className="flex max-h-[90dvh] flex-col md:grid md:max-h-[88vh] md:grid-cols-[0.95fr_1.05fr]">
            <div className="relative flex min-h-[200px] shrink-0 items-center justify-center bg-neutral-100/80 p-6 sm:min-h-[260px] md:min-h-[520px] md:p-8">
              <ProductImage
                type={pc.imageType}
                image={pc.image}
                alt={pc.nom}
                className="max-h-[170px] p-1 sm:max-h-[220px] md:max-h-[340px]"
              />
              {badge && (
                <span className="absolute top-3 left-3 z-10 rounded-md bg-neutral-900 px-2 py-0.5 text-[10px] font-medium text-white">
                  {badge.label}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto bg-white">
              <div className="flex-1 space-y-4 p-4 sm:p-6">
                <div className="pr-6">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[11px] font-medium text-neutral-700">
                      {pc.categorie}
                    </span>
                    {pc.etat && (
                      <span className="rounded-md border border-neutral-200 px-2 py-0.5 text-[11px] font-medium text-neutral-600">
                        {pc.etat}
                      </span>
                    )}
                    <span
                      className={cn(
                        "rounded-md px-2 py-0.5 text-[11px] font-medium",
                        pc.stock > 0
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-neutral-100 text-neutral-500"
                      )}
                    >
                      {pc.stock > 0 ? `${pc.stock} en stock` : "Sur commande"}
                    </span>
                  </div>
                  <DialogTitle className="mt-2.5 text-lg leading-snug font-semibold text-neutral-950 sm:text-xl">
                    {pc.nom}
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-xs">
                    {pc.refs?.length ? `Référence : ${pc.refs.join(", ")}` : "Fiche détaillée et garantie incluses"}
                  </DialogDescription>
                </div>

                <div className="flex items-end justify-between gap-3 rounded-xl border border-neutral-200/80 bg-neutral-50 px-4 py-3">
                  <div>
                    <p className="text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                      {pc.prix > 0 ? "Prix" : "Tarif"}
                    </p>
                    <p className="text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                      {formatPrice(pc.prix)}
                    </p>
                  </div>
                  {pc.prix === 0 && (
                    <p className="max-w-[10rem] text-right text-[11px] leading-snug text-neutral-500">
                      Devis rapide sur WhatsApp.
                    </p>
                  )}
                </div>

                {pc.specs && Object.keys(pc.specs).length > 0 && (
                  <div>
                    <p className="mb-2 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
                      Caractéristiques
                    </p>
                    <dl className="divide-y divide-neutral-100 overflow-hidden rounded-xl border border-neutral-200/80 bg-white">
                      {Object.entries(pc.specs).map(([label, value]) => (
                        <div key={label} className="flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm">
                          <span className="flex h-5 w-10 shrink-0 items-center justify-center rounded bg-neutral-100 text-[9px] font-semibold tracking-wide text-neutral-500">
                            {SPEC_ICONS[label] || "SPEC"}
                          </span>
                          <dt className="shrink-0 text-xs text-neutral-500">{label}</dt>
                          <dd className="ml-auto text-right text-xs font-medium text-neutral-900 sm:text-[13px]">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <Check className="size-3.5 text-neutral-400" />
                    Vérifié avant livraison
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Truck className="size-3.5 text-neutral-400" />
                    Livraison partout au Cameroun
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-neutral-400" />
                    Garantie incluse
                  </span>
                </div>
              </div>

              <div className="sticky bottom-0 shrink-0 border-t border-neutral-200/80 bg-white p-3.5 sm:p-5">
                <div className="flex gap-2">
                  <Button
                    size="lg"
                    disabled={pc.stock <= 0}
                    onClick={() => onAdd(pc)}
                    className="h-11 flex-1"
                  >
                    {pc.stock > 0 ? (
                      <>
                        <ShoppingBag className="size-4" />
                        Ajouter
                      </>
                    ) : (
                      "Épuisé"
                    )}
                  </Button>
                  <Button variant="whatsapp" size="lg" asChild className="h-11 flex-1">
                    <a href={productWhatsAppUrl(pc)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
