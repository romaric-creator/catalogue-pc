import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { getCategoryMeta } from "@/lib/categories";
import { cn, formatPrice } from "@/lib/utils";
import { cartWhatsAppUrl } from "@/lib/whatsapp";

export default function Cart({ open, onOpenChange, items, onUpdateQty, onRemove, onClear, onBrowse }) {
  const total = items.reduce((sum, item) => sum + (Number(item.prix) || 0) * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const hasQuotedItems = items.some((item) => !(item.prix > 0));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="gap-0 p-0">
        <div className="shrink-0 border-b border-slate-100 px-5 pt-5 pr-16 pb-4">
          <SheetTitle className="flex items-center gap-2 text-xl">
            <ShoppingBag className="size-5 text-primary" />
            Mon panier
          </SheetTitle>
          <SheetDescription className="mt-1">
            {totalCount > 0
              ? `${totalCount} article${totalCount > 1 ? "s" : ""} sélectionné${totalCount > 1 ? "s" : ""}`
              : "Votre sélection de produits"}
          </SheetDescription>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-100 text-primary ring-1 ring-blue-100">
              <ShoppingBag className="size-9" />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold text-slate-900">Votre panier est vide</p>
              <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Parcourez le catalogue et ajoutez vos produits favoris pour nous envoyer votre commande sur WhatsApp.
              </p>
            </div>
            <Button variant="gradient" size="lg" onClick={onBrowse} className="mt-1">
              Découvrir le catalogue
            </Button>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto bg-slate-50/60 px-5 py-4">
              <AnimatePresence initial={false}>
                {items.map((item) => {
                  const meta = getCategoryMeta(item.categorie);
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs"
                    >
                      <div
                        className={cn(
                          "flex size-[4.5rem] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br p-2",
                          meta.bg
                        )}
                      >
                        <ProductImage type={item.imageType} image={item.image} alt={item.nom} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="line-clamp-2 text-[13px] leading-snug font-bold text-slate-900">
                            {item.nom}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Retirer ${item.nom} du panier`}
                            className="-mt-0.5 -mr-0.5 flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">{item.categorie}</p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-0.5 rounded-lg bg-slate-100 p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.qty - 1)}
                              aria-label={`Diminuer la quantité de ${item.nom}`}
                              className="flex size-6 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-slate-900">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, item.qty + 1)}
                              disabled={item.stock > 0 && item.qty >= item.stock}
                              aria-label={`Augmenter la quantité de ${item.nom}`}
                              className="flex size-6 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-white hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <span className="text-[13px] font-extrabold text-slate-900">
                            {item.prix > 0 ? formatPrice(item.prix * item.qty) : "Sur devis"}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              <button
                type="button"
                onClick={onClear}
                className="mx-auto flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-white hover:text-rose-600"
              >
                <Trash2 className="size-3.5" />
                Vider le panier
              </button>
            </div>

            <div className="shrink-0 space-y-3 border-t border-slate-200 bg-white px-5 pt-4 pb-5 shadow-[0_-8px_24px_-16px_rgba(15,23,42,0.18)]">
              {total > 0 && (
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wide text-slate-400 uppercase">Total estimé</p>
                    <p className="text-[11px] text-slate-400">Hors éventuels frais de livraison</p>
                  </div>
                  <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900">
                    {formatPrice(total)}
                  </p>
                </div>
              )}
              {hasQuotedItems && (
                <p className="rounded-xl bg-amber-50 px-3 py-2 text-[11px] leading-relaxed font-medium text-amber-800 ring-1 ring-amber-100">
                  Certains articles sont à prix sur demande : le tarif exact vous sera confirmé sur WhatsApp.
                </p>
              )}
              <Button variant="whatsapp" size="lg" asChild className="w-full">
                <a href={cartWhatsAppUrl(items)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-[18px]" />
                  Commander sur WhatsApp
                </a>
              </Button>
              <p className="text-center text-[11px] text-slate-400">
                Paiement à la livraison ou Mobile Money · Livraison partout au Bénin
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
