import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, MessageCircle, PackageSearch, RotateCcw, SearchX } from "lucide-react";
import { Toaster, toast } from "sonner";
import AdminForm from "@/components/AdminForm";
import Cart from "@/components/Cart";
import CategoryShowcase from "@/components/CategoryShowcase";
import Filters from "@/components/Filters";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import ProductDialog from "@/components/ProductDialog";
import { Button } from "@/components/ui/button";
import { computers } from "@/data/computers";
import { contactWhatsAppUrl } from "@/lib/whatsapp";
import { formatNumber, formatPrice, normalizeText } from "@/lib/utils";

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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center"
    >
      <div className="flex size-16 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-slate-200">
        <SearchX className="size-7" />
      </div>
      <h3 className="font-display mt-4 text-lg font-extrabold text-slate-900">Aucun produit trouvé</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
        Essayez un autre mot-clé ou réinitialisez les filtres pour parcourir tout le catalogue.
      </p>
      <Button variant="outline" className="mt-5" onClick={onReset}>
        <RotateCcw className="size-4" />
        Réinitialiser les filtres
      </Button>
    </motion.div>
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
    setVisibleCount(PAGE_SIZE);
  }, [search, category, sort, inStockOnly]);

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

  function selectCategory(name) {
    setCategory(name);
    setSearch("");
    scrollToCatalogue();
  }

  function handleReset() {
    setSearch("");
    setCategory("Tous");
    setSort("pertinence");
    setInStockOnly(false);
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
        onSearch={setSearch}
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
          className="scroll-mt-20 border-y border-slate-200/60 bg-white/80 py-12 sm:py-16"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Le catalogue</p>
                <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Notre sélection high-tech
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Laptops, tablettes, accessoires et bien plus : comparez, ajoutez à votre panier et
                  commandez directement sur WhatsApp.
                </p>
              </div>
              <div className="flex w-fit shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs">
                <PackageSearch className="size-4 text-primary" />
                {formatNumber(filtered.length)} produit{filtered.length > 1 ? "s" : ""}
                {filtered.length !== products.length && (
                  <span className="font-medium text-slate-400">sur {formatNumber(products.length)}</span>
                )}
              </div>
            </div>

            <div className="mt-6">
              <Filters
                search={search}
                onSearch={setSearch}
                category={category}
                onCategory={setCategory}
                categories={categories}
                sort={sort}
                onSort={setSort}
                inStockOnly={inStockOnly}
                onInStockOnly={setInStockOnly}
                onReset={handleReset}
              />
            </div>

            {filtered.length === 0 ? (
              <EmptyState onReset={handleReset} />
            ) : (
              <>
                <motion.div
                  layout
                  className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((product) => (
                      <ProductCard
                        key={product.id}
                        pc={product}
                        onView={(pc) => setSelectedId(pc.id)}
                        onAdd={addToCart}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>

                <div className="mt-10 flex flex-col items-center gap-3">
                  {remaining > 0 ? (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                      className="min-w-64 rounded-2xl border-slate-300 bg-white px-7 font-bold hover:border-primary/40"
                    >
                      Afficher plus de produits
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-primary">
                        {formatNumber(remaining)} restants
                      </span>
                      <ChevronDown className="size-4" />
                    </Button>
                  ) : (
                    <p className="text-xs font-medium text-slate-400">
                      Fin du catalogue · {formatNumber(filtered.length)} produit
                      {filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}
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

      <ProductDialog
        pc={selected}
        open={!!selected}
        onOpenChange={(open) => !open && setSelectedId(null)}
        onAdd={addToCart}
      />

      <Cart
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onUpdateQty={updateQty}
        onRemove={removeFromCart}
        onClear={clearCart}
        onBrowse={handleBrowseFromCart}
      />

      <AdminForm open={adminOpen} onOpenChange={setAdminOpen} onSaved={setProducts} />

      <a
        href={contactWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter FlexyStore sur WhatsApp"
        className="group fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-xl shadow-emerald-700/35 ring-4 ring-white/70 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp opacity-20 [animation-duration:2.5s]" />
        <MessageCircle className="size-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 sm:block">
          Besoin d'aide ? Écrivez-nous
        </span>
      </a>

      <Toaster
        position="bottom-center"
        toastOptions={{
          style: { borderRadius: "16px", fontFamily: "Inter, sans-serif" },
        }}
      />
    </div>
  );
}
