import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Compass,
  FileBadge2,
  MessageCircle,
  Stethoscope,
} from 'lucide-react';
import { contactConfig, professionalProfile } from '../config/siteConfig';
import { buildWhatsappUrl, isWhatsappConfigured } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const whatsappReady = isWhatsappConfigured(contactConfig.whatsappNumber);
  const whatsappUrl = buildWhatsappUrl(
    contactConfig.whatsappNumber,
    'Olá, Jéssica! Vi sua apresentação no site e gostaria de saber mais sobre o atendimento fisioterapêutico domiciliar.'
  );

  return (
    <section
      id="sobre"
      className="border-b border-[#26332A]/8 bg-[#F3F5F1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#26332A]/10 bg-[#FFFFFF]">
            <ResilientImage
              src={professionalProfile.photoSrc}
              alt={professionalProfile.photoAlt}
              fallbackTitle={professionalProfile.name}
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#26332A]/65">
            {professionalProfile.photoCaptionNote}
          </p>

          <div className="mt-6">
            {whatsappReady && whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0B6623] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Contato pelo WhatsApp</span>
              </a>
            ) : (
              <a
                href="#agendamento"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#0B6623] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                <span>Solicitar contato pelo WhatsApp</span>
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#0B6623]">
            Apresentação profissional
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
            {professionalProfile.name} · {professionalProfile.title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#26332A]/85">
            {professionalProfile.biography}
          </p>

          <div className="mt-8 grid gap-5 border-t border-[#26332A]/12 pt-8 sm:grid-cols-2">
            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Áreas de atendimento
                </h3>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.serviceAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Stethoscope className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Serviços oferecidos
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.servicesSummary}
              </p>
              <a
                href="#atendimentos"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6623] hover:text-[#164D27]"
              >
                <span>Ver modalidades sugeridas</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Formação acadêmica
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.academicFormation}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <FileBadge2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Registro no CREFITO
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.crefitoRegistration}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Experiência profissional
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.professionalExperience}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Qualificações e cursos
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.certificationsSummary}
              </p>
              <a
                href="#qualificacoes"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B6623] hover:text-[#164D27]"
              >
                <span>Ver certificados cadastrados</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#26332A]/65">
            Nota de transparência: os campos marcados como a confirmar
            permanecem editáveis em{' '}
            <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5">
              src/config/siteConfig.ts
            </code>{' '}
            até o envio dos dados oficiais pela profissional.
          </p>
        </div>
      </div>
    </section>
  );
}
