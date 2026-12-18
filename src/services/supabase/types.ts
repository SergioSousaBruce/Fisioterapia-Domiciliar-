/**
 * Modelos de domínio e contratos estruturais preparados para futura integração
 * com Supabase (PostgreSQL + Auth + RLS).
 *
 * NOTA: Esta camada é estritamente estrutural. Nenhuma simulação de banco de dados
 * ou persistência falsa é executada no frontend atual.
 */

export type AppointmentRequestStatus =
  | 'pending_review'
  | 'confirmed'
  | 'rescheduled'
  | 'completed'
  | 'cancelled';

export type NotificationChannel = 'whatsapp' | 'email' | 'in_app';

export type AdminRole = 'professional_owner' | 'coordinator' | 'assistant';

export interface SupabaseProfessionalRecord {
  id: string;
  auth_user_id: string | null;
  full_name: string;
  crefito_number: string | null;
  biography: string | null;
  academic_formation: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SupabaseModalityRecord {
  id: string;
  slug: string;
  name: string;
  description: string;
  is_confirmed: boolean;
  is_active: boolean;
  display_order: number;
  created_at: string;
}

export interface SupabaseAvailabilitySlotRecord {
  id: string;
  professional_id: string;
  weekday: number; // 0 (Domingo) - 6 (Sábado)
  period: 'Manhã' | 'Tarde' | 'Noite';
  start_time: string;
  end_time: string;
  service_regions: string[];
  is_available: boolean;
}

export interface SupabaseAppointmentRequestRecord {
  id: string;
  professional_id: string | null;
  modality_id: string | null;
  patient_full_name: string;
  patient_phone: string;
  care_need: string;
  preferred_date: string;
  preferred_period: string;
  neighborhood: string;
  address: string;
  administrative_notes: string | null;
  lgpd_consent_accepted: boolean;
  lgpd_consent_timestamp: string;
  status: AppointmentRequestStatus;
  created_at: string;
  updated_at: string;
}

export interface SupabaseCourseCertificateRecord {
  id: string;
  professional_id: string;
  course_name: string;
  workload_hours: number;
  instructor_name: string;
  event_name: string;
  informed_realization_date: string;
  issuing_institution: string;
  original_image_url: string | null;
  name_spelling_confirmed: boolean;
  emission_date_confirmed: boolean;
  is_public: boolean;
  created_at: string;
}

export interface SupabaseServiceLocationRecord {
  id: string;
  professional_id: string;
  city: string;
  neighborhood: string | null;
  is_active: boolean;
}

export interface SupabaseNotificationRecord {
  id: string;
  appointment_request_id: string;
  recipient_professional_id: string;
  channel: NotificationChannel;
  sent_at: string | null;
  read_at: string | null;
  created_at: string;
}

export interface SupabaseAppointmentHistoryRecord {
  id: string;
  appointment_request_id: string;
  previous_status: AppointmentRequestStatus | null;
  new_status: AppointmentRequestStatus;
  changed_by_user_id: string | null;
  administrative_reason: string | null;
  created_at: string;
}
