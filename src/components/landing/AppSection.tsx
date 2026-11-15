import { Bell, History, Lock, MapPinned, Route, Zap } from "lucide-react";
import { Reveal } from "./Reveal";

const FEATURES = [
  { icon: MapPinned, title: "Localização em tempo real", text: "Veja onde seu veículo está, a qualquer momento." },
  { icon: History, title: "Histórico de trajetos", text: "Consulte rotas, paradas e deslocamentos." },
  { icon: Zap, title: "Notificações de ignição", text: "Saiba na hora quando o veículo for ligado." },
  { icon: Route, title: "Cercas eletrônicas", text: "Alertas ao entrar ou sair de áreas definidas." },
  { icon: Bell, title: "Alertas de movimentação", text: "Aviso instantâneo de qualquer deslocamento." },
  { icon: Lock, title: "Resposta rápida 24h", text: "Apoio imediato em situações de emergência." },
];

function LiveMap() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-electric/25 bg-navy shadow-panel sm:aspect-square">
      <div className="absolute inset-0 bg-grid opacity-70" />
      {/* scan line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-electric/10 to-transparent" />
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {/* streets */}
        <g className="stroke-ice/10" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M-10 90 H410" />
          <path d="M-10 250 C120 230 200 290 410 260" />
          <path d="M80 -10 V410" />
          <path d="M260 -10 C250 120 300 220 290 410" />
          <path d="M-10 360 L410 330" />
        </g>
        <g className="stroke-ice/5" strokeWidth="4" fill="none">
          <path d="M-10 170 H410" />
          <path d="M170 -10 V410" />
          <path d="M340 -10 V410" />
        </g>
        {/* geofence */}
        <circle cx="290" cy="110" r="58" className="fill-electric/5 stroke-electric/40" strokeDasharray="4 6" strokeWidth="1.5" />
        {/* route */}
        <path
          d="M60 340 C80 300 80 260 120 245 S210 270 250 240 S280 150 290 110"
          fill="none"
          className="stroke-tech"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M60 340 C80 300 80 260 120 245 S210 270 250 240 S280 150 290 110"
          fill="none"
          className="stroke-electric animate-route"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="60" cy="340" r="7" className="fill-ice" />
        <circle cx="60" cy="340" r="3" className="fill-navy" />
      </svg>
      {/* vehicle pin */}
      <div className="absolute left-[72.5%] top-[27.5%] -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 m-auto size-12 rounded-full bg-electric/40 animate-ping-ring" />
        <span className="absolute inset-0 m-auto size-12 rounded-full bg-electric/30 animate-ping-ring [animation-delay:1.2s]" />
        <span className="relative flex size-12 items-center justify-center rounded-full bg-gradient-electric shadow-glow">
          <MapPinned className="size-5 text-navy-deep" />
        </span>
      </div>

      {/* overlay cards */}
      <div className="glass-panel absolute left-5 top-5 rounded-2xl px-4 py-3">
        <p className="eyebrow text-[0.55rem]!">Status</p>
        <p className="mt-1 font-display text-sm font-bold">Em movimento · 48 km/h</p>
      </div>
      <div className="glass-panel absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl px-5 py-4">
        <div>
          <p className="text-xs text-muted-foreground">Última atualização</p>
          <p className="font-tech text-sm font-bold tracking-wider">AGORA</p>
        </div>
        <div className="h-8 w-px bg-border" />
        <div>
          <p className="text-xs text-muted-foreground">Ignição</p>
          <p className="font-tech text-sm font-bold tracking-wider text-electric">LIGADA</p>
        </div>
        <div className="h-8 w-px bg-border" />
        <div>
          <p className="text-xs text-muted-foreground">Sinal GPS</p>
          <p className="font-tech text-sm font-bold tracking-wider">FORTE</p>
        </div>
      </div>
    </div>
  );
}

export function AppSection() {
  return (
    <section id="app" className="relative overflow-hidden bg-navy py-28 lg:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 size-[36rem] rounded-full bg-tech/20 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <LiveMap />
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">Controle na palma da mão</p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
              Seu veículo protegido 24h com{" "}
              <span className="text-gradient-electric">controle total no celular.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Um aplicativo intuitivo para acompanhar tudo em tempo real — do carro da família à
              frota inteira da sua empresa.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="flex gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-electric/30 bg-electric/10">
                    <f.icon className="size-5 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold">{f.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
