import { useEffect, useRef } from "react";
import { ArrowDown, MessageCircle } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { Button } from "@/components/ui/button";
import { contactWhatsAppUrl } from "@/lib/whatsapp";
import { formatNumber } from "@/lib/utils";

const STATS = [
  { value: "4,8/5", label: "Avis clients" },
  { value: "24h", label: "Livraison Douala" },
  { value: "100%", label: "Matériel vérifié" },
];

export default function Hero({ total, onExplore }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        opacity: 0,
        y: 14,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="top" className="border-b border-neutral-200/80 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p data-hero-reveal className="text-[11px] font-medium tracking-wider text-neutral-500 uppercase sm:text-xs">
            Catalogue · {formatNumber(total)} références
          </p>

          <h1
            data-hero-reveal
            className="mt-3 text-2xl leading-[1.15] font-semibold tracking-tight text-neutral-950 sm:mt-4 sm:text-4xl lg:text-5xl"
          >
            L'informatique essentielle, sélectionnée et livrée chez vous.
          </h1>

          <p data-hero-reveal className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:mt-5 sm:text-base">
            Ordinateurs portables, MacBook, stockage et accessoires testés avant expédition. Commandez
            simplement sur WhatsApp avec paiement à la livraison partout au Cameroun.
          </p>

          <div data-hero-reveal className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Button size="lg" className="w-full sm:w-auto" onClick={onExplore}>
              Parcourir le catalogue
              <ArrowDown className="size-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <a href={contactWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4 text-whatsapp" />
                Commander sur WhatsApp
              </a>
            </Button>
          </div>

          <dl
            data-hero-reveal
            className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-neutral-200/80 pt-5 sm:mt-12 sm:gap-6 sm:pt-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="text-lg font-semibold tracking-tight text-neutral-950 sm:text-xl">
                  {stat.value}
                </dt>
                <dd className="mt-0.5 text-xs text-neutral-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
