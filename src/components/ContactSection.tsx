import { Clock, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { contactConfig } from '../config/siteConfig';
import { buildWhatsappUrl, isWhatsappConfigured } from '../utils/whatsapp';

export function ContactSection() {
  const whatsappReady = isWhatsappConfigured(contactConfig.whatsappNumber);
  const directWhatsappUrl = buildWhatsappUrl(
    contactConfig.whatsappNumber,
    'Olá, Jéssica! Gostaria de obter informações sobre atendimento fisioterapêutico domiciliar.'
  );

  const hasPhone = Boolean(contactConfig.displayPhone.trim());
  const hasInstagram = Boolean(
    contactConfig.instagramHandle.trim() && contactConfig.instagramUrl.trim()
  );

  return (
    <section
      id="contato"
      className="bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0B6623]">Contato</p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
              Canais de atendimento e região atendida
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#26332A]/80">
              Os atendimentos são realizados exclusivamente em domicílio. A
              profissional não possui consultório físico aberto ao público.
            </p>

            <div className="mt-8">
              {whatsappReady && directWhatsappUrl ? (
                <a
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0B6623] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Conversar pelo WhatsApp</span>
                </a>
              ) : (
                <div className="rounded-xl border border-[#26332A]/12 bg-[#F3F5F1] p-4">
                  <div className="flex items-center gap-2.5 text-[#164D27]">
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-[#0B6623]"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-semibold">
                      Botão de WhatsApp aguardando número oficial
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#26332A]/75">
                    Configure{' '}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5">
                      contactConfig.whatsappNumber
                    </code>{' '}
                    em{' '}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5">
                      src/config/siteConfig.ts
                    </code>{' '}
                    para ativar o link direto.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-[#26332A]/12 bg-[#F3F5F1]/65 p-6">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Telefone / WhatsApp
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#26332A]/85 tabular-nums">
                {hasPhone
                  ? contactConfig.displayPhone
                  : 'Número de contato a definir pela profissional'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#26332A]/12 bg-[#F3F5F1]/65 p-6">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Instagram className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Instagram
                </h3>
              </div>
              {hasInstagram ? (
                <a
                  href={contactConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-sm font-medium text-[#0B6623] underline underline-offset-4 hover:text-[#164D27]"
                >
                  {contactConfig.instagramHandle}
                </a>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-[#26332A]/80">
                  Perfil profissional a definir
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-[#26332A]/12 bg-[#F3F5F1]/65 p-6">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Região de atendimento
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#26332A]/85">
                {contactConfig.serviceRegion}
              </p>
            </div>

            <div className="rounded-2xl border border-[#26332A]/12 bg-[#F3F5F1]/65 p-6">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Horários de atendimento
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#26332A]/85">
                {contactConfig.serviceHours}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
