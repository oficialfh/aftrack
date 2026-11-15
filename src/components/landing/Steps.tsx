import { MessageCircle, Smartphone, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  { icon: MessageCircle, title: "Cotação rápida", text: "Chame no WhatsApp e receba uma proposta para o seu veículo ou frota." },
  { icon: Wrench, title: "Instalação ágil", text: "Nossa equipe técnica instala o equipamento de forma limpa e segura." },
  { icon: Smartphone, title: "Controle total", text: "Acompanhe tudo pelo aplicativo, com suporte humanizado sempre que precisar." },
];

export function Steps() {
  return (
    <section id="como-funciona" className="relative overflow-hidden bg-navy py-28 lg:py-36">
      <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="eyebrow">Como funciona</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Protegido em <span className="text-gradient-electric">3 passos</span>
          </h2>
        </Reveal>

        <div className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
          <svg
            className="pointer-events-none absolute left-0 top-7 hidden h-4 w-full md:block"
            preserveAspectRatio="none"
            viewBox="0 0 100 4"
            aria-hidden="true"
          >
            <line x1="5" y1="2" x2="68" y2="2" className="stroke-electric/50 animate-route" strokeWidth="0.4" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
          </svg>
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 150} className="relative">
              <div className="relative flex size-14 items-center justify-center rounded-full bg-gradient-electric shadow-glow">
                <s.icon className="size-6 text-navy-deep" />
              </div>
              <p className="mt-8 font-tech text-sm tracking-[0.3em] text-electric">PASSO 0{i + 1}</p>
              <h3 className="mt-3 text-2xl font-black uppercase">{s.title}</h3>
              <p className="mt-3 max-w-xs text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
