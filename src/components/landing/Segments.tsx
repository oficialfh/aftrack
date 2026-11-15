import { ArrowUpRight, Building2, Car, LayoutDashboard, Bike, Tractor, Truck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { CONTACT } from "@/lib/contact";
import carImg from "@/assets/hero-suv-night-clean.jpg";
import motoImg from "@/assets/segment-moto.jpg";
import truckImg from "@/assets/segment-truck.jpg";
import agroImg from "@/assets/segment-agro.jpg";
import { Reveal } from "./Reveal";

type Segment = {
  icon: LucideIcon;
  title: string;
  pain: string;
  promise: string;
  img?: string;
  className: string;
};

const SEGMENTS: Segment[] = [
  {
    icon: Car,
    title: "Carros",
    pain: "Receio de furtos, roubos e vulnerabilidade no trânsito urbano.",
    promise: "Proteção 24h na palma da mão e resposta rápida em emergências.",
    img: carImg,
    className: "lg:col-span-2 lg:row-span-2 min-h-[26rem] lg:min-h-0",
  },
  {
    icon: Bike,
    title: "Motociclistas",
    pain: "Equipamentos discretos e resistentes para quem vive sobre duas rodas.",
    promise: "Monitoramento preciso e alerta instantâneo de movimentação.",
    img: motoImg,
    className: "lg:row-span-2 min-h-[26rem] lg:min-h-0",
  },
  {
    icon: Building2,
    title: "Empresas",
    pain: "Uso indevido de veículos fora do horário e custos operacionais.",
    promise: "Controle de rotas, histórico de deslocamento e segurança patrimonial.",
    className: "min-h-[16rem]",
  },
  {
    icon: LayoutDashboard,
    title: "Frotistas",
    pain: "Gestão simultânea de múltiplos veículos e manutenção preventiva.",
    promise: "Painel centralizado, relatórios gerenciais e redução de perdas.",
    className: "min-h-[16rem]",
  },
  {
    icon: Truck,
    title: "Transportadoras",
    pain: "Risco de roubo de carga e falta de visibilidade em rodovias.",
    promise: "Rastreamento contínuo por GPS, cercas eletrônicas e apoio operacional.",
    img: truckImg,
    className: "lg:col-span-2 min-h-[24rem]",
  },
  {
    icon: Tractor,
    title: "Agronegócio",
    pain: "Áreas rurais remotas e máquinas de alto valor no campo.",
    promise: "Segurança patrimonial no campo com controle por aplicativo.",
    img: agroImg,
    className: "lg:col-span-2 min-h-[24rem]",
  },
];

function SegmentCard({ s }: { s: Segment }) {
  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-border p-7 transition-all duration-500 hover:border-electric/60 hover:shadow-glow",
        !s.img && "bg-gradient-card",
      )}
    >
      {s.img ? (
        <>
          <img
            src={s.img}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent" />
        </>
      ) : (
        <div className="absolute -right-10 -top-10 -z-10 size-48 rounded-full bg-tech/15 blur-3xl" />
      )}
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-electric/30 bg-navy-deep/60 backdrop-blur">
        <s.icon className="size-5 text-electric" />
      </div>
      <ArrowUpRight className="absolute right-7 top-7 size-6 text-ice/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-electric" />
      <div className="mt-auto pt-10">
      <h3 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">{s.title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">{s.pain}</p>
      <p className="mt-3 max-w-md font-display text-sm font-semibold text-electric">{s.promise}</p>
      </div>
    </a>
  );
}

export function Segments() {
  return (
    <section id="segmentos" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Soluções sob medida</p>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Proteção para <span className="text-gradient-electric">cada tipo</span> de patrimônio
          </h2>
        </Reveal>
        <div className="mt-16 grid auto-rows-[minmax(14rem,auto)] gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 100} className={s.className}>
              <SegmentCard s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
