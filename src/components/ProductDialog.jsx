import { motion } from "motion/react";
import { Check, MessageCircle, ShieldCheck, ShoppingBag, Truck } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { BADGES, SPEC_ICONS } from "@/data/computers";
import { getCategoryMeta } from "@/lib/categories";
import { cn, formatPrice } from "@/lib/utils";
import { productWhatsAppUrl } from "@/lib/whatsapp";

export default function ProductDialog({ pc, open, onOpenChange, onAdd }) {
  const meta = pc ? getCategoryMeta(pc.categorie) : null;
  const badge = pc?.badge ? BADGES[pc.badge] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-0 overflow-hidden p-0">
        {pc && meta && (
          <div className="grid max-h-[90vh] overflow-y-auto md:max-h-[88vh] md:grid-cols-[0.95fr_1.05fr] md:overflow-hidden">
            <div
              className={cn(
                "relative flex min-h-[230px] items-center justify-center bg-gradient-to-br p-8 sm:min-h-[280px] md:min-h-[560px]",
                meta.bg
              )}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.7),transparent_60%)]" />
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex h-full w-full items-center justify-center"
              >
                <ProductImage
                  type={pc.imageType}
                  image={pc.image}
                  alt={pc.nom}
                  className="max-h-[220px] p-2 md:max-h-[360px]"
                />
              </motion.div>
              {badge && (
                <Badge className={cn("absolute top-4 left-4 z-10", badge.className)}>{badge.label}</Badge>
              )}
            </div>

            <div className="flex flex-col gap-4 overflow-y-auto bg-white p-5 pt-7 sm:p-6 sm:pt-8 md:max-h-[88vh]">
              <div className="pr-6">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="soft">{pc.categorie}</Badge>
                  {pc.etat && <Badge variant="outline">{pc.etat}</Badge>}
                  <Badge variant={pc.stock > 0 ? "success" : "muted"}>
                    {pc.stock > 0 ? `${pc.stock} en stock` : "Sur commande"}
                  </Badge>
                </div>
                <DialogTitle className="mt-2.5 text-xl leading-snug sm:text-2xl">{pc.nom}</DialogTitle>
                <DialogDescription className="mt-1.5">
                  {pc.refs?.length ? `Référence : ${pc.refs.join(", ")}` : "Fiche détaillée et garantie incluses"}
                </DialogDescription>
              </div>

              <div className="flex items-end justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3.5 ring-1 ring-slate-100">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                    {pc.prix > 0 ? "Prix TTC" : "Tarif"}
                  </p>
                  <p
                    className={cn(
                      "font-display leading-tight font-extrabold tracking-tight text-slate-900",
                      pc.prix > 0 ? "text-2xl" : "text-xl"
                    )}
                  >
                    {formatPrice(pc.prix)}
                  </p>
                </div>
                {pc.prix === 0 && (
                  <p className="max-w-[10rem] text-right text-[11px] leading-snug text-slate-500">
                    Contactez-nous sur WhatsApp pour un devis rapide.
                  </p>
                )}
              </div>

              {pc.specs && Object.keys(pc.specs).length > 0 && (
                <div>
                  <p className="mb-2 text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                    Caractéristiques
                  </p>
                  <dl className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white">
                    {Object.entries(pc.specs).map(([label, value]) => (
                      <div key={label} className="flex items-center gap-2.5 px-3 py-2.5 text-sm">
                        <span className="flex h-5 w-11 shrink-0 items-center justify-center rounded-md bg-slate-50 text-[9px] font-bold tracking-wide text-slate-400 ring-1 ring-slate-200">
                          {SPEC_ICONS[label] || "SPEC"}
                        </span>
                        <dt className="shrink-0 text-xs font-medium text-slate-500">{label}</dt>
                        <dd className="ml-auto text-right text-[13px] font-semibold text-slate-800">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-auto space-y-3 pt-1">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    variant="gradient"
                    size="lg"
                    disabled={pc.stock <= 0}
                    onClick={() => onAdd(pc)}
                    className="flex-1"
                  >
                    {pc.stock > 0 ? (
                      <>
                        <ShoppingBag className="size-4" />
                        Ajouter au panier
                      </>
                    ) : (
                      "Épuisé"
                    )}
                  </Button>
                  <Button variant="whatsapp" size="lg" asChild className="flex-1">
                    <a href={productWhatsAppUrl(pc)} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="size-[18px]" />
                      Demander sur WhatsApp
                    </a>
                  </Button>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-medium text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Check className="size-3.5 text-emerald-500" />
                    Produit vérifié avant livraison
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Truck className="size-3.5 text-sky-500" />
                    Livraison partout au Bénin
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-indigo-500" />
                    Garantie incluse
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
