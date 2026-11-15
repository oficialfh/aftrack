import { ArrowRight, Gauge, MapPin, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/contact";
import heroImg from "@/assets/hero-suv-night-clean.jpg";
import { WhatsAppIcon } from "./WhatsAppIcon";

const STATS = [
  { value: "24h", label: "Monitoramento contínuo" },
  { value: "GPS", label: "Localização em tempo real" },
  { value: "100%", label: "Controle pelo celular" },
  { value: "6", label: "Segmentos atendidos" },
];

export function Hero() {
  return (
    <section id="topo" className="relative isolate min-h-screen overflow-hidden">
      <img
        src={heroImg}
        alt="SUV escuro em rodovia à noite com rota de GPS iluminada sobre a cidade"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute inset-0 -z-10 bg-gradient-fade-bottom" />
      <div className="absolute inset-0 -z-10 bg-navy-deep/55 lg:hidden" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-40 [mask-image:linear-gradient(90deg,black,transparent_60%)]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 pb-10 pt-32 lg:pt-36">
        <div className="flex max-w-3xl flex-1 flex-col justify-center">
          <div className="animate-reveal flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inset-0 rounded-full bg-electric animate-ping-ring" />
              <span className="relative size-2.5 rounded-full bg-electric" />
            </span>
            <span className="eyebrow">Rastreamento &amp; Proteção Veicular</span>
          </div>

          <h1
            className="animate-reveal mt-8 text-5xl font-black uppercase leading-[0.92] tracking-tight sm:text-7xl lg:text-[6.5rem]"
            style={{ animationDelay: "120ms" }}
          >
            <span className="text-gradient-chrome">Sua segurança</span>
            <br />
            <span className="text-gradient-electric">em movimento.</span>
          </h1>

          <p
            className="animate-reveal mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
            style={{ animationDelay: "240ms" }}
          >
            Tecnologia que protege seu patrimônio. Rastreamento GPS 24h, alertas inteligentes e
            controle total do seu veículo na palma da mão.
          </p>

          <div
            className="animate-reveal mt-10 flex flex-col gap-4 sm:flex-row"
            style={{ animationDelay: "360ms" }}
          >
            <Button asChild variant="hero" size="xl">
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5!" /> Chame no WhatsApp
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href="#segmentos">
                Conheça as soluções <ArrowRight />
              </a>
            </Button>
          </div>
        </div>

        {/* Stats strip */}
        <div className="glass-panel mt-16 grid grid-cols-2 rounded-2xl md:grid-cols-4 md:divide-x">
          {STATS.map((s) => (
            <div key={s.label} className="px-5 py-5 sm:px-6">
              <p className="font-tech text-2xl font-extrabold text-gradient-electric sm:text-3xl">
                {s.value}
              </p>
              <p className="mt-1 text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Live tracking HUD */}
        <div
          className="animate-float glass-panel shadow-panel absolute right-6 top-36 hidden w-72 rounded-2xl p-5 xl:block 2xl:right-[calc((100vw-80rem)/2+1.5rem)]"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow text-[0.6rem]!">Ao vivo</span>
            <span className="flex items-center gap-1.5 font-tech text-[0.65rem] text-electric">
              <Wifi className="size-3" /> ONLINE
            </span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-electric">
              <MapPin className="size-5 text-navy-deep" />
            </div>
            <div>
              <p className="font-display text-sm font-bold">Veículo protegido</p>
              <p className="font-tech text-[0.65rem] tracking-wider text-muted-foreground">
                -25.4284, -49.2733
              </p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-ice/5 p-3">
              <Gauge className="size-4 text-electric" />
              <p className="mt-2 font-tech text-lg font-bold">62 km/h</p>
              <p className="text-[0.65rem] text-muted-foreground">Velocidade</p>
            </div>
            <div className="rounded-xl bg-ice/5 p-3">
              <ShieldCheck className="size-4 text-electric" />
              <p className="mt-2 font-tech text-lg font-bold">Ativo</p>
              <p className="text-[0.65rem] text-muted-foreground">Cerca eletrônica</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
