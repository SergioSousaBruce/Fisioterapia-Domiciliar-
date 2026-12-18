import {
  Activity,
  ArrowRight,
  Bone,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { serviceModalities, siteImages } from '../config/siteConfig';
import type { ServiceModality } from '../types/physiotherapy';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectModality: (modalityId: string) => void;
}

function renderModalityIcon(iconName: ServiceModality['iconName']) {
  const iconClass = 'h-5 w-5 text-[#0B6623]';
  switch (iconName) {
    case 'bone':
      return <Bone className={iconClass} aria-hidden="true" />;
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} aria-hidden="true" />;
    case 'activity':
      return <Activity className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'sparkles-care':
      return <Stethoscope className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectModality }: ServicesSectionProps) {
  return (
    <section
      id="atendimentos"
      className="border-b border-[#26332A]/8 bg-[#F3F5F1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0B6623]">
              Atendimentos em domicílio
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
              Serviços e modalidades sugeridas
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#26332A]/80">
              As áreas abaixo representam sugestões iniciais de atendimento
              fisioterapêutico domiciliar. A realização e a indicação de cada
              procedimento são confirmadas diretamente pela profissional após o
              contato inicial.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#26332A]/10 bg-[#FFFFFF]">
              <ResilientImage
                src={siteImages.seniorMobilityCare}
                alt="Fisioterapeuta acompanhando exercício de equilíbrio em ambiente residencial com atenção individualizada"
                fallbackTitle="Cuidado fisioterapêutico domiciliar"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {serviceModalities.map((modality, index) => (
            <article
              key={modality.id}
              className="flex flex-col justify-between rounded-2xl border border-[#26332A]/12 bg-[#FFFFFF] p-6 transition-colors duration-150 hover:border-[#0B6623]/40"
            >
              <div>
                {modality.imageSrc && (
                  <div className="mb-5 overflow-hidden rounded-xl border border-[#26332A]/10 bg-[#F3F5F1]">
                    <ResilientImage
                      src={modality.imageSrc}
                      alt={modality.imageAlt ?? modality.name}
                      fallbackTitle={modality.name}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCEBDD]/60">
                    {renderModalityIcon(modality.iconName)}
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#26332A]/55">
                    {String(index + 1).padStart(2, '0')}
                    {modality.isProvisionalSuggestion
                      ? ' · Sugestão inicial'
                      : ''}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-medium text-[#164D27]">
                  {modality.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#26332A]/80">
                  {modality.shortDescription}
                </p>

                {modality.benefits.length > 0 && (
                  <div className="mt-4 border-t border-[#26332A]/8 pt-3.5">
                    <p className="text-xs font-semibold text-[#164D27]">
                      Benefícios do formato domiciliar
                    </p>
                    <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#26332A]/75">
                      {modality.benefits.map((benefit) => (
                        <li key={benefit}>• {benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#26332A]/10 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectModality(modality.id)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-[#0B6623] transition-colors duration-150 hover:bg-[#DCEBDD]/45 hover:text-[#164D27]"
                >
                  <span>Solicitar informações</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
