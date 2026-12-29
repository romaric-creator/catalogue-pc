import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { getCategoryMeta } from "@/lib/categories";
import { formatNumber } from "@/lib/utils";

export default function CategoryShowcase({ categories, activeCategory, onSelect }) {
  if (!categories.length) return null;

  return (
    <section id="categories" className="relative py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-xs font-bold tracking-[0.18em] text-primary uppercase">Nos rayons</p>
            <h2 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Trouvez ce qu'il vous faut, par catégorie
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Du laptop professionnel aux petits accessoires du quotidien, parcourez nos rayons et affinez en un clic.
            </p>
          </div>
          {activeCategory && (
            <button
              type="button"
              onClick={() => onSelect("Tous")}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-600 shadow-xs transition-colors hover:border-primary/30 hover:text-primary"
            >
              Voir tout le catalogue
              <ArrowRight className="size-3.5" />
            </button>
          )}
        </motion.div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map(({ name, count }, index) => {
            const meta = getCategoryMeta(name);
            const Icon = meta.icon;
            const active = activeCategory === name;
            return (
              <motion.button
                key={name}
                type="button"
                onClick={() => onSelect(active ? "Tous" : name)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.3) }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                aria-pressed={active}
                className={`group relative flex cursor-pointer flex-col items-start gap-3 rounded-2xl border p-4 text-left shadow-xs transition-colors duration-200 ${
                  active
                    ? "border-primary/50 bg-blue-50/70 ring-2 ring-primary/20"
                    : "border-slate-200/80 bg-white hover:border-primary/30 hover:shadow-md hover:shadow-slate-900/5"
                }`}
              >
                <span
                  className={`flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${meta.tile}`}
                >
                  <Icon className="size-5" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm leading-tight font-bold text-slate-900">{name}</span>
                  <span className="text-[11px] font-medium text-slate-500">
                    {formatNumber(count)} produit{count > 1 ? "s" : ""}
                  </span>
                </span>
                <span
                  className={`absolute top-4 right-4 flex size-6 items-center justify-center rounded-full text-slate-400 transition-all duration-200 ${
                    active ? "bg-primary text-white" : "bg-slate-50 opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <ArrowRight className="size-3.5" />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
