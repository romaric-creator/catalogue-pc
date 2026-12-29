import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { getCategoryMeta } from "@/lib/categories";
import { formatNumber } from "@/lib/utils";

export default function CategoryShowcase({ categories, activeCategory, onSelect }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!categories.length) return;
    const ctx = gsap.context(() => {
      gsap.from("[data-cat-item]", {
        opacity: 0,
        y: 12,
        duration: 0.4,
        stagger: 0.025,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [categories.length]);

  if (!categories.length) return null;

  return (
    <section ref={sectionRef} id="categories" className="py-8 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wider text-neutral-500 uppercase">Catégories</p>
            <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-neutral-950 sm:text-2xl">
              Parcourir par rayon
            </h2>
          </div>
          {activeCategory !== "Tous" && (
            <button
              type="button"
              onClick={() => onSelect("Tous")}
              className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-950"
            >
              Tout afficher
              <ArrowRight className="size-3.5" />
            </button>
          )}
        </div>

        <div className="no-scrollbar -mx-4 mt-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-3 sm:gap-2.5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-6">
          {categories.map(({ name, count }) => {
            const meta = getCategoryMeta(name);
            const Icon = meta.icon;
            const active = activeCategory === name;
            return (
              <button
                key={name}
                data-cat-item
                type="button"
                onClick={() => onSelect(active ? "Tous" : name)}
                aria-pressed={active}
                className={`group flex min-w-[132px] shrink-0 snap-start cursor-pointer flex-col items-start gap-2 rounded-xl border p-3 text-left transition-colors sm:min-w-0 sm:gap-2.5 sm:p-3.5 ${
                  active
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200/80 bg-white text-neutral-900 hover:border-neutral-300 hover:bg-neutral-50"
                }`}
              >
                <Icon
                  className={`size-4 transition-colors ${
                    active ? "text-neutral-200" : "text-neutral-500 group-hover:text-neutral-900"
                  }`}
                />
                <span className="flex flex-col">
                  <span className="text-sm font-medium leading-tight">{name}</span>
                  <span className={`mt-0.5 text-[11px] ${active ? "text-neutral-300" : "text-neutral-500"}`}>
                    {formatNumber(count)} produit{count > 1 ? "s" : ""}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
