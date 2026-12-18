import type {
  AppointmentRequestStatus,
  SupabaseAppointmentHistoryRecord,
  SupabaseAppointmentRequestRecord,
  SupabaseAvailabilitySlotRecord,
  SupabaseModalityRecord,
  SupabaseNotificationRecord,
  SupabaseProfessionalRecord,
} from './types';

/**
 * Configuração pública de ambiente esperada quando o Supabase for ativado.
 * Nunca armazene chaves privadas (service_role) no código frontend.
 */
export function getSupabasePublicConfig(): {
  url: string;
  anonKey: string;
  isConfigured: boolean;
} {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim() ?? '';
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '';

  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

/**
 * Interfaces de repositório para futura conexão com painel administrativo,
 * controle de disponibilidade, notificações e histórico de agendamentos.
 */
export interface ProfessionalsRepository {
  listActive(): Promise<SupabaseProfessionalRecord[]>;
  updateProfile(
    id: string,
    payload: Partial<SupabaseProfessionalRecord>
  ): Promise<SupabaseProfessionalRecord>;
}

export interface ModalitiesRepository {
  listPublic(): Promise<SupabaseModalityRecord[]>;
  upsert(payload: Partial<SupabaseModalityRecord>): Promise<SupabaseModalityRecord>;
}

export interface AvailabilityRepository {
  listByProfessional(
    professionalId: string
  ): Promise<SupabaseAvailabilitySlotRecord[]>;
  setAvailability(
    slot: SupabaseAvailabilitySlotRecord
  ): Promise<SupabaseAvailabilitySlotRecord>;
}

export interface AppointmentRequestsRepository {
  createPublicRequest(
    payload: Omit<
      SupabaseAppointmentRequestRecord,
      'id' | 'status' | 'created_at' | 'updated_at'
    >
  ): Promise<{ id: string }>;
  listForAdmin(filters?: {
    status?: AppointmentRequestStatus;
    professionalId?: string;
  }): Promise<SupabaseAppointmentRequestRecord[]>;
  updateStatus(
    requestId: string,
    status: AppointmentRequestStatus,
    administrativeReason?: string
  ): Promise<void>;
  listHistory(requestId: string): Promise<SupabaseAppointmentHistoryRecord[]>;
}

export interface NotificationsRepository {
  listUnread(professionalId: string): Promise<SupabaseNotificationRecord[]>;
  markAsRead(notificationId: string): Promise<void>;
}
