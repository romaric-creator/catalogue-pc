import { useState, useEffect, useCallback } from "react";
import { computers as defaultComputers } from "./data/computers";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import Cart from "./components/Cart";

const API = "http://localhost:3001/api/products";

export default function App() {
  const [filtre, setFiltre] = useState("Tous");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState(defaultComputers);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data) && data.length) setProducts(data); })
      .catch(() => {});
  }, []);

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const updateQty = useCallback((id, qty) => {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  }, [removeFromCart]);

  const categories = ["Tous", ...new Set(products.map((c) => c.categorie))];

  const liste = products.filter(p => {
    const matchCat = filtre === "Tous" || p.categorie === filtre;
    if (!matchCat) return false;
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.nom.toLowerCase().includes(q) ||
      p.categorie.toLowerCase().includes(q) ||
      Object.values(p.specs || {}).some(v => String(v).toLowerCase().includes(q))
    );
  });

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <Header
        total={products.length}
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        search={search}
        onSearch={setSearch}
      />

      <Filters categories={categories} actif={filtre} onChange={setFiltre} />

      <div className="section-head">
        <span className="section-title">
          {filtre === "Tous" ? "Tous les produits" : filtre}
          {search && <span className="search-hint"> · "{search}"</span>}
        </span>
        <span className="section-count">{liste.length} article{liste.length > 1 ? "s" : ""}</span>
      </div>

      <div className="grid">
        {liste.map((pc) => (
          <ProductCard key={pc.id} pc={pc} onAddToCart={addToCart} />
        ))}
        {liste.length === 0 && (
          <div className="empty-state">
            <span>Aucun produit trouvé pour « {search} »</span>
          </div>
        )}
      </div>

      <footer className="footer">
        <div className="footer-brand">Flexy <span>Tech</span></div>
        <div className="footer-copy">&copy; 2026 — Tous droits réservés · Livraison partout au Bénin</div>
      </footer>

      {cartOpen && (
        <Cart
          items={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQty={updateQty}
        />
      )}
    </>
  );
}
