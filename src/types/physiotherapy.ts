export type AppointmentPeriod =
  | 'Manhã'
  | 'Tarde'
  | 'Noite'
  | 'A combinar';

export interface ServiceModality {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  benefits: string[];
  imageSrc?: string;
  imageAlt?: string;
  iconName: 'bone' | 'heart-handshake' | 'activity' | 'shield-check' | 'sparkles-care';
  isProvisionalSuggestion: boolean;
}

export interface ProfessionalProfile {
  name: string;
  title: string;
  photoSrc: string;
  photoAlt: string;
  photoCaptionNote: string;
  biography: string;
  serviceAreas: string[];
  servicesSummary: string;
  academicFormation: string;
  professionalExperience: string;
  crefitoRegistration: string;
  certificationsSummary: string;
}

export interface CourseCertificate {
  id: string;
  courseName: string;
  workloadHours: number;
  workloadLabel: string;
  instructor: string;
  eventName: string;
  informedDateLabel: string;
  chronologicalDate: string;
  issuingInstitution: string;
  /**
   * Caminho para a imagem original do certificado quando disponibilizada
   * (ex: '/certificados/certificado-ventosaterapia.jpg').
   * Mantenha null até anexar o arquivo original sem modificações.
   */
  originalImageSrc: string | null;
  originalImageAlt: string;
  nameSpellingPendingConfirmation: boolean;
  emissionDatePendingVerification: boolean;
  verificationNotes: string;
}

export interface ServiceCoverageConfig {
  cities: string[];
  neighborhoods: string[];
  coverageNote: string;
}

export interface HomeCareStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface DifferentialItem {
  index: string;
  title: string;
  description: string;
}

export interface ContactConfiguration {
  /**
   * Número de WhatsApp no formato internacional (apenas dígitos, ex: "5511999999999").
   * Deixe vazio ("") enquanto o número oficial ainda não tiver sido definido.
   */
  whatsappNumber: string;
  /**
   * Telefone formatado para exibição pública (ex: "(11) 99999-9999").
   * Deixe vazio ("") até que seja confirmado pela profissional.
   */
  displayPhone: string;
  /**
   * Usuário do Instagram sem "@" ou com "@" (ex: "@jessica.fisioterapia").
   * Deixe vazio ("") até que seja confirmado pela profissional.
   */
  instagramHandle: string;
  /**
   * URL completa do perfil no Instagram (ex: "https://instagram.com/jessica.fisioterapia").
   */
  instagramUrl: string;
  /**
   * Região de atendimento domiciliar atendida pela profissional.
   */
  serviceRegion: string;
  /**
   * Horários de atendimento configuráveis.
   */
  serviceHours: string;
}

export interface AppointmentRequestForm {
  fullName: string;
  phone: string;
  modalityId: string;
  careNeed: string;
  preferredDate: string;
  preferredPeriod: AppointmentPeriod | '';
  neighborhood: string;
  address: string;
  administrativeNotes: string;
  lgpdConsent: boolean;
}

export interface FormValidationErrors {
  fullName?: string;
  phone?: string;
  modalityId?: string;
  careNeed?: string;
  preferredDate?: string;
  preferredPeriod?: string;
  neighborhood?: string;
  address?: string;
  lgpdConsent?: string;
}
