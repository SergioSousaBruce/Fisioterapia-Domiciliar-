import { useEffect } from 'react';
import { AlertCircle, FileCheck2, X } from 'lucide-react';
import type { CourseCertificate } from '../types/physiotherapy';
import { ResilientImage } from './ResilientImage';

interface CertificateModalProps {
  certificate: CourseCertificate | null;
  onClose: () => void;
}

export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  useEffect(() => {
    if (!certificate) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26332A]/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#26332A]/15 bg-[#FFFFFF] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#26332A]/10 pb-4">
          <div>
            <p className="text-xs font-medium text-[#0B6623]">
              Formação Complementar e Qualificações
            </p>
            <h2
              id="certificate-modal-title"
              className="mt-1 text-2xl font-medium text-[#164D27]"
            >
              {certificate.courseName}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização do certificado"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#26332A]/15 text-[#26332A] transition-colors duration-150 hover:bg-[#F3F5F1]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          {certificate.originalImageSrc ? (
            <div className="overflow-hidden rounded-xl border border-[#26332A]/12 bg-[#F3F5F1] p-2">
              <ResilientImage
                src={certificate.originalImageSrc}
                alt={certificate.originalImageAlt}
                fallbackTitle={certificate.courseName}
                className="mx-auto max-h-[62vh] w-full rounded-lg object-contain"
              />
            </div>
          ) : (
            <div className="rounded-xl border border-[#26332A]/12 bg-[#F3F5F1] p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DCEBDD] text-[#0B6623]">
                  <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-[var(--font-sans)] text-base font-semibold text-[#164D27]">
                    Arquivo original do certificado aguardando anexo
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#26332A]/80">
                    Para preservar integralmente o conteúdo original sem
                    edições, a imagem digitalizada do certificado deve ser
                    inserida diretamente em{' '}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs">
                      originalImageSrc
                    </code>{' '}
                    no arquivo{' '}
                    <code className="rounded bg-[#FFFFFF] px-1.5 py-0.5 text-xs">
                      src/config/siteConfig.ts
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <dl className="mt-6 grid gap-4 rounded-xl border border-[#26332A]/10 bg-[#F3F5F1]/65 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-[#26332A]/65">Curso</dt>
            <dd className="mt-1 font-medium text-[#164D27]">
              {certificate.courseName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#26332A]/65">
              Carga horária
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#26332A]">
              {certificate.workloadLabel}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#26332A]/65">Professor</dt>
            <dd className="mt-1 text-[#26332A]">{certificate.instructor}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#26332A]/65">
              Data informada de realização
            </dt>
            <dd className="mt-1 tabular-nums text-[#26332A]">
              {certificate.informedDateLabel}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium text-[#26332A]/65">Evento</dt>
            <dd className="mt-1 text-[#26332A]">{certificate.eventName}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium text-[#26332A]/65">
              Instituição emissora indicada no certificado
            </dt>
            <dd className="mt-1 text-[#26332A]">
              {certificate.issuingInstitution}
            </dd>
          </div>
        </dl>

        {(certificate.nameSpellingPendingConfirmation ||
          certificate.emissionDatePendingVerification) && (
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#26332A]/12 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#26332A]/80">
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0B6623]"
              aria-hidden="true"
            />
            <div className="space-y-1">
              {certificate.nameSpellingPendingConfirmation && (
                <p>
                  <strong className="font-semibold text-[#164D27]">
                    Grafia do nome:
                  </strong>{' '}
                  pendente de confirmação pela profissional antes da exibição
                  pública definitiva.
                </p>
              )}
              {certificate.emissionDatePendingVerification && (
                <p>
                  <strong className="font-semibold text-[#164D27]">
                    Data de emissão:
                  </strong>{' '}
                  pendente de conferência devido à divergência identificada com a
                  data informada de realização.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="mt-6 flex justify-end border-t border-[#26332A]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B6623] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
