import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, ChevronDown, MessageCircle, RotateCcw, SearchX, X } from "lucide-react";
import { Toaster, toast } from "sonner";
import { gsap } from "@/lib/gsap";
import CategoryShowcase from "@/components/CategoryShowcase";
import Filters from "@/components/Filters";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { computers } from "@/data/computers";
import { contactWhatsAppUrl } from "@/lib/whatsapp";
import { formatNumber, formatPrice, normalizeText } from "@/lib/utils";

const AdminForm = lazy(() => import("@/components/AdminForm"));
const Cart = lazy(() => import("@/components/Cart"));
const ProductDialog = lazy(() => import("@/components/ProductDialog"));

const PAGE_SIZE = 24;
const CART_KEY = "flexystore-cart-v1";

const CATEGORY_ORDER = [
  "Laptop",
  "Laptop Pro",
  "Laptop 2-en-1",
  "MacBook",
  "Tablette",
  "Desktop",
  "Moniteur",
  "Stockage",
  "Audio",
  "Chargeur PC",
  "Chargeur Tel",
  "Câble/Vidéo",
  "Accessoire",
  "Informatique",
  "Téléphonie",
  "Gaming",
  "Multimédia",
  "Batterie",
];

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((item) => item && typeof item.id === "number" && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.floor(Number(item.qty)) }));
  } catch {
    return [];
  }
}

