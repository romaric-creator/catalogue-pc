import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Headset,
  Laptop,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Truck,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactWhatsAppUrl } from "@/lib/whatsapp";
import { formatNumber } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const STATS = [
  { value: "4,8/5", label: "Satisfaction client" },
  { value: "24h", label: "Réponse WhatsApp" },
  { value: "100%", label: "Produits vérifiés" },
];

function MiniLaptopCard() {
  return (
    <div className="glass-dark relative w-56 rounded-3xl p-4 shadow-2xl shadow-black/30">
      <div className="flex items-center justify-between">
        <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-sky-300">
          <Laptop className="size-[18px]" />
        </span>
        <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
          En stock
        </span>
      </div>
      <p className="mt-4 text-sm font-bold text-white">Laptop Pro</p>
      <p className="mt-0.5 text-xs text-slate-400">Core i7 · 16 Go · SSD 512 Go</p>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-[10px] tracking-wide text-slate-400 uppercase">À partir de</p>
          <p className="font-display text-lg font-extrabold text-white">185 000 FCFA</p>
        </div>
        <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/30">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </div>
  );
}

function MiniOrderCard() {
  return (
    <div className="glass-dark relative w-52 rounded-3xl p-4 shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 items-center justify-center rounded-xl bg-whatsapp/20 text-whatsapp">
          <MessageCircle className="size-[18px]" />
        </span>
        <div>
          <p className="text-xs font-bold text-white">Commande WhatsApp</p>
          <p className="text-[10px] text-emerald-300">Confirmée à l'instant</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-2 w-full rounded-full bg-white/10" />
        <div className="h-2 w-3/4 rounded-full bg-white/10" />
        <div className="h-2 w-1/2 rounded-full bg-white/10" />
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
        <Truck className="size-3.5 text-sky-300" />
        Livraison à Cotonou
      </div>
    </div>
  );
}

export default function Hero({ total, onExplore }) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-grid-dark absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_35%,transparent_100%)]" />
        <div className="absolute -top-40 -left-32 size-[34rem] rounded-full bg-blue-600/30 blur-[120px]" />
        <div className="absolute top-10 right-[-10rem] size-[30rem] rounded-full bg-violet-600/25 blur-[120px]" />
        <div className="absolute bottom-[-12rem] left-1/3 size-[26rem] rounded-full bg-sky-500/15 blur-[110px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:pt-20 lg:pb-24">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-sky-200 backdrop-blur">
              <Sparkles className="size-3.5 text-amber-300" />
              Nouvelle collection · {formatNumber(total)} produits disponibles
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display mt-5 text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          >
            L'informatique <span className="text-gradient">sans compromis</span>, livrée chez vous.
          </motion.h1>

          <motion.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Laptops, accessoires, stockage et chargeurs sélectionnés avec soin. Commandez en quelques clics
            sur WhatsApp et faites-vous livrer partout au Bénin.
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button size="lg" variant="gradient" className="h-12 px-6 text-[0.95rem]" onClick={onExplore}>
              Découvrir le catalogue
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="whatsapp"
              className="h-12 px-6"
              asChild
            >
              <a href={contactWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-[18px]" />
                Commander sur WhatsApp
              </a>
            </Button>
          </motion.div>

          <motion.dl variants={item} className="mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-xl font-extrabold text-white sm:text-2xl">{stat.value}</dt>
                <dd className="mt-1 text-[11px] leading-snug text-slate-400 sm:text-xs">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative hidden min-h-[420px] items-center justify-center lg:flex"
        >
          <div className="absolute size-[22rem] rounded-full border border-white/10" />
          <div className="absolute size-[30rem] rounded-full border border-white/5" />

          <div className="animate-float absolute top-4 left-0 z-10">
            <MiniLaptopCard />
          </div>
          <div className="animate-float-delayed absolute right-0 bottom-6 z-10">
            <MiniOrderCard />
          </div>

          <div className="relative z-0 flex size-64 items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-blue-600/80 via-indigo-600/70 to-violet-600/80 shadow-2xl shadow-blue-900/50 backdrop-blur">
            <div className="absolute inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/20 to-transparent" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <span className="flex size-16 items-center justify-center rounded-2xl bg-white/15 text-white shadow-inner ring-1 ring-white/25">
                <Laptop className="size-8" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight">
                Flexy<span className="text-sky-200">Store</span>
              </span>
              <span className="text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase">
                High-Tech Store
              </span>
            </div>
          </div>

          <div className="absolute top-1/2 right-10 z-20 -translate-y-1/2 translate-x-4 rounded-2xl border border-white/10 bg-slate-900/80 px-3.5 py-2.5 shadow-xl backdrop-blur">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
              <BadgeCheck className="size-3.5 text-emerald-400" />
              Garantie incluse
            </p>
          </div>
          <div className="absolute bottom-24 left-6 z-20 rounded-2xl border border-white/10 bg-slate-900/80 px-3.5 py-2.5 shadow-xl backdrop-blur">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white">
              <ShieldCheck className="size-3.5 text-sky-400" />
              Produits vérifiés
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid w-full max-w-7xl gap-px px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: Truck, title: "Livraison rapide", text: "Cotonou, Porto-Novo, Parakou, Calavi et partout au Bénin." },
            { icon: ShieldCheck, title: "Produits vérifiés", text: "Chaque article est contrôlé avant la mise en vente." },
            { icon: Headset, title: "Conseil expert", text: "Un doute sur une configuration ? On vous guide sur WhatsApp." },
            { icon: Wallet, title: "Paiement flexible", text: "Paiement à la livraison ou Mobile Money." },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3.5 py-5 sm:px-5 sm:first:pl-0 lg:last:pr-0">
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-sky-300 ring-1 ring-white/10">
                <Icon className="size-[18px]" />
              </span>
              <div>
                <p className="text-sm font-bold text-white">{title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
