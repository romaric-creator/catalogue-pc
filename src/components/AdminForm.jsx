import { useEffect, useMemo, useState } from "react";
import { CircleAlert, CircleCheck, Loader2, Pencil, Plus, Save, Search, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getCategoryMeta } from "@/lib/categories";
import { cn, formatPrice, normalizeText } from "@/lib/utils";

const API = "/api/products";

const BASE_CATEGORIES = [
  "Laptop",
  "Laptop Pro",
  "Laptop 2-en-1",
  "MacBook",
  "Tablette",
  "Desktop",
  "Moniteur",
  "Stockage",
  "Informatique",
  "Accessoire",
  "Chargeur PC",
  "Chargeur Tel",
  "Câble/Vidéo",
  "Téléphonie",
  "Audio",
  "Gaming",
  "Multimédia",
  "Batterie",
];

const BADGE_OPTIONS = [
  { value: "none", label: "Aucun" },
  { value: "new", label: "Nouveau" },
  { value: "promo", label: "Promo" },
  { value: "popular", label: "Populaire" },
];

const IMAGE_TYPES = [
  "laptop",
  "mac",
  "tablet",
  "desktop",
  "gaming",
  "phone",
  "headphone",
  "charger",
  "cable",
  "storage",
  "monitor",
  "battery",
  "accessory",
  "multimedia",
];

const ETAT_OPTIONS = [
  { value: "none", label: "Non précisé" },
  { value: "Neuf", label: "Neuf" },
  { value: "Occasion", label: "Occasion" },
];

const SPEC_KEYS = ["Processeur", "RAM", "Stockage", "Ecran", "Carte graphique", "Batterie", "OS"];

const emptyProduct = (categorie = "Laptop") => ({
  id: Date.now(),
  nom: "",
  categorie,
  image: "",
  imageType: "laptop",
  prix: 0,
  badge: null,
  stock: 1,
  etat: null,
  specs: { Processeur: "", RAM: "", Stockage: "", Ecran: "", OS: "" },
});

function Field({ label, children, className }) {
  return (
    <label className={cn("flex flex-col gap-1.5", className)}>
      <span className="text-xs font-semibold text-slate-600">{label}</span>
      {children}
    </label>
  );
}

