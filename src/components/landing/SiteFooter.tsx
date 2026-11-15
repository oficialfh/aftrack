import { Globe, Instagram, Mail, Wrench } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import markAsset from "@/assets/aftrack-mark.png.asset.json";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function SiteFooter() {
  const items = [
    { icon: WhatsAppIcon, label: "WhatsApp comercial", value: CONTACT.whatsappDisplay, href: CONTACT.whatsappUrl },
    { icon: Mail, label: "E-mail comercial", value: CONTACT.emailSales, href: `mailto:${CONTACT.emailSales}` },
    { icon: Wrench, label: "Suporte técnico", value: CONTACT.emailSupport, href: `mailto:${CONTACT.emailSupport}` },
    { icon: Instagram, label: "Redes sociais", value: CONTACT.instagram, href: CONTACT.instagramUrl },
    { icon: Globe, label: "Site", value: CONTACT.site, href: `https://${CONTACT.site}` },
  ];
  return (
    <footer className="border-t border-border bg-navy">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={markAsset.url} alt="" className="h-10 w-auto" width={89} height={40} />
              <span className="font-display text-xl font-extrabold tracking-wider">
                <span className="text-gradient-chrome">AF</span>{" "}
                <span className="text-gradient-electric">TRACK</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm text-muted-foreground">
              Tecnologia, rastreamento e proteção veicular. Sua segurança em movimento.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it) => (
              <a key={it.label} href={it.href} target="_blank" rel="noreferrer" className="group flex gap-3">
                <it.icon className="mt-0.5 size-5 shrink-0 text-electric" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">{it.label}</p>
                  <p className="mt-1 font-display text-sm font-semibold transition-colors group-hover:text-electric">
                    {it.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} AF TRACK. Todos os direitos reservados.</p>
          <p className="font-tech tracking-[0.25em]">VEÍCULO RASTREADO 24H</p>
        </div>
      </div>
    </footer>
  );
}
