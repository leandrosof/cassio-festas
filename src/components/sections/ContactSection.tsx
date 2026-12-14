import { contato, mensagens } from "@/data/contatos";
import { buildWhatsAppLink } from "@/utils/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PaymentMethods } from "@/components/ui/PaymentMethods";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const phones = contato.phones;
  const primary = phones[0];
  const others = phones.slice(1);

  return (
    <section id="contato" className="scroll-mt-24 bg-slate-50 py-16 sm:py-20 lg:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contato"
          title={
            <>
              Vamos montar a{" "}
              <span className="text-pink">sua próxima festa?</span>
            </>
          }
          description="Fale com a Cássio Festas pelo WhatsApp, ligue ou mande um e-mail. Quanto mais detalhes você contar, melhor fica o orçamento."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-white shadow-lift sm:col-span-2 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-48 rounded-full bg-mint/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-12 left-1/3 size-48 rounded-full bg-sky/20 blur-2xl"
              />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-mint ring-1 ring-white/10">
                    <span className="size-1.5 rounded-full bg-mint" />
                    Atendimento pelo WhatsApp
                  </span>
                  <p className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
                    {primary.display}
                  </p>
                  <p className="mt-2 text-sm text-white/60">
                    {primary.note}. Envie o nome do brinquedo ou combo e a data
                    da festa.
                  </p>
                </div>
                <ButtonLink
                  href={buildWhatsAppLink(mensagens.default)}
                  variant="whatsapp"
                  size="lg"
                  icon="whatsapp"
                  className="shrink-0"
                >
                  Chamar no WhatsApp
                </ButtonLink>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-sky-soft text-sky-dark">
                  <Icon name="phone" className="size-5" />
                </span>
                <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                  Fixo
                </span>
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-ink">
                {others[0].display}
              </p>
              <p className="mt-1 text-xs text-muted">{others[0].note}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={`tel:${others[0].tel}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-2 text-xs font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky/30"
                >
                  <Icon name="phone" className="size-3.5" />
                  Ligar
                </a>
                {others[0].whatsapp ? (
                  <a
                    href={buildWhatsAppLink(mensagens.default, others[0].whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-3 py-2 text-xs font-bold text-emerald-800 transition hover:bg-mint/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mint/30"
                  >
                    <Icon name="whatsapp" className="size-3.5" />
                    WhatsApp
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line">
              <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-yellow-soft text-amber-700">
                <Icon name="users" className="size-5" />
              </span>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">
                Outros telefones
              </p>
              <ul className="mt-2 space-y-2">
                {others.slice(1).map((phone) => (
                  <li key={phone.id}>
                    <a
                      href={`tel:${phone.tel}`}
                      className="flex items-center justify-between gap-3 rounded-xl px-1 py-1 text-sm font-semibold text-ink-soft transition hover:text-sky"
                    >
                      {phone.display}
                      <Icon name="phone" className="size-4 text-sky" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line sm:col-span-2">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-pink-soft text-pink">
                    <Icon name="mail" className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">
                      E-mail
                    </p>
                    <a
                      href={`mailto:${contato.email}`}
                      className="mt-0.5 block break-all text-sm font-semibold text-ink transition hover:text-pink"
                    >
                      {contato.email}
                    </a>
                  </div>
                </div>
                <span className="text-xs text-muted">
                  Para propostas e eventos corporativos
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-line">
              <h3 className="font-display text-xl font-semibold text-ink">
                Acompanhe a Cássio Festas
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Veja fotos de festas, bastidores e novidades nas nossas redes.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {contato.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-pink/30 hover:shadow-soft"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-ink text-white transition group-hover:bg-pink">
                      <Icon name={social.icon} className="size-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-ink">
                        {social.label}
                      </span>
                      <span className="block text-[11px] text-muted">
                        {social.handle}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-soft ring-1 ring-line">
              <h3 className="font-display text-xl font-semibold text-ink">
                Pagamento facilitado
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Aceitamos cartões de crédito e débito. Consulte as condições no
                orçamento.
              </p>
              <PaymentMethods className="mt-4" />
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-yellow-soft via-white to-pink-soft p-6 ring-1 ring-yellow/40">
              <div className="flex items-center gap-2 text-amber-700">
                <Icon name="sparkles" className="size-5" />
                <span className="text-xs font-extrabold uppercase tracking-wider">
                  Dica para o orçamento
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Tenha em mãos a data, o horário, o endereço e a quantidade de
                crianças. Assim conseguimos indicar os brinquedos ideais.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
