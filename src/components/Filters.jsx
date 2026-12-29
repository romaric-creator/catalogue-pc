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
    <div className="rounded-xl border border-neutral-200/80 bg-white p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400" />
          <Input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Rechercher par nom, marque, référence…"
            aria-label="Rechercher dans le catalogue"
            className="h-10 rounded-lg border-neutral-200 bg-neutral-50 pr-9 pl-9 text-base placeholder:text-neutral-400 focus-visible:bg-white sm:text-sm [&::-webkit-search-cancel-button]:hidden"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearch("")}
              className="absolute top-1/2 right-2.5 flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-200 hover:text-neutral-800"
              aria-label="Effacer la recherche"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden lg:block">
            <Select value={category} onValueChange={onCategory}>
              <SelectTrigger className="h-10 w-52 rounded-lg border-neutral-200 bg-neutral-50" aria-label="Filtrer par catégorie">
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
          </div>

          <Select value={sort} onValueChange={onSort}>
            <SelectTrigger className="h-10 w-full rounded-lg border-neutral-200 bg-neutral-50 lg:w-48" aria-label="Trier les produits">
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

      <div className="mt-3.5 flex flex-col gap-3 border-t border-neutral-100 pt-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5">
          <button
            type="button"
            onClick={() => onCategory("Tous")}
            aria-pressed={category === "Tous"}
            className={`shrink-0 cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
              category === "Tous"
                ? "bg-neutral-900 text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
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
              className={`shrink-0 cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                category === name
                  ? "bg-neutral-900 text-white"
                  : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              }`}
            >
              {name}
              <span className={`ml-1.5 ${category === name ? "text-neutral-400" : "text-neutral-400"}`}>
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
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950"
            >
              <RotateCcw className="size-3.5" />
              Réinitialiser
            </button>
          )}
          <label
            htmlFor="in-stock-only"
            className="flex cursor-pointer items-center gap-2 text-xs font-medium text-neutral-700 select-none"
          >
            <Switch id="in-stock-only" checked={inStockOnly} onCheckedChange={onInStockOnly} />
            En stock uniquement
          </label>
        </div>
      </div>
    </div>
  );
}
