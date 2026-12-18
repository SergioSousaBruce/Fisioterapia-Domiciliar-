import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Award,
  Calendar,
  Clock,
  Eye,
  GraduationCap,
} from 'lucide-react';
import { courseCertifications } from '../config/siteConfig';
import type { CourseCertificate } from '../types/physiotherapy';
import { CertificateModal } from './CertificateModal';
import { ResilientImage } from './ResilientImage';

export function CertificationsSection() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CourseCertificate | null>(null);

  const orderedCertificates = useMemo(() => {
    return [...courseCertifications].sort((a, b) =>
      a.chronologicalDate.localeCompare(b.chronologicalDate)
    );
  }, []);

  return (
    <section
      id="qualificacoes"
      className="border-b border-[#26332A]/8 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#0B6623]">
            Cursos e Certificados
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
            Formação Complementar e Qualificações
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#26332A]/80">
            Registro cronológico dos cursos e capacitações complementares
            realizados pela fisioterapeuta, com espaço preparado para consulta
            dos certificados originais.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {orderedCertificates.map((certificate) => (
            <article
              key={certificate.id}
              className="flex flex-col justify-between rounded-2xl border border-[#26332A]/12 bg-[#FFFFFF] p-6 transition-colors duration-150 hover:border-[#0B6623]/40 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DCEBDD]/65 text-[#0B6623]">
                    <Award className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#26332A]/70">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {certificate.informedDateLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {certificate.workloadLabel}
                    </span>
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-medium text-[#164D27]">
                  {certificate.courseName}
                </h3>

                {certificate.originalImageSrc && (
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    aria-label={`Ampliar imagem original do certificado: ${certificate.courseName}`}
                    className="mt-5 block w-full overflow-hidden rounded-xl border border-[#26332A]/12 bg-[#F3F5F1] text-left transition-opacity duration-150 hover:opacity-95"
                  >
                    <ResilientImage
                      src={certificate.originalImageSrc}
                      alt={certificate.originalImageAlt}
                      fallbackTitle={certificate.courseName}
                      className="aspect-[4/3] w-full object-contain p-2"
                    />
                  </button>
                )}

                <dl className="mt-5 space-y-2.5 border-t border-[#26332A]/10 pt-5 text-sm">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#26332A]/65">Professor</dt>
                    <dd className="font-medium text-[#26332A] sm:text-right">
                      {certificate.instructor}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#26332A]/65">Evento</dt>
                    <dd className="font-medium text-[#26332A] sm:text-right">
                      {certificate.eventName}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#26332A]/65">Carga horária</dt>
                    <dd className="font-medium tabular-nums text-[#26332A] sm:text-right">
                      {certificate.workloadLabel}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#26332A]/65">Data informada</dt>
                    <dd className="font-medium tabular-nums text-[#26332A] sm:text-right">
                      {certificate.informedDateLabel}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#26332A]/65">Instituição emissora</dt>
                    <dd className="font-medium text-[#26332A] sm:text-right">
                      {certificate.issuingInstitution}
                    </dd>
                  </div>
                </dl>

                {(certificate.nameSpellingPendingConfirmation ||
                  certificate.emissionDatePendingVerification) && (
                  <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#F3F5F1] p-3.5 text-xs leading-relaxed text-[#26332A]/75">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6623]"
                      aria-hidden="true"
                    />
                    <p>{certificate.verificationNotes}</p>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#26332A]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCertificate(certificate)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#0B6623]/25 bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#164D27] transition-colors duration-150 hover:bg-[#DCEBDD]/45"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {certificate.originalImageSrc
                      ? 'Ampliar certificado original'
                      : 'Visualizar detalhes do certificado'}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[#26332A]/10 bg-[#F3F5F1]/75 p-5 text-xs leading-relaxed text-[#26332A]/75 sm:text-sm">
          <GraduationCap
            className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6623]"
            aria-hidden="true"
          />
          <p>
            Esta seção é atualizada de forma modular por meio de{' '}
            <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs">
              courseCertifications
            </code>{' '}
            em{' '}
            <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs">
              src/config/siteConfig.ts
            </code>
            , permitindo cadastrar novos cursos e anexar as imagens originais dos
            certificados sem alterar o restante do site.
          </p>
        </div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
}
