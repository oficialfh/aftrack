import { MapPin } from "lucide-react";

const ITEMS = [
  "Veículo rastreado 24h",
  "Carros",
  "Motos",
  "Empresas",
  "Transportadoras",
  "Frotas",
  "Agronegócio",
  "Sua segurança em movimento",
];

export function Ticker() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-electric/20 bg-navy py-5">
      <div className="animate-marquee flex w-max items-center gap-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.3em] text-ice/80">
              {t}
            </span>
            <MapPin className="size-4 text-electric" />
          </span>
        ))}
      </div>
    </div>
  );
}
