import { RotateCcw, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { formatNumber } from "@/lib/utils";

export const SORT_OPTIONS = [
  { value: "pertinence", label: "Pertinence" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "nom", label: "Nom (A → Z)" },
  { value: "stock", label: "Meilleur stock" },
];

export default function Filters({
  search,
  onSearch,
  category,
  onCategory,
  categories,
  sort,
  onSort,
  inStockOnly,
  onInStockOnly,
  onReset,
}) {
  const isDirty = search !== "" || category !== "Tous" || sort !== "pertinence" || inStockOnly;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Rechercher par nom, marque, référence…"
            aria-label="Rechercher dans le catalogue"
            className="h-11 rounded-2xl bg-slate-50/80 pr-10 pl-10 placeholder:text-slate-400 focus-visible:bg-white [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearch("")}
              className="absolute top-1/2 right-3 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-slate-200 text-slate-500 transition-colors hover:bg-slate-300 hover:text-slate-800"
              aria-label="Effacer la recherche"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-center">
          <Select value={category} onValueChange={onCategory}>
            <SelectTrigger className="h-11 w-full rounded-2xl bg-slate-50/80 lg:w-56" aria-label="Filtrer par catégorie">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Tous">Toutes les catégories</SelectItem>
              {categories.map(({ name, count }) => (
                <SelectItem key={name} value={name}>
                  {name} ({formatNumber(count)})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={onSort}>
            <SelectTrigger className="h-11 w-full rounded-2xl bg-slate-50/80 lg:w-56" aria-label="Trier les produits">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => onCategory("Tous")}
            aria-pressed={category === "Tous"}
            className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
              category === "Tous"
                ? "bg-slate-900 text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Tous
          </button>
          {categories.map(({ name, count }) => (
            <button
              key={name}
              type="button"
              onClick={() => onCategory(category === name ? "Tous" : name)}
              aria-pressed={category === name}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                category === name
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {name}
              <span className={`ml-1.5 ${category === name ? "text-slate-300" : "text-slate-400"}`}>
                {formatNumber(count)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center justify-between gap-4 lg:justify-end">
          {isDirty && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
            >
              <RotateCcw className="size-3.5" />
              Réinitialiser
            </button>
          )}
          <label
            htmlFor="in-stock-only"
            className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-slate-700 select-none"
          >
            <Switch id="in-stock-only" checked={inStockOnly} onCheckedChange={onInStockOnly} />
            En stock uniquement
          </label>
        </div>
      </div>
    </div>
  );
}
