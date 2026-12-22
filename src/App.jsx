import { useState, useEffect } from "react";
import { computers as defaultComputers } from "./data/computers";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import AdminForm from "./components/AdminForm";

const API = "http://localhost:3001/api/products";

export default function App() {
  const [filtre, setFiltre] = useState("Tous");
  const [showAdmin, setShowAdmin] = useState(false);
  const [products, setProducts] = useState(defaultComputers);

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data) && data.length) setProducts(data); })
      .catch(() => {});
  }, [showAdmin]);

  const categories = ["Tous", ...new Set(products.map((c) => c.categorie))];
  const liste =
    filtre === "Tous" ? products : products.filter((c) => c.categorie === filtre);

  return (
    <>
      <Header total={products.length} onAdmin={() => setShowAdmin(true)} />
      <Filters categories={categories} actif={filtre} onChange={setFiltre} />

      <div className="section-head">
        <span className="section-title">
          {filtre === "Tous" ? "Tous les produits" : filtre}
        </span>
        <span className="section-count">{liste.length} appareil{liste.length > 1 ? "s" : ""}</span>
      </div>

      <div className="grid">
        {liste.map((pc) => (
          <ProductCard key={pc.id} pc={pc} />
        ))}
      </div>

      <footer className="footer">
        <div className="footer-brand">Flexy <span>Tech</span></div>
        <div className="footer-copy">&copy; 2026 — Tous droits réservés · Livraison partout au Bénin</div>
      </footer>

      {showAdmin && <AdminForm onClose={() => setShowAdmin(false)} />}
    </>
  );
}
