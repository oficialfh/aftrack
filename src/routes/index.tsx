import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { Hero } from "@/components/landing/Hero";
import { Ticker } from "@/components/landing/Ticker";
import { Pillars } from "@/components/landing/Pillars";
import { AppSection } from "@/components/landing/AppSection";
import { Segments } from "@/components/landing/Segments";
import { Steps } from "@/components/landing/Steps";
import { FinalCta } from "@/components/landing/FinalCta";
import { SiteFooter } from "@/components/landing/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AF TRACK — Rastreamento Veicular 24h | Sua segurança em movimento" },
      {
        name: "description",
        content:
          "Rastreamento e proteção veicular para carros, motos, frotas, transportadoras e agronegócio. GPS em tempo real e controle pelo app.",
      },
      { property: "og:title", content: "AF TRACK — Rastreamento Veicular 24h" },
      {
        property: "og:description",
        content: "Tecnologia que protege seu patrimônio. GPS em tempo real, alertas e controle total no celular.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Ticker />
        <Pillars />
        <AppSection />
        <Segments />
        <Steps />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
