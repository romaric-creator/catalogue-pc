import { useState, useEffect } from "react";

const API = "http://localhost:3001/api/products";

const CATEGORIES = [
  "Laptop",
  "Laptop Pro",
  "Laptop 2-en-1",
  "MacBook",
  "Tablette",
  "Desktop",
  "Gaming",
];

const BADGES = [
  { value: "", label: "Aucun" },
  { value: "new", label: "Nouveau" },
  { value: "promo", label: "Promo" },
  { value: "popular", label: "Populaire" },
];

const IMAGE_TYPES = ["laptop", "mac", "tablet", "desktop", "gaming"];

const SPEC_KEYS = [
  "Processeur",
  "RAM",
  "Stockage",
  "Ecran",
  "Carte graphique",
  "Batterie",
  "OS",
];

const emptyProduct = () => ({
  id: Date.now(),
  nom: "",
  categorie: "Laptop",
  image: "",
  imageType: "laptop",
  prix: 0,
  badge: null,
  specs: { Processeur: "", RAM: "", Stockage: "", Ecran: "", OS: "" },
});

export default function AdminForm({ onClose }) {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct());
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch(API)
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setMsg("Erreur: lance le serveur avec  node server.js"));
  }, []);

  function handleField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSpec(key, value) {
    setForm((f) => ({ ...f, specs: { ...f.specs, [key]: value } }));
  }

  function addSpec() {
    const key = prompt("Nom de la spec (ex: Ports, Réseau):");
    if (key && !form.specs[key]) {
      handleSpec(key, "");
    }
  }

  function removeSpec(key) {
    setForm((f) => {
      const specs = { ...f.specs };
      delete specs[key];
      return { ...f, specs };
    });
  }

  function saveProduct() {
    if (!form.nom || !form.prix) {
      setMsg("Nom et prix sont obligatoires");
      return;
    }
    let updated;
    if (editing !== null) {
      updated = products.map((p) => (p.id === editing ? { ...form } : p));
    } else {
      updated = [...products, { ...form, id: Math.max(0, ...products.map((p) => p.id)) + 1 }];
    }
    setProducts(updated);
    setEditing(null);
    setForm(emptyProduct());
    setMsg("Produit ajouté localement — clique Sauvegarder pour écrire le fichier JSON");
  }

  function editProduct(p) {
    setEditing(p.id);
    setForm({ ...p, specs: { ...p.specs } });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editing === id) {
      setEditing(null);
      setForm(emptyProduct());
    }
    setMsg("Produit supprimé localement — clique Sauvegarder pour confirmer");
  }

  function cancelEdit() {
    setEditing(null);
    setForm(emptyProduct());
  }

  async function saveAll() {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(products),
      });
      const data = await res.json();
      if (data.ok) {
        setMsg(`Sauvegardé ! ${data.count} produits dans products.json`);
      } else {
        setMsg("Erreur: " + (data.error || "inconnue"));
      }
    } catch {
      setMsg("Erreur réseau — vérifie que le serveur tourne (node server.js)");
    }
    setSaving(false);
  }

  return (
    <div className="admin-overlay">
      <div className="admin-panel">
        <div className="admin-header">
          <h2>Administration des produits</h2>
          <button className="admin-close" onClick={onClose}>✕</button>
        </div>

        {msg && <div className="admin-msg">{msg}</div>}

        <div className="admin-form">
          <h3>{editing !== null ? "Modifier le produit" : "Ajouter un produit"}</h3>

          <div className="admin-grid">
            <label>
              Nom
              <input value={form.nom} onChange={(e) => handleField("nom", e.target.value)} />
            </label>

            <label>
              Prix (FCFA)
              <input
                type="number"
                value={form.prix}
                onChange={(e) => handleField("prix", Number(e.target.value))}
              />
            </label>

            <label>
              Catégorie
              <select value={form.categorie} onChange={(e) => handleField("categorie", e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>

            <label>
              Badge
              <select
                value={form.badge || ""}
                onChange={(e) => handleField("badge", e.target.value || null)}
              >
                {BADGES.map((b) => (
                  <option key={b.value} value={b.value}>{b.label}</option>
                ))}
              </select>
            </label>

            <label>
              Image (URL ou /images/nom.jpg)
              <input value={form.image} onChange={(e) => handleField("image", e.target.value)} />
            </label>

            <label>
              Type d'illustration
              <select value={form.imageType} onChange={(e) => handleField("imageType", e.target.value)}>
                {IMAGE_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="admin-specs">
            <div className="admin-specs-head">
              <h4>Caractéristiques</h4>
              <button type="button" className="admin-btn-sm" onClick={addSpec}>+ Ajouter</button>
            </div>
            {Object.entries(form.specs).map(([key, val]) => (
              <div key={key} className="admin-spec-row">
                <span className="admin-spec-key">{key}</span>
                <input
                  value={val}
                  onChange={(e) => handleSpec(key, e.target.value)}
                  placeholder={key}
                />
                {!SPEC_KEYS.includes(key) && (
                  <button type="button" className="admin-btn-del" onClick={() => removeSpec(key)}>✕</button>
                )}
              </div>
            ))}
          </div>

          <div className="admin-actions">
            <button className="admin-btn primary" onClick={saveProduct}>
              {editing !== null ? "Mettre à jour" : "Ajouter"}
            </button>
            {editing !== null && (
              <button className="admin-btn" onClick={cancelEdit}>Annuler</button>
            )}
          </div>
        </div>

        <div className="admin-list">
          <div className="admin-list-head">
            <h3>Produits ({products.length})</h3>
            <button className="admin-btn save" onClick={saveAll} disabled={saving}>
              {saving ? "Sauvegarde..." : "Sauvegarder dans JSON"}
            </button>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Prix</th>
                <th>Badge</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className={editing === p.id ? "row-active" : ""}>
                  <td>{p.id}</td>
                  <td>{p.nom}</td>
                  <td>{p.categorie}</td>
                  <td className="price-col">{p.prix.toLocaleString("fr-FR")} F</td>
                  <td>{p.badge || "—"}</td>
                  <td>
                    <button className="admin-btn-sm" onClick={() => editProduct(p)}>Modifier</button>
                    <button className="admin-btn-sm del" onClick={() => deleteProduct(p.id)}>Suppr</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
