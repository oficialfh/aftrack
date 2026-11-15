import { Headset, Radar, Smartphone, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    icon: Headset,
    title: "Atendimento humanizado",
    text: "Suporte próximo, ágil e resolutivo, com especialistas de verdade — sem barreiras robotizadas.",
  },
  {
    icon: Radar,
    title: "Tecnologia de monitoramento",
    text: "Equipamentos de alta precisão com transmissão contínua via GPS, alertas inteligentes e estabilidade.",
  },
  {
    icon: Wrench,
    title: "Instalação rápida",
    text: "Processo técnico limpo, seguro e ágil, reduzindo o tempo de parada do seu veículo ou da sua frota.",
  },
  {
    icon: Smartphone,
    title: "Controle via aplicativo",
    text: "Localização em tempo real, histórico de trajetos e notificações de ignição direto no smartphone.",
  },
];

export function Pillars() {
  return (
    <section id="diferenciais" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Por que AF TRACK</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
              Precisão de satélite.
              <br />
              <span className="text-gradient-electric">Proximidade humana.</span>
            </h2>
          </div>
          <p className="max-w-lg text-lg text-muted-foreground lg:justify-self-end">
            Unimos inteligência de geolocalização em tempo real a um relacionamento próximo com
            você. Solidez, precisão tecnológica e tranquilidade imediata para quem dirige ou
            gerencia veículos.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-gradient-card p-8 transition-all duration-500 hover:-translate-y-2 hover:border-electric/50 hover:shadow-glow">
                <span className="absolute right-6 top-6 font-tech text-5xl font-extrabold text-ice/5 transition-colors group-hover:text-electric/15">
                  0{i + 1}
                </span>
                <div className="flex size-14 items-center justify-center rounded-2xl bg-tech/20 ring-1 ring-tech/40">
                  <p.icon className="size-6 text-electric" />
                </div>
                <h3 className="mt-8 text-xl font-bold leading-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
