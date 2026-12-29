import { motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BADGES } from "@/data/computers";
import { getCategoryMeta } from "@/lib/categories";
import { cn, formatPrice } from "@/lib/utils";

export default function ProductCard({ pc, onView, onAdd }) {
  const meta = getCategoryMeta(pc.categorie);
  const badge = pc.badge ? BADGES[pc.badge] : null;
  const inStock = pc.stock > 0;
  const specLine = Object.entries(pc.specs || {})
    .filter(([label]) => label !== "Note" && label !== "État")
    .slice(0, 3)
    .map(([, value]) => value)
    .join(" · ");

  const stockLabel = !inStock ? "Sur commande" : pc.stock <= 2 ? `Plus que ${pc.stock}` : "En stock";
  const stockClass = !inStock
    ? "bg-white/95 text-slate-600 ring-slate-200"
    : pc.stock <= 2
      ? "bg-amber-50/95 text-amber-700 ring-amber-200"
      : "bg-emerald-50/95 text-emerald-700 ring-emerald-200";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-shadow duration-300 hover:border-primary/25 hover:shadow-xl hover:shadow-slate-900/[0.07]"
    >
      <button
        type="button"
        onClick={() => onView(pc)}
        aria-label={`Voir la fiche : ${pc.nom}`}
        className={cn(
          "relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-gradient-to-br",
          meta.bg
        )}
      >
        <ProductImage
          type={pc.imageType}
          image={pc.image}
          alt={pc.nom}
          className="p-5 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        {badge && (
          <Badge className={cn("absolute top-3 left-3 z-10", badge.className)}>{badge.label}</Badge>
        )}
        <span
          className={cn(
            "absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs ring-1 backdrop-blur",
            stockClass
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              !inStock ? "bg-slate-400" : pc.stock <= 2 ? "bg-amber-500" : "bg-emerald-500"
            )}
          />
          {stockLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[10px] font-bold tracking-[0.14em] text-primary/80 uppercase">
          {pc.categorie}
        </p>
        <button
          type="button"
          onClick={() => onView(pc)}
          className="font-display mt-1.5 line-clamp-2 cursor-pointer text-left text-[0.95rem] leading-snug font-bold text-slate-900 transition-colors group-hover:text-primary"
        >
          {pc.nom}
        </button>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {specLine || "Fiche technique disponible sur demande"}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
              {pc.prix > 0 ? "Prix" : "Tarif"}
            </p>
            <p
              className={cn(
                "font-display truncate font-extrabold tracking-tight text-slate-900",
                pc.prix > 0 ? "text-lg" : "text-[0.9rem] text-slate-700"
              )}
            >
              {formatPrice(pc.prix)}
            </p>
          </div>
          <Button
            size="sm"
            variant={inStock ? "default" : "secondary"}
            disabled={!inStock}
            onClick={() => onAdd(pc)}
            className="h-10 shrink-0 rounded-xl px-3.5"
            aria-label={inStock ? `Ajouter ${pc.nom} au panier` : `${pc.nom} est épuisé`}
          >
            {inStock ? (
              <>
                <ShoppingBag className="size-4" />
                Ajouter
              </>
            ) : (
              "Épuisé"
            )}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
