import { ShoppingBag } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { BADGES } from "@/data/computers";
import { cn, formatPrice } from "@/lib/utils";

export default function ProductCard({ pc, onView, onAdd }) {
  const badge = pc.badge ? BADGES[pc.badge] : null;
  const inStock = pc.stock > 0;
  const specLine = Object.entries(pc.specs || {})
    .filter(([label]) => label !== "Note" && label !== "État")
    .slice(0, 2)
    .map(([, value]) => value)
    .join(" · ");

  const stockLabel = !inStock ? "Sur cmd" : pc.stock <= 2 ? `${pc.stock} rest.` : "En stock";

  return (
    <article
      data-product-card
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-neutral-200/80 bg-white transition-colors hover:border-neutral-300"
    >
      <button
        type="button"
        onClick={() => onView(pc)}
        aria-label={`Voir la fiche : ${pc.nom}`}
        className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-neutral-100/80"
      >
        <ProductImage
          type={pc.imageType}
          image={pc.image}
          alt={pc.nom}
          className="p-3 transition-transform duration-300 ease-out group-hover:scale-[1.03] sm:p-5"
        />
        {badge && (
          <span className="absolute top-2 left-2 z-10 rounded-md bg-neutral-900 px-1.5 py-0.5 text-[9px] font-medium text-white sm:top-2.5 sm:left-2.5 sm:px-2 sm:text-[10px]">
            {badge.label}
          </span>
        )}
        <span
          className={cn(
            "absolute top-2 right-2 z-10 inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9px] font-medium sm:top-2.5 sm:right-2.5 sm:gap-1.5 sm:px-2 sm:text-[10px]",
            !inStock
              ? "border-neutral-200 bg-white/90 text-neutral-500"
              : pc.stock <= 2
                ? "border-amber-200 bg-amber-50/95 text-amber-800"
                : "border-neutral-200 bg-white/90 text-neutral-700"
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              !inStock ? "bg-neutral-400" : pc.stock <= 2 ? "bg-amber-500" : "bg-emerald-500"
            )}
          />
          {stockLabel}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-2.5 sm:p-4">
        <p className="truncate text-[10px] font-medium text-neutral-400 sm:text-[11px]">{pc.categorie}</p>
        <button
          type="button"
          onClick={() => onView(pc)}
          className="mt-0.5 line-clamp-2 cursor-pointer text-left text-[13px] leading-snug font-medium text-neutral-950 transition-colors group-hover:text-neutral-600 sm:mt-1 sm:text-sm"
        >
          {pc.nom}
        </button>
        {specLine && (
          <p className="mt-1 hidden line-clamp-1 text-xs text-neutral-500 sm:block">{specLine}</p>
        )}

        <div className="mt-auto flex flex-col gap-2 pt-3 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-4">
          <p className="truncate text-[13px] font-semibold tracking-tight text-neutral-950 sm:text-sm">
            {formatPrice(pc.prix)}
          </p>
          <Button
            size="sm"
            variant={inStock ? "default" : "secondary"}
            disabled={!inStock}
            onClick={() => onAdd(pc)}
            className="h-8 w-full shrink-0 rounded-lg px-2.5 text-xs sm:w-auto sm:px-3"
            aria-label={inStock ? `Ajouter ${pc.nom} au panier` : `${pc.nom} est épuisé`}
          >
            {inStock ? (
              <>
                <ShoppingBag className="size-3.5" />
                <span>Ajouter</span>
              </>
            ) : (
              "Épuisé"
            )}
          </Button>
        </div>
      </div>
    </article>
  );
}
