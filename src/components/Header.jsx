import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Laptop, MessageCircle, Search, ShieldCheck, ShoppingBag, Truck, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactWhatsAppUrl } from "@/lib/whatsapp";

export default function Header({ cartCount, search, onSearch, onOpenCart }) {
  const inputRef = useRef(null);
  const mobileInputRef = useRef(null);

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (window.matchMedia("(min-width: 768px)").matches) inputRef.current?.focus();
        else mobileInputRef.current?.focus();
      }
      if (event.key === "Escape" && document.activeElement?.tagName === "INPUT") {
        document.activeElement.blur();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function scrollToCatalogue(event) {
    event.preventDefault();
    document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleChange(value) {
    onSearch(value);
    if (value.trim().length >= 2) {
      document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <>
      <div className="bg-navy text-slate-300">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between gap-4 px-4 text-[11px] font-medium sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-5">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Truck className="size-3.5 text-sky-400" />
              Livraison partout au Bénin
            </span>
            <span className="hidden items-center gap-1.5 whitespace-nowrap sm:flex">
              <ShieldCheck className="size-3.5 text-emerald-400" />
              Garantie incluse
            </span>
            <span className="hidden items-center gap-1.5 whitespace-nowrap lg:flex">
              <Wallet className="size-3.5 text-amber-300" />
              Paiement à la livraison
            </span>
          </div>
          <a
            href={contactWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-emerald-300 transition-colors hover:text-emerald-200"
          >
            <MessageCircle className="size-3.5" />
            Commander sur WhatsApp
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center gap-3 lg:gap-6">
            <a href="#top" className="group flex shrink-0 items-center gap-2.5" aria-label="FlexyStore — Accueil">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105">
                <Laptop className="size-5" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[1.15rem] font-extrabold tracking-tight text-slate-900">
                  Flexy<span className="text-gradient-dark">Store</span>
                </span>
                <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.18em] text-slate-400 uppercase sm:block">
                  Informatique &amp; High-Tech
                </span>
              </span>
            </a>

            <form role="search" onSubmit={scrollToCatalogue} className="hidden flex-1 justify-center md:flex">
              <div className="relative w-full max-w-xl">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={inputRef}
                  type="search"
                  value={search}
                  onChange={(event) => handleChange(event.target.value)}
                  placeholder="Rechercher un laptop, un accessoire, une marque…"
                  aria-label="Rechercher un produit"
                  className="h-11 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pr-16 pl-10 text-sm text-slate-900 shadow-xs transition-all outline-none placeholder:text-slate-400 focus:border-primary/40 focus:bg-white focus:ring-[3px] focus:ring-primary/15 [&::-webkit-search-cancel-button]:hidden"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => onSearch("")}
                    className="absolute top-1/2 right-3 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-200 text-slate-500 transition-colors hover:bg-slate-300 hover:text-slate-800"
                    aria-label="Effacer la recherche"
                  >
                    <X className="size-3.5" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 items-center gap-0.5 rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 lg:flex">
                    Ctrl K
                  </kbd>
                )}
              </div>
            </form>

            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="hidden text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 sm:inline-flex"
              >
                <a href={contactWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Commander sur WhatsApp">
                  <MessageCircle className="size-[18px]" />
                </a>
              </Button>
              <Button variant="dark" className="h-11 gap-2 rounded-xl px-4" onClick={onOpenCart}>
                <ShoppingBag className="size-[18px]" />
                <span className="hidden sm:inline">Panier</span>
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 500, damping: 22 }}
                  className="flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-[11px] leading-none font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              </Button>
            </div>
          </div>

          <form role="search" onSubmit={scrollToCatalogue} className="pb-3 md:hidden">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
              <input
                ref={mobileInputRef}
                type="search"
                value={search}
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Rechercher un produit…"
                aria-label="Rechercher un produit"
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-9 pl-10 text-sm outline-none placeholder:text-slate-400 focus:border-primary/40 focus:bg-white focus:ring-[3px] focus:ring-primary/15 [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearch("")}
                  className="absolute top-1/2 right-2.5 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-200 text-slate-500"
                  aria-label="Effacer la recherche"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>
      </header>
    </>
  );
}
