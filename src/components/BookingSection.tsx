import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Shield,
} from 'lucide-react';
import { contactConfig, serviceModalities } from '../config/siteConfig';
import type {
  AppointmentPeriod,
  AppointmentRequestForm,
  FormValidationErrors,
} from '../types/physiotherapy';
import {
  buildAppointmentWhatsappMessage,
  buildWhatsappUrl,
  formatBrazilianPhone,
  getTodayIsoDate,
  isWhatsappConfigured,
  validateAppointmentForm,
} from '../utils/whatsapp';

interface BookingSectionProps {
  selectedModalityId: string;
  onOpenPrivacyPolicy: () => void;
}

const periods: AppointmentPeriod[] = [
  'Manhã',
  'Tarde',
  'Noite',
  'A combinar',
];

const initialFormState: AppointmentRequestForm = {
  fullName: '',
  phone: '',
  modalityId: serviceModalities[0]?.id ?? 'a-definir',
  careNeed: '',
  preferredDate: '',
  preferredPeriod: '',
  neighborhood: '',
  address: '',
  administrativeNotes: '',
  lgpdConsent: false,
};

export function BookingSection({
  selectedModalityId,
  onOpenPrivacyPolicy,
}: BookingSectionProps) {
  const [form, setForm] = useState<AppointmentRequestForm>(initialFormState);
  const [errors, setErrors] = useState<FormValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedModalityId) {
      setForm((prev) => ({ ...prev, modalityId: selectedModalityId }));
      setSubmittedMessage(null);
    }
  }, [selectedModalityId]);

  const handleFieldChange = <K extends keyof AppointmentRequestForm>(
    field: K,
    value: AppointmentRequestForm[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof FormValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateAppointmentForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildAppointmentWhatsappMessage(form, serviceModalities);
    setErrors({});
    setSubmittedMessage(message);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleEditRequest = () => {
    setSubmittedMessage(null);
    setCopied(false);
  };

  const handleResetAll = () => {
    setForm(initialFormState);
    setErrors({});
    setSubmittedMessage(null);
    setCopied(false);
  };

  const whatsappReady = isWhatsappConfigured(contactConfig.whatsappNumber);
  const whatsappUrl = submittedMessage
    ? buildWhatsappUrl(contactConfig.whatsappNumber, submittedMessage)
    : null;

  return (
    <section
      id="agendamento"
      className="border-b border-[#26332A]/8 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#0B6623]">
              Solicitação de agendamento
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
              Solicite um horário para atendimento em casa
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#26332A]/80">
              Preencha os dados básicos abaixo para organizar sua solicitação de
              atendimento domiciliar e encaminhá-la diretamente pelo WhatsApp.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#26332A]/10 bg-[#F3F5F1]/75 p-6">
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6623]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                    Confirmação pela profissional
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#26332A]/80">
                    O envio deste formulário representa uma solicitação de
                    agendamento. A confirmação do atendimento depende da
                    disponibilidade de agenda e região atendida.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#26332A]/10 pt-4">
                <div className="flex items-start gap-3">
                  <Shield
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6623]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                      Privacidade e coleta mínima (LGPD)
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#26332A]/80">
                      Este formulário público coleta apenas dados cadastrais e
                      de localização necessários para o contato inicial. Não
                      envie diagnósticos, laudos ou histórico clínico detalhado
                      por aqui.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#26332A]/12 bg-[#FFFFFF] p-6 sm:p-8">
              {submittedMessage ? (
                <div aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 rounded-xl bg-[#DCEBDD]/55 p-4 text-[#164D27]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0B6623]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-[var(--font-sans)] text-base font-semibold">
                        Solicitação validada e pronta para envio
                      </h3>
                      <p className="mt-1 text-sm text-[#26332A]/85">
                        Confira o resumo abaixo antes de encaminhar para
                        Jéssica. O horário só será considerado reservado após a
                        confirmação da profissional.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#26332A]/12 bg-[#F3F5F1] p-4">
                    <p className="text-xs font-semibold text-[#26332A]/70">
                      Resumo da mensagem
                    </p>
                    <pre className="mt-2 whitespace-pre-wrap font-[var(--font-sans)] text-sm leading-relaxed text-[#26332A]">
                      {submittedMessage}
                    </pre>
                  </div>

                  {!whatsappReady && (
                    <div className="rounded-xl border border-[#26332A]/15 bg-[#FFFFFF] p-4 text-sm text-[#26332A]/85">
                      <p className="font-semibold text-[#164D27]">
                        WhatsApp oficial aguardando configuração
                      </p>
                      <p className="mt-1 leading-relaxed">
                        O número de WhatsApp da profissional ainda não foi
                        cadastrado em{' '}
                        <code className="rounded bg-[#F3F5F1] px-1.5 py-0.5 text-xs">
                          src/config/siteConfig.ts
                        </code>
                        . Assim que o número oficial for inserido, o botão de
                        envio direto abrirá o WhatsApp com esta mensagem
                        preenchida. Enquanto isso, você pode copiar o texto
                        abaixo.
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0B6623] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>Enviar pelo WhatsApp</span>
                        <ExternalLink
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0B6623]/25 bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#164D27] transition-colors duration-150 hover:bg-[#DCEBDD]/45"
                    >
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleEditRequest}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#26332A]/80 transition-colors duration-150 hover:bg-[#F3F5F1]"
                    >
                      <span>Editar dados</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleResetAll}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#26332A]/75 transition-colors duration-150 hover:bg-[#F3F5F1]"
                    >
                      <RotateCcw
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Limpar formulário</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-full-name"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Nome completo *
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={(e) =>
                          handleFieldChange('fullName', e.target.value)
                        }
                        placeholder="Ex.: Maria Clara Oliveira"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'error-full-name' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Telefone / WhatsApp *
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        value={form.phone}
                        onChange={(e) =>
                          handleFieldChange(
                            'phone',
                            formatBrazilianPhone(e.target.value)
                          )
                        }
                        placeholder="(00) 00000-0000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'error-phone' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm tabular-nums text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-modality"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Modalidade desejada *
                      </label>
                      <select
                        id="booking-modality"
                        name="modalityId"
                        value={form.modalityId}
                        onChange={(e) =>
                          handleFieldChange('modalityId', e.target.value)
                        }
                        aria-invalid={Boolean(errors.modalityId)}
                        aria-describedby={
                          errors.modalityId ? 'error-modality' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] focus:border-[#0B6623]"
                      >
                        {serviceModalities.map((modality) => (
                          <option key={modality.id} value={modality.id}>
                            {modality.name}
                          </option>
                        ))}
                        <option value="a-definir">
                          A definir em conversa com a profissional
                        </option>
                      </select>
                      {errors.modalityId && (
                        <p
                          id="error-modality"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.modalityId}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-care-need"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Necessidade do atendimento *
                      </label>
                      <input
                        id="booking-care-need"
                        name="careNeed"
                        type="text"
                        maxLength={180}
                        value={form.careNeed}
                        onChange={(e) =>
                          handleFieldChange('careNeed', e.target.value)
                        }
                        placeholder="Ex.: avaliação de mobilidade, desconforto lombar ou acompanhamento pós-operatório"
                        aria-invalid={Boolean(errors.careNeed)}
                        aria-describedby={
                          errors.careNeed ? 'error-care-need' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      {errors.careNeed && (
                        <p
                          id="error-care-need"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.careNeed}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Data pretendida *
                      </label>
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        min={getTodayIsoDate()}
                        value={form.preferredDate}
                        onChange={(e) =>
                          handleFieldChange('preferredDate', e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? 'error-date' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm tabular-nums text-[#26332A] focus:border-[#0B6623]"
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-period"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Período preferido *
                      </label>
                      <select
                        id="booking-period"
                        name="preferredPeriod"
                        value={form.preferredPeriod}
                        onChange={(e) =>
                          handleFieldChange(
                            'preferredPeriod',
                            e.target.value as AppointmentPeriod | ''
                          )
                        }
                        aria-invalid={Boolean(errors.preferredPeriod)}
                        aria-describedby={
                          errors.preferredPeriod ? 'error-period' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] focus:border-[#0B6623]"
                      >
                        <option value="">Selecione um período</option>
                        {periods.map((period) => (
                          <option key={period} value={period}>
                            {period}
                          </option>
                        ))}
                      </select>
                      {errors.preferredPeriod && (
                        <p
                          id="error-period"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.preferredPeriod}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-neighborhood"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Bairro *
                      </label>
                      <input
                        id="booking-neighborhood"
                        name="neighborhood"
                        type="text"
                        value={form.neighborhood}
                        onChange={(e) =>
                          handleFieldChange('neighborhood', e.target.value)
                        }
                        placeholder="Informe o bairro"
                        aria-invalid={Boolean(errors.neighborhood)}
                        aria-describedby={
                          errors.neighborhood ? 'error-neighborhood' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      {errors.neighborhood && (
                        <p
                          id="error-neighborhood"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.neighborhood}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-address"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Endereço do atendimento *
                      </label>
                      <input
                        id="booking-address"
                        name="address"
                        type="text"
                        autoComplete="street-address"
                        value={form.address}
                        onChange={(e) =>
                          handleFieldChange('address', e.target.value)
                        }
                        placeholder="Rua, número e complemento"
                        aria-invalid={Boolean(errors.address)}
                        aria-describedby={
                          errors.address ? 'error-address' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      {errors.address && (
                        <p
                          id="error-address"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.address}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="booking-notes"
                        className="block text-sm font-medium text-[#164D27]"
                      >
                        Observações administrativas (opcional)
                      </label>
                      <textarea
                        id="booking-notes"
                        name="administrativeNotes"
                        rows={3}
                        maxLength={300}
                        value={form.administrativeNotes}
                        onChange={(e) =>
                          handleFieldChange(
                            'administrativeNotes',
                            e.target.value
                          )
                        }
                        placeholder="Ex.: ponto de referência, acesso por portaria ou melhor horário para retorno."
                        className="mt-1.5 w-full rounded-xl border border-[#26332A]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#26332A] placeholder:text-[#26332A]/45 focus:border-[#0B6623]"
                      />
                      <p className="mt-1.5 text-xs leading-relaxed text-[#26332A]/65">
                        Utilize este campo apenas para detalhes logísticos. Não
                        informe diagnósticos, exames ou histórico clínico
                        detalhado.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#26332A]/10 bg-[#F3F5F1]/75 p-4">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={form.lgpdConsent}
                        onChange={(e) =>
                          handleFieldChange('lgpdConsent', e.target.checked)
                        }
                        aria-invalid={Boolean(errors.lgpdConsent)}
                        aria-describedby={
                          errors.lgpdConsent ? 'error-lgpd' : undefined
                        }
                        className="mt-1 h-4 w-4 shrink-0 rounded border-[#26332A]/30 accent-[#0B6623]"
                      />
                      <span className="text-xs leading-relaxed text-[#26332A]/85 sm:text-sm">
                        Concordo com o tratamento dos dados informados acima
                        exclusivamente para avaliação de disponibilidade e
                        retorno desta solicitação de agendamento, conforme a{' '}
                        <button
                          type="button"
                          onClick={onOpenPrivacyPolicy}
                          className="font-semibold text-[#0B6623] underline underline-offset-2 hover:text-[#164D27]"
                        >
                          Política de Privacidade
                        </button>
                        .
                      </span>
                    </label>
                    {errors.lgpdConsent && (
                      <p
                        id="error-lgpd"
                        className="mt-2 text-xs font-medium text-red-700"
                      >
                        {errors.lgpdConsent}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#26332A]/65">
                      * Campos obrigatórios para a solicitação.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B6623] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Preparar envio pelo WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