export default function AdminForm({ open, onOpenChange, onSaved }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct());
  const [newSpecKey, setNewSpecKey] = useState("");
  const [listFilter, setListFilter] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    let cancelled = false;
    setLoading(true);
    setMsg(null);
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("http");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        if (Array.isArray(data)) {
          setProducts(data);
          setEditing(null);
          setForm(emptyProduct());
          setListFilter("");
        }
      })
      .catch(() => {
        if (!cancelled) {
          setMsg({
            type: "error",
            text: "Impossible de charger les produits. Lancez le serveur avec « node server.js » puis réessayez.",
          });
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const categories = useMemo(() => {
    const set = new Set(BASE_CATEGORIES);
    products.forEach((p) => p.categorie && set.add(p.categorie));
    if (form.categorie) set.add(form.categorie);
    return [...set];
  }, [products, form.categorie]);

  const filtered = useMemo(() => {
    const q = normalizeText(listFilter);
    if (!q) return products;
    return products.filter((p) => normalizeText(p.nom).includes(q));
  }, [products, listFilter]);

  function handleField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSpec(key, value) {
    setForm((f) => ({ ...f, specs: { ...f.specs, [key]: value } }));
  }

  function addSpec() {
    const key = newSpecKey.trim();
    if (!key) return;
    if (form.specs[key] !== undefined) {
      setMsg({ type: "info", text: `La caractéristique « ${key} » existe déjà.` });
      return;
    }
    handleSpec(key, "");
    setNewSpecKey("");
  }

  function removeSpec(key) {
    setForm((f) => {
      const specs = { ...f.specs };
      delete specs[key];
      return { ...f, specs };
    });
  }

  function saveProduct() {
    if (!form.nom.trim()) {
      setMsg({ type: "error", text: "Le nom du produit est obligatoire." });
      return;
    }
    const specs = Object.fromEntries(
      Object.entries(form.specs).filter(([, value]) => String(value).trim() !== "")
    );
    const product = {
      ...form,
      nom: form.nom.trim(),
      image: form.image.trim(),
      prix: Number(form.prix) || 0,
      stock: Math.max(0, Number(form.stock) || 0),
      badge: form.badge || null,
      etat: form.etat || undefined,
      specs,
    };

    if (editing !== null) {
      setProducts((prev) => prev.map((p) => (p.id === editing ? product : p)));
      setMsg({ type: "info", text: "Produit mis à jour localement — cliquez sur « Enregistrer » pour écrire le fichier." });
    } else {
      setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
      setMsg({ type: "info", text: "Produit ajouté localement — cliquez sur « Enregistrer » pour écrire le fichier." });
    }
    setEditing(null);
    setForm(emptyProduct("Laptop"));
    setNewSpecKey("");
  }

  function editProduct(product) {
    setEditing(product.id);
    setForm({
      ...emptyProduct(),
      ...product,
      image: product.image || "",
      badge: product.badge || null,
      etat: product.etat || null,
      imageType: IMAGE_TYPES.includes(product.imageType) ? product.imageType : "accessory",
      specs: { ...(product.specs || {}) },
    });
    setMsg(null);
  }

  function deleteProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (editing === id) {
      setEditing(null);
      setForm(emptyProduct());
      setNewSpecKey("");
    }
    setMsg({ type: "info", text: "Produit supprimé localement — cliquez sur « Enregistrer » pour confirmer." });
  }

  function cancelEdit() {
    setEditing(null);
    setForm(emptyProduct());
    setNewSpecKey("");
  }

  async function saveAll() {
    setSaving(true);
    setMsg(null);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(products),
      });
      const data = await res.json();
      if (data.ok) {
        setMsg({ type: "success", text: `Catalogue enregistré : ${data.count} produits dans products.json.` });
        toast.success("Catalogue enregistré", { description: `${data.count} produits mis à jour.` });
        onSaved?.(products);
      } else {
        setMsg({ type: "error", text: `Erreur : ${data.error || "inconnue"}` });
      }
    } catch {
      setMsg({ type: "error", text: "Erreur réseau — vérifiez que le serveur tourne (node server.js)." });
    }
    setSaving(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl gap-0 overflow-hidden p-0">
        <div className="flex max-h-[92vh] flex-col">
          <DialogHeader className="shrink-0 border-b border-slate-100 px-5 py-5 pr-16 sm:px-6">
            <DialogTitle>Espace gestion</DialogTitle>
            <DialogDescription>
              Ajoutez, modifiez ou supprimez des produits, puis enregistrez pour mettre à jour products.json.
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {msg && (
              <div
                className={cn(
                  "mb-4 flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium ring-1",
                  msg.type === "error"
                    ? "bg-rose-50 text-rose-700 ring-rose-100"
                    : msg.type === "success"
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-100"
                      : "bg-blue-50 text-blue-700 ring-blue-100"
                )}
              >
                {msg.type === "error" ? (
                  <CircleAlert className="mt-px size-4 shrink-0" />
                ) : (
                  <CircleCheck className="mt-px size-4 shrink-0" />
                )}
                <span className="leading-relaxed">{msg.text}</span>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
              <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-extrabold text-slate-900">
                    {editing !== null ? "Modifier le produit" : "Ajouter un produit"}
                  </h3>
                  {editing !== null && (
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="cursor-pointer text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900"
                    >
                      Annuler
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field label="Nom *" className="sm:col-span-2">
                    <Input
                      value={form.nom}
                      onChange={(event) => handleField("nom", event.target.value)}
                      placeholder="Ex : Laptop HP EliteBook 840 G5"
                    />
                  </Field>

                  <Field label="Prix (FCFA) — 0 = sur demande">
                    <Input
                      type="number"
                      min="0"
                      value={form.prix === 0 ? "" : form.prix}
                      placeholder="0"
                      onChange={(event) =>
                        handleField("prix", event.target.value === "" ? 0 : Number(event.target.value))
                      }
                    />
                  </Field>

                  <Field label="Stock">
                    <Input
                      type="number"
                      min="0"
                      value={form.stock === 0 ? "" : form.stock}
                      placeholder="0"
                      onChange={(event) =>
                        handleField("stock", event.target.value === "" ? 0 : Number(event.target.value))
                      }
                    />
                  </Field>

                  <Field label="Catégorie">
                    <Select value={form.categorie} onValueChange={(value) => handleField("categorie", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="État">
                    <Select
                      value={form.etat || "none"}
                      onValueChange={(value) => handleField("etat", value === "none" ? null : value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="État" />
                      </SelectTrigger>
                      <SelectContent>
                        {ETAT_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="Badge">
                    <Select
                      value={form.badge || "none"}
                      onValueChange={(value) => handleField("badge", value === "none" ? null : value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Badge" />
                      </SelectTrigger>
                      <SelectContent>
                        {BADGE_OPTIONS.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="Type d'illustration">
                    <Select value={form.imageType} onValueChange={(value) => handleField("imageType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        {IMAGE_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="Image (URL ou /images/nom.jpg)" className="sm:col-span-2">
                    <Input
                      value={form.image}
                      onChange={(event) => handleField("image", event.target.value)}
                      placeholder="/images/mon-produit.jpg"
                    />
                  </Field>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-600">Caractéristiques</p>
                  <div className="space-y-2">
                    {Object.entries(form.specs).map(([key, value]) => (
                      <div key={key} className="flex items-center gap-2">
                        <span className="w-24 shrink-0 truncate text-[11px] font-semibold text-slate-500" title={key}>
                          {key}
                        </span>
                        <Input
                          value={value}
                          onChange={(event) => handleSpec(key, event.target.value)}
                          placeholder={key}
                          className="h-9 rounded-lg text-[13px]"
                        />
                        {!SPEC_KEYS.includes(key) && (
                          <button
                            type="button"
                            onClick={() => removeSpec(key)}
                            aria-label={`Supprimer la caractéristique ${key}`}
                            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                          >
                            <X className="size-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      value={newSpecKey}
                      onChange={(event) => setNewSpecKey(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          addSpec();
                        }
                      }}
                      placeholder="Nouvelle caractéristique (ex : Ports)"
                      className="h-9 flex-1 rounded-lg text-[13px]"
                    />
                    <Button type="button" variant="outline" size="sm" className="h-9 shrink-0" onClick={addSpec}>
                      <Plus className="size-3.5" />
                      Ajouter
                    </Button>
                  </div>
                </div>

                <Button variant="gradient" className="w-full" onClick={saveProduct}>
                  {editing !== null ? "Mettre à jour" : "Ajouter à la liste"}
                </Button>
              </div>

              <div className="flex min-h-0 flex-col rounded-2xl border border-slate-200/80 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4">
                  <div>
                    <h3 className="font-display flex items-center gap-2 text-sm font-extrabold text-slate-900">
                      Produits
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        {products.length}
                      </span>
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {filtered.length} affiché{filtered.length > 1 ? "s" : ""}
                    </p>
                  </div>
                  <Button variant="dark" size="sm" className="h-9" onClick={saveAll} disabled={saving || loading}>
                    {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
                    {saving ? "Enregistrement…" : "Enregistrer"}
                  </Button>
                </div>

                <div className="p-3">
                  <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
                    <Input
                      value={listFilter}
                      onChange={(event) => setListFilter(event.target.value)}
                      placeholder="Filtrer la liste…"
                      className="h-9 rounded-lg pl-9 text-[13px]"
                    />
                  </div>
                </div>

                <div className="no-scrollbar max-h-[460px] min-h-[220px] flex-1 overflow-y-auto px-3 pb-3">
                  {loading ? (
                    <div className="flex h-full min-h-[200px] flex-col items-center justify-center gap-2 text-sm text-slate-500">
                      <Loader2 className="size-5 animate-spin text-primary" />
                      Chargement des produits…
                    </div>
                  ) : filtered.length === 0 ? (
                    <p className="flex h-full min-h-[200px] items-center justify-center px-4 text-center text-sm text-slate-400">
                      Aucun produit trouvé.
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {filtered.map((product) => {
                        const meta = getCategoryMeta(product.categorie);
                        const Icon = meta.icon;
                        const active = editing === product.id;
                        return (
                          <li
                            key={product.id}
                            className={cn(
                              "flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition-colors",
                              active ? "bg-blue-50 ring-1 ring-primary/30" : "hover:bg-slate-50"
                            )}
                          >
                            <span
                              className={cn(
                                "flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                                meta.tile
                              )}
                            >
                              <Icon className="size-4" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[13px] font-semibold text-slate-800">{product.nom}</p>
                              <p className="truncate text-[11px] text-slate-400">
                                {product.categorie} · {formatPrice(product.prix)} · stock {product.stock ?? 0}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => editProduct(product)}
                              aria-label={`Modifier ${product.nom}`}
                              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white hover:text-primary"
                            >
                              <Pencil className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(product.id)}
                              aria-label={`Supprimer ${product.nom}`}
                              className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
