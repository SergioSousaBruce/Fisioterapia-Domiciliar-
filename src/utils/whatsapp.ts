import type {
  AppointmentRequestForm,
  FormValidationErrors,
  ServiceModality,
} from '../types/physiotherapy';

/**
 * Remove todos os caracteres não numéricos de um telefone.
 */
export function sanitizePhoneDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Verifica se o número de WhatsApp configurado é válido (DDI + DDD + número >= 10 dígitos).
 */
export function isWhatsappConfigured(whatsappNumber: string): boolean {
  const digits = sanitizePhoneDigits(whatsappNumber);
  return digits.length >= 10 && digits.length <= 15;
}

/**
 * Aplica máscara brasileira dinâmica para telefone/WhatsApp: (00) 00000-0000 ou (00) 0000-0000.
 */
export function formatBrazilianPhone(value: string): string {
  const digits = sanitizePhoneDigits(value).slice(0, 11);

  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

/**
 * Formata data YYYY-MM-DD para DD/MM/AAAA para leitura humana na mensagem.
 */
export function formatDateToPtBr(isoDate: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

/**
 * Retorna a data de hoje no fuso local no formato YYYY-MM-DD para validação de data mínima.
 */
export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Valida os campos do formulário de solicitação de agendamento.
 */
export function validateAppointmentForm(
  form: AppointmentRequestForm
): FormValidationErrors {
  const errors: FormValidationErrors = {};

  const trimmedName = form.fullName.trim();
  if (trimmedName.length < 3 || !trimmedName.includes(' ')) {
    errors.fullName = 'Informe seu nome completo (nome e sobrenome).';
  }

  const phoneDigits = sanitizePhoneDigits(form.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 11) {
    errors.phone = 'Informe um telefone ou WhatsApp válido com DDD (10 ou 11 dígitos).';
  }

  if (!form.modalityId) {
    errors.modalityId = 'Selecione uma modalidade ou opção de interesse.';
  }

  if (form.careNeed.trim().length < 3) {
    errors.careNeed =
      'Informe brevemente o motivo ou necessidade do atendimento.';
  }

  if (!form.preferredDate) {
    errors.preferredDate = 'Selecione uma data pretendida para o atendimento.';
  } else if (form.preferredDate < getTodayIsoDate()) {
    errors.preferredDate = 'Escolha uma data igual ou posterior a hoje.';
  }

  if (!form.preferredPeriod) {
    errors.preferredPeriod = 'Selecione o período preferido.';
  }

  if (form.neighborhood.trim().length < 2) {
    errors.neighborhood = 'Informe o bairro do atendimento.';
  }

  if (form.address.trim().length < 5) {
    errors.address = 'Informe o endereço completo para o atendimento domiciliar.';
  }

  if (!form.lgpdConsent) {
    errors.lgpdConsent =
      'É necessário concordar com o uso dos dados apenas para esta solicitação de agendamento.';
  }

  return errors;
}

/**
 * Constrói a mensagem estruturada para envio via WhatsApp (sem dados clínicos sensíveis).
 */
export function buildAppointmentWhatsappMessage(
  form: AppointmentRequestForm,
  modalities: ServiceModality[]
): string {
  const modalityName =
    form.modalityId === 'a-definir'
      ? 'A definir em conversa com a profissional'
      : modalities.find((item) => item.id === form.modalityId)?.name ??
        form.modalityId;

  const lines = [
    'Olá, Jéssica! Gostaria de solicitar um agendamento de fisioterapia domiciliar.',
    '',
    '*Dados da solicitação:*',
    `• Nome completo: ${form.fullName.trim()}`,
    `• Telefone/WhatsApp: ${form.phone.trim()}`,
    `• Modalidade desejada: ${modalityName}`,
    `• Necessidade do atendimento: ${form.careNeed.trim()}`,
    `• Data pretendida: ${formatDateToPtBr(form.preferredDate)}`,
    `• Período preferido: ${form.preferredPeriod}`,
    `• Bairro: ${form.neighborhood.trim()}`,
    `• Endereço: ${form.address.trim()}`,
  ];

  if (form.administrativeNotes.trim()) {
    lines.push(`• Observações administrativas: ${form.administrativeNotes.trim()}`);
  }

  lines.push(
    '',
    '_Solicitação sujeita à verificação de disponibilidade e confirmação da profissional._'
  );

  return lines.join('\n');
}

/**
 * Gera a URL oficial do WhatsApp (`wa.me`) quando o número está configurado.
 */
export function buildWhatsappUrl(
  whatsappNumber: string,
  message: string
): string | null {
  if (!isWhatsappConfigured(whatsappNumber)) {
    return null;
  }
  const digits = sanitizePhoneDigits(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
