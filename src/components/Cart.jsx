import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import ProductImage from "@/components/ProductImage";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { formatPrice } from "@/lib/utils";
import { cartWhatsAppUrl } from "@/lib/whatsapp";

export default function Cart({ open, onOpenChange, items, onUpdateQty, onRemove, onClear, onBrowse }) {
  const total = items.reduce((sum, item) => sum + (Number(item.prix) || 0) * item.qty, 0);
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const hasQuotedItems = items.some((item) => !(item.prix > 0));

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
        <div className="shrink-0 border-b border-neutral-200/80 px-4 pt-5 pr-14 pb-4 sm:px-5">
          <SheetTitle className="flex items-center gap-2 text-lg font-semibold text-neutral-950">
            <ShoppingBag className="size-4 text-neutral-700" />
            Panier
          </SheetTitle>
          <SheetDescription className="mt-0.5 text-xs">
            {totalCount > 0
              ? `${totalCount} article${totalCount > 1 ? "s" : ""} sélectionné${totalCount > 1 ? "s" : ""}`
              : "Votre sélection de produits"}
          </SheetDescription>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="flex size-14 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-400">
              <ShoppingBag className="size-6" />
            </div>
            <div>
              <p className="text-base font-semibold text-neutral-950">Votre panier est vide</p>
              <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-neutral-500">
                Ajoutez vos produits pour envoyer votre commande directement sur WhatsApp.
              </p>
            </div>
            <Button size="lg" onClick={onBrowse} className="mt-1">
              Parcourir le catalogue
            </Button>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 space-y-2.5 overflow-y-auto bg-neutral-50/70 px-4 py-4 sm:px-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-xl border border-neutral-200/80 bg-white p-3"
                >
                  <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-neutral-100/80 p-1.5">
                    <ProductImage type={item.imageType} image={item.image} alt={item.nom} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="line-clamp-2 text-[13px] leading-snug font-medium text-neutral-950">
                        {item.nom}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Retirer ${item.nom} du panier`}
                        className="-mt-1 -mr-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <p className="mt-0.5 text-[11px] text-neutral-500">{item.categorie}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 rounded-lg border border-neutral-200 bg-neutral-50 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty - 1)}
                          aria-label={`Diminuer la quantité de ${item.nom}`}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-white hover:text-neutral-950"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-semibold text-neutral-950">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, item.qty + 1)}
                          disabled={item.stock > 0 && item.qty >= item.stock}
                          aria-label={`Augmenter la quantité de ${item.nom}`}
                          className="flex size-8 cursor-pointer items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-white hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-[13px] font-semibold text-neutral-950">
                        {item.prix > 0 ? formatPrice(item.prix * item.qty) : "Sur devis"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={onClear}
                className="mx-auto flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-neutral-500 transition-colors hover:bg-white hover:text-neutral-950"
              >
                <Trash2 className="size-3.5" />
                Vider le panier
              </button>
            </div>

            <div className="shrink-0 space-y-3 border-t border-neutral-200/80 bg-white px-4 pt-4 pb-5 sm:px-5">
              {total > 0 && (
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-neutral-400 uppercase">
                      Total estimé
                    </p>
                    <p className="text-[11px] text-neutral-400">Hors frais de livraison</p>
                  </div>
                  <p className="text-xl font-semibold tracking-tight text-neutral-950">
                    {formatPrice(total)}
                  </p>
                </div>
              )}
              {hasQuotedItems && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-800">
                  Certains articles sont sur devis : le tarif exact sera confirmé sur WhatsApp.
                </p>
              )}
              <Button variant="whatsapp" size="lg" asChild className="h-11 w-full">
                <a href={cartWhatsAppUrl(items)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" />
                  Commander sur WhatsApp
                </a>
              </Button>
              <p className="text-center text-[11px] text-neutral-400">
                Paiement à la livraison ou Mobile Money · Livraison partout au Cameroun
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
