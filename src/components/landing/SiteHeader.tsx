import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/contact";
import { cn } from "@/lib/utils";
import markAsset from "@/assets/aftrack-mark.png.asset.json";
import { WhatsAppIcon } from "./WhatsAppIcon";

const LINKS = [
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#app", label: "Aplicativo" },
  { href: "#segmentos", label: "Soluções" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "glass-panel border-x-0 border-t-0 py-3" : "py-6",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#topo" className="flex items-center gap-3" aria-label="AF TRACK — início">
          <img src={markAsset.url} alt="" className="h-9 w-auto" width={80} height={36} />
          <span className="font-display text-lg font-extrabold tracking-wider">
            <span className="text-gradient-chrome">AF</span>{" "}
            <span className="text-gradient-electric">TRACK</span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-electric"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="hero" size="lg" className="rounded-full">
            <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> Cotação rápida
            </a>
          </Button>
        </div>

        <button
          className="text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="glass-panel mx-4 mt-3 rounded-2xl p-6 lg:hidden">
          <nav className="flex flex-col gap-4">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-sm font-semibold uppercase tracking-[0.18em]"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="hero" size="lg" className="mt-2 rounded-full">
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsAppIcon /> Cotação rápida
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