function scrollToCatalogue() {
  document.getElementById("catalogue")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function EmptyState({ onReset }) {
  return (
    <div className="mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 bg-neutral-50/70 px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-400">
        <SearchX className="size-5" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-neutral-950">Aucun produit trouvé</h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-neutral-500">
        Essayez un autre mot-clé ou réinitialisez les filtres pour parcourir tout le catalogue.
      </p>
      <Button variant="outline" size="sm" className="mt-5" onClick={onReset}>
        <RotateCcw className="size-3.5" />
        Réinitialiser les filtres
      </Button>
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState(computers);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [sort, setSort] = useState("pertinence");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [cart, setCart] = useState(loadCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const gridRef = useRef(null);
  const prevAnimStateRef = useRef({ filterKey: "", count: 0 });

  useEffect(() => {
    let cancelled = false;
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("http");
        return res.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {
        /* le catalogue statique reste affiché si l'API n'est pas lancée */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* stockage local indisponible */
    }
  }, [cart]);

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const productMap = useMemo(() => new Map(products.map((product) => [product.id, product])), [products]);

  const searchIndex = useMemo(
    () =>
      new Map(
        products.map((product) => [
          product.id,
          normalizeText(
            [
              product.nom,
              product.categorie,
              ...(product.refs || []),
              ...Object.values(product.specs || {}),
            ].join(" ")
          ),
        ])
      ),
    [products]
  );

  const categories = useMemo(() => {
    const counts = new Map();
    products.forEach((product) => {
      counts.set(product.categorie, (counts.get(product.categorie) || 0) + 1);
    });
    return [...counts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        const ia = CATEGORY_ORDER.indexOf(a.name);
        const ib = CATEGORY_ORDER.indexOf(b.name);
        if (ia === -1 && ib === -1) return a.name.localeCompare(b.name, "fr");
        if (ia === -1) return 1;
        if (ib === -1) return -1;
        return ia - ib;
      });
  }, [products]);

  const filtered = useMemo(() => {
    const query = normalizeText(search);
    const list = products.filter((product) => {
      if (category !== "Tous" && product.categorie !== category) return false;
      if (inStockOnly && !(product.stock > 0)) return false;
      if (query && !(searchIndex.get(product.id) || "").includes(query)) return false;
      return true;
    });

    switch (sort) {
      case "prix-asc":
        list.sort((a, b) => (a.prix > 0 ? a.prix : Infinity) - (b.prix > 0 ? b.prix : Infinity));
        break;
      case "prix-desc":
        list.sort((a, b) => (b.prix > 0 ? b.prix : -1) - (a.prix > 0 ? a.prix : -1));
        break;
      case "nom":
        list.sort((a, b) => a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" }));
        break;
      case "stock":
        list.sort((a, b) => (b.stock || 0) - (a.stock || 0));
        break;
      default:
        list.sort((a, b) => {
          const sa = a.stock > 0 ? 0 : 1;
          const sb = b.stock > 0 ? 0 : 1;
          if (sa !== sb) return sa - sb;
          return (a.id || 0) - (b.id || 0);
        });
    }
    return list;
  }, [products, category, inStockOnly, search, searchIndex, sort]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;
  const filterKey = `${category}|${sort}|${inStockOnly}|${search}`;

  useEffect(() => {
    if (!gridRef.current || visible.length === 0) {
      prevAnimStateRef.current = { filterKey, count: 0 };
      return;
    }

    const prev = prevAnimStateRef.current;
    const isSameFilter = prev.filterKey === filterKey;
    const startIdx = isSameFilter && visible.length > prev.count ? prev.count : 0;
    prevAnimStateRef.current = { filterKey, count: visible.length };

    const cards = Array.from(gridRef.current.querySelectorAll("[data-product-card]"));
    const targets = cards.slice(startIdx);
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y: 10,
        duration: 0.32,
        stagger: { each: 0.02, from: "start" },
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, gridRef);
    return () => ctx.revert();
  }, [filterKey, visible.length]);

  const cartItems = useMemo(
    () =>
      cart
        .map((entry) => {
          const product = productMap.get(entry.id);
          return product ? { ...product, qty: entry.qty } : null;
        })
        .filter(Boolean),
    [cart, productMap]
  );
  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const selected = selectedId != null ? productMap.get(selectedId) || null : null;

  function addToCart(product) {
    if (!(product.stock > 0)) return;
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === product.id);
      if (existing) {
        const max = product.stock > 0 ? product.stock : Infinity;
        return prev.map((entry) =>
          entry.id === product.id ? { ...entry, qty: Math.min(entry.qty + 1, max) } : entry
        );
      }
      return [...prev, { id: product.id, qty: 1 }];
    });
    toast.success("Ajouté au panier", {
      id: `cart-${product.id}`,
      description: `${product.nom} — ${formatPrice(product.prix)}`,
      action: {
        label: "Voir le panier",
        onClick: () => setCartOpen(true),
      },
    });
  }

  function updateQty(id, qty) {
    const product = productMap.get(id);
    if (qty <= 0) {
      setCart((prev) => prev.filter((entry) => entry.id !== id));
      return;
    }
    const max = product && product.stock > 0 ? product.stock : Infinity;
    setCart((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, qty: Math.min(qty, max) } : entry))
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  }

  function clearCart() {
    setCart([]);
    toast("Panier vidé");
  }

  function handleSearch(value) {
    setSearch(value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleCategory(value) {
    setCategory(value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleSort(value) {
    setSort(value);
    setVisibleCount(PAGE_SIZE);
  }

  function handleInStockOnly(value) {
    setInStockOnly(value);
    setVisibleCount(PAGE_SIZE);
  }

  function selectCategory(name) {
    setCategory(name);
    setSearch("");
    setVisibleCount(PAGE_SIZE);
    scrollToCatalogue();
  }

  function handleReset() {
    setSearch("");
    setCategory("Tous");
    setSort("pertinence");
    setInStockOnly(false);
    setVisibleCount(PAGE_SIZE);
  }

  function handleBrowseFromCart() {
    setCartOpen(false);
    setTimeout(scrollToCatalogue, 120);
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header
        cartCount={cartCount}
        search={search}
        onSearch={handleSearch}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        <Hero total={products.length} onExplore={scrollToCatalogue} />

        <CategoryShowcase
          categories={categories}
          activeCategory={category}
          onSelect={selectCategory}
        />

        <section
          id="catalogue"
          className="scroll-mt-20 border-t border-neutral-200/80 bg-neutral-50/50 py-12 sm:py-16"
        >
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase">Catalogue</p>
                <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
                  Tous les produits
                </h2>
              </div>
              <p className="text-xs font-medium text-neutral-500">
                {formatNumber(filtered.length)} produit{filtered.length > 1 ? "s" : ""}
                {filtered.length !== products.length && ` sur ${formatNumber(products.length)}`}
              </p>
            </div>

            <div className="mt-6">
              <Filters
                search={search}
                onSearch={handleSearch}
                category={category}
                onCategory={handleCategory}
                categories={categories}
                sort={sort}
                onSort={handleSort}
                inStockOnly={inStockOnly}
                onInStockOnly={handleInStockOnly}
                onReset={handleReset}
              />
            </div>

            {(search || category !== "Tous" || inStockOnly) && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                {category !== "Tous" && (
                  <button
                    type="button"
                    onClick={() => handleCategory("Tous")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-medium text-neutral-700 hover:border-neutral-300"
                  >
                    Catégorie : {category}
                    <X className="size-3 text-neutral-400" />
                  </button>
                )}
                {search && (
                  <button
                    type="button"
                    onClick={() => handleSearch("")}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-medium text-neutral-700 hover:border-neutral-300"
                  >
                    « {search} »
                    <X className="size-3 text-neutral-400" />
                  </button>
                )}
                {inStockOnly && (
                  <button
                    type="button"
                    onClick={() => handleInStockOnly(false)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-medium text-neutral-700 hover:border-neutral-300"
                  >
                    En stock uniquement
                    <X className="size-3 text-neutral-400" />
                  </button>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <EmptyState onReset={handleReset} />
            ) : (
              <>
                <div
                  ref={gridRef}
                  className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4"
                >
                  {visible.map((product) => (
                    <ProductCard
                      key={product.id}
                      pc={product}
                      onView={(pc) => setSelectedId(pc.id)}
                      onAdd={addToCart}
                    />
                  ))}
                </div>

                <div className="mt-10 flex flex-col items-center gap-3">
                  {remaining > 0 ? (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className="min-w-56 bg-white"
                    >
                      Afficher plus ({formatNumber(remaining)} restants)
                      <ChevronDown className="size-4" />
                    </Button>
                  ) : (
                    <p className="text-xs text-neutral-400">
                      {formatNumber(filtered.length)} produit{filtered.length > 1 ? "s" : ""} affiché
                      {filtered.length > 1 ? "s" : ""}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer
        onOpenAdmin={() => setAdminOpen(true)}
        onSelectCategory={selectCategory}
      />

      <Suspense fallback={null}>
        {selected && (
          <ProductDialog
            pc={selected}
            open={!!selected}
            onOpenChange={(open) => !open && setSelectedId(null)}
            onAdd={addToCart}
          />
        )}

        {cartOpen && (
          <Cart
            open={cartOpen}
            onOpenChange={setCartOpen}
            items={cartItems}
            onUpdateQty={updateQty}
            onRemove={removeFromCart}
            onClear={clearCart}
            onBrowse={handleBrowseFromCart}
          />
        )}

        {adminOpen && (
          <AdminForm open={adminOpen} onOpenChange={setAdminOpen} onSaved={setProducts} />
        )}
      </Suspense>

      <div className="fixed right-4 bottom-4 z-30 flex items-center gap-2 sm:right-5 sm:bottom-5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Remonter en haut de la page"
            className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-md transition-colors hover:border-neutral-300 hover:bg-neutral-50"
          >
            <ArrowUp className="size-4" />
          </button>
        )}
        <a
          href={contactWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contacter FlexyStore sur WhatsApp"
          className="flex size-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-whatsapp shadow-md transition-colors hover:border-neutral-300 hover:bg-neutral-50"
        >
          <MessageCircle className="size-5" />
        </a>
      </div>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: { borderRadius: "16px", fontFamily: "Inter, sans-serif" },
        }}
      />
    </div>
  );
}
