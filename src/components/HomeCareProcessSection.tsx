import { Check, MapPin, MessageCircle } from 'lucide-react';
import {
  contactConfig,
  homeCareBenefits,
  homeCareSteps,
  serviceCoverage,
  siteImages,
} from '../config/siteConfig';
import { buildWhatsappUrl, isWhatsappConfigured } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function HomeCareProcessSection() {
  const whatsappReady = isWhatsappConfigured(contactConfig.whatsappNumber);
  const whatsappUrl = buildWhatsappUrl(
    contactConfig.whatsappNumber,
    'Olá, Jéssica! Gostaria de solicitar informações e agendar uma avaliação de fisioterapia domiciliar.'
  );

  const hasCities = serviceCoverage.cities.length > 0;
  const hasNeighborhoods = serviceCoverage.neighborhoods.length > 0;

  return (
    <section
      id="como-funciona"
      className="border-b border-[#26332A]/8 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#0B6623]">
                Atendimento domiciliar
              </p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
                Como funciona o cuidado no conforto da sua casa
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#26332A]/80">
                Os atendimentos acontecem exclusivamente no domicílio do
                paciente, sem necessidade de deslocamento até consultório ou
                clínica física.
              </p>

              <ul className="mt-7 space-y-3">
                {homeCareBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#DCEBDD] text-[#0B6623]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-[#26332A]/85">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#26332A]/10 bg-[#F3F5F1]">
              <ResilientImage
                src={siteImages.homeCareSession}
                alt="Materiais leves de fisioterapia domiciliar organizados sobre mesa de madeira em sala residencial clara"
                fallbackTitle="Preparação para atendimento em domicílio"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#26332A]/10 bg-[#F3F5F1]/65 p-6 sm:p-8">
              <h3 className="text-xl font-medium text-[#164D27]">
                Etapas do agendamento e da avaliação inicial
              </h3>
              <p className="mt-2 text-sm text-[#26332A]/75">
                Para solicitar informações e agendar uma avaliação em casa,
                envie sua solicitação indicando a modalidade ou necessidade e o
                seu bairro.
              </p>

              <ol className="mt-8 divide-y divide-[#26332A]/10">
                {homeCareSteps.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="flex items-start gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCEBDD] text-sm font-semibold tabular-nums text-[#164D27]">
                      {step.stepNumber}
                    </span>
                    <div>
                      <h4 className="font-[var(--font-sans)] text-base font-semibold text-[#164D27]">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-[#26332A]/80">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-8 border-t border-[#26332A]/10 pt-5 text-xs leading-relaxed text-[#26332A]/70">
                Os atendimentos são conduzidos com ética profissional e
                avaliação individual. Cada pessoa responde de forma própria ao
                acompanhamento fisioterapêutico, sem promessas de resultados
                padronizados.
              </p>
            </div>

            <div className="rounded-2xl border border-[#26332A]/12 bg-[#FFFFFF] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6623]"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <h3 className="font-[var(--font-sans)] text-base font-semibold text-[#164D27]">
                    Cidades e bairros atendidos
                  </h3>

                  <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                    <div className="rounded-xl bg-[#F3F5F1] p-3.5">
                      <p className="text-xs font-semibold text-[#164D27]">
                        Cidades atendidas
                      </p>
                      <p className="mt-1 text-[#26332A]/80">
                        {hasCities
                          ? serviceCoverage.cities.join(', ')
                          : 'A definir pela profissional'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F3F5F1] p-3.5">
                      <p className="text-xs font-semibold text-[#164D27]">
                        Bairros atendidos
                      </p>
                      <p className="mt-1 text-[#26332A]/80">
                        {hasNeighborhoods
                          ? serviceCoverage.neighborhoods.join(', ')
                          : 'A definir conforme região'}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#26332A]/75">
                    {serviceCoverage.coverageNote}
                  </p>

                  <div className="mt-4">
                    {whatsappReady && whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B6623] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Agendar avaliação pelo WhatsApp</span>
                      </a>
                    ) : (
                      <a
                        href="#agendamento"
                        className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0B6623] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Solicitar avaliação pelo WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
