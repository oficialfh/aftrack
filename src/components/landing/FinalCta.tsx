import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/contact";
import logoAsset from "@/assets/aftrack-logo.png.asset.json";
import { Reveal } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FinalCta() {
  return (
    <section id="contato" className="relative overflow-hidden py-28 lg:py-40">
      <div className="pointer-events-none absolute left-1/2 top-1/2 size-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tech/20 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Reveal>
          <img
            src={logoAsset.url}
            alt="AF TRACK — Rastreamento & Proteção Veicular"
            width={1174}
            height={690}
            loading="lazy"
            className="mx-auto w-full max-w-xl"
          />
        </Reveal>
        <Reveal delay={150}>
          <h2 className="mx-auto mt-14 max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
            Tecnologia que protege <span className="text-gradient-electric">seu patrimônio.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Fale agora com um especialista e receba sua cotação rápida pelo WhatsApp.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild variant="hero" size="xl">
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon className="size-5!" /> {CONTACT.whatsappDisplay}
              </a>
            </Button>
            <Button asChild variant="glass" size="xl">
              <a href={`mailto:${CONTACT.emailSales}`}>
                <Mail /> {CONTACT.emailSales}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
