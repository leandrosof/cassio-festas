import { contato, mensagens } from "@/data/contatos";
import { navegacao } from "@/data/navegacao";
import { regioes } from "@/data/regioes";
import { site } from "@/data/site";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { getCurrentYear } from "@/utils/format";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { Logo } from "./Logo";

export function Footer() {
  const year = getCurrentYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-sky/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 size-80 rounded-full bg-pink/10 blur-3xl"
      />

      <div className="section-shell relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.7fr_1fr_1.2fr]">
          <div>
            <Logo dark />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              {site.description}
            </p>
            <p className="mt-4 font-display text-lg font-medium text-yellow">
              {site.tagline}
            </p>
            <div className="mt-5 flex items-center gap-2">
              {contato.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} da Cássio Festas`}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white/85 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-white/20 hover:text-white"
                >
                  <Icon name={social.icon} className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Links do rodapé">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navegacao.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-white/70 transition hover:text-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Onde atendemos
            </h2>
            <ul className="mt-4 grid gap-2 text-sm text-white/70">
              {regioes.map((regiao) => (
                <li key={regiao.slug} className="flex items-center gap-2">
                  <Icon name="map-pin" className="size-3.5 text-mint" />
                  {regiao.name} - {regiao.uf}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
              Contato
            </h2>
            <ul className="mt-4 space-y-3">
              {contato.phones.map((phone) => (
                <li key={phone.id}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="flex items-start gap-2 text-sm text-white/75 transition hover:text-white"
                  >
                    <Icon name="phone" className="mt-0.5 size-4 shrink-0 text-sky" />
                    <span>
                      <span className="block font-semibold text-white">
                        {phone.display}
                      </span>
                      <span className="text-xs text-white/60">{phone.label}</span>
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contato.email}`}
                  className="flex items-start gap-2 break-all text-sm text-white/75 transition hover:text-white"
                >
                  <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-pink" />
                  {contato.email}
                </a>
              </li>
            </ul>

            <ButtonLink
              href={buildWhatsAppLink(mensagens.default)}
              variant="whatsapp"
              size="sm"
              icon="whatsapp"
              className="mt-5 w-full sm:w-auto"
            >
              Pedir orçamento
            </ButtonLink>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <PaymentMethods tone="dark" />
          <p className="pr-16 text-xs text-white/60 sm:pr-24">
            © {year} {site.name}. Todos os direitos reservados. Planaltina-DF e
            Entorno.
          </p>
        </div>
      </div>
    </footer>
  );
}
