import { useEffect, useRef } from "react";
import { MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { contactWhatsAppUrl } from "@/lib/whatsapp";

export default function Header({ cartCount, search, onSearch, onOpenCart }) {
  const inputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const badgeRef = useRef(null);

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

  useEffect(() => {
    if (!badgeRef.current) return;
    gsap.fromTo(
      badgeRef.current,
      { scale: 0.85, opacity: 0.7 },
      { scale: 1, opacity: 1, duration: 0.25, ease: "power2.out", clearProps: "transform" }
    );
  }, [cartCount]);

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
      <div className="hidden border-b border-neutral-200/80 bg-neutral-50 text-neutral-500 sm:block">
        <div className="mx-auto flex h-8 w-full max-w-6xl items-center justify-between gap-4 px-4 text-[11px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span>Livraison partout au Cameroun</span>
            <span className="hidden text-neutral-300 sm:inline">·</span>
            <span className="hidden sm:inline">Garantie incluse</span>
            <span className="hidden text-neutral-300 md:inline">·</span>
            <span className="hidden md:inline">Paiement à la livraison</span>
          </div>
          <a
            href={contactWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 font-medium text-neutral-700 transition-colors hover:text-neutral-950"
          >
            <MessageCircle className="size-3.5 text-whatsapp" />
            WhatsApp
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center gap-4 sm:h-16">
            <a href="#top" className="flex shrink-0 items-baseline gap-2" aria-label="FlexyStore — Accueil">
              <span className="text-lg font-semibold tracking-tight text-neutral-950">FlexyStore</span>
              <span className="hidden text-[11px] text-neutral-400 sm:inline">Cameroun</span>
            </a>

            <form role="search" onSubmit={scrollToCatalogue} className="hidden flex-1 justify-center md:flex">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
                <input
                  ref={inputRef}
                  type="search"
                  value={search}
                  onChange={(event) => handleChange(event.target.value)}
                  placeholder="Rechercher un produit, une marque…"
                  aria-label="Rechercher un produit"
                  className="h-9 w-full rounded-lg border border-neutral-200 bg-neutral-50 pr-14 pl-9 text-sm text-neutral-900 transition-colors outline-none placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white [&::-webkit-search-cancel-button]:hidden"
                />
                {search ? (
                  <button
                    type="button"
                    onClick={() => onSearch("")}
                    className="absolute top-1/2 right-2.5 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-200 hover:text-neutral-800"
                    aria-label="Effacer la recherche"
                  >
                    <X className="size-3.5" />
                  </button>
                ) : (
                  <kbd className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-neutral-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-neutral-400 lg:inline-block">
                    Ctrl K
                  </kbd>
                )}
              </div>
            </form>

            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" className="h-9 gap-2 rounded-lg px-3.5" onClick={onOpenCart}>
                <ShoppingBag className="size-4 text-neutral-700" />
                <span className="hidden text-xs font-medium sm:inline">Panier</span>
                <span
                  ref={badgeRef}
                  className="inline-flex min-w-5 items-center justify-center rounded-full bg-neutral-900 px-1.5 py-0.5 text-[11px] leading-none font-medium text-white"
                >
                  {cartCount}
                </span>
              </Button>
            </div>
          </div>

          <form role="search" onSubmit={scrollToCatalogue} className="pb-2.5 md:hidden">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
              <input
                ref={mobileInputRef}
                type="search"
                value={search}
                onChange={(event) => handleChange(event.target.value)}
                placeholder="Rechercher un produit…"
                aria-label="Rechercher un produit"
                className="h-10 w-full rounded-lg border border-neutral-200 bg-neutral-50 pr-9 pl-9 text-base outline-none placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white sm:text-sm [&::-webkit-search-cancel-button]:hidden"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => onSearch("")}
                  className="absolute top-1/2 right-2.5 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-400"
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
