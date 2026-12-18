import { useEffect } from 'react';
import { X } from 'lucide-react';
import { professionalProfile } from '../config/siteConfig';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyPolicyModal({
  isOpen,
  onClose,
}: PrivacyPolicyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#26332A]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#26332A]/15 bg-[#FFFFFF] p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#26332A]/10 pb-4">
          <div>
            <p className="text-xs font-medium text-[#0B6623]">
              Lei Geral de Proteção de Dados (Lei nº 13.709/2018)
            </p>
            <h2
              id="privacy-modal-title"
              className="mt-1 text-2xl font-medium text-[#164D27]"
            >
              Política de Privacidade
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Política de Privacidade"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#26332A]/15 text-[#26332A] transition-colors duration-150 hover:bg-[#F3F5F1]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#26332A]/85">
          <section>
            <h3 className="font-[var(--font-sans)] font-semibold text-[#164D27]">
              1. Finalidade e coleta mínima de dados
            </h3>
            <p className="mt-1">
              O formulário público do site de {professionalProfile.name} —{' '}
              {professionalProfile.title} solicita exclusivamente nome completo,
              telefone/WhatsApp, modalidade de interesse, data e período
              pretendidos, bairro, endereço para atendimento e eventuais
              observações administrativas, com a única finalidade de analisar a
              disponibilidade e responder à solicitação de agendamento.
            </p>
          </section>

          <section>
            <h3 className="font-[var(--font-sans)] font-semibold text-[#164D27]">
              2. Dados sensíveis de saúde
            </h3>
            <p className="mt-1">
              Em conformidade com o princípio da minimização previsto na LGPD,
              não coletamos diagnósticos médicos, exames ou histórico clínico
              detalhado por meio deste site público. Qualquer informação clínica
              pertinente será tratada apenas no contexto ético e reservado da
              avaliação profissional direta.
            </p>
          </section>

          <section>
            <h3 className="font-[var(--font-sans)] font-semibold text-[#164D27]">
              3. Armazenamento e compartilhamento
            </h3>
            <p className="mt-1">
              Atualmente, os dados preenchidos no formulário são organizados no
              próprio navegador do usuário para envio voluntário via WhatsApp à
              profissional, sem comercialização ou compartilhamento com
              terceiros não relacionados ao atendimento.
            </p>
          </section>

          <section>
            <h3 className="font-[var(--font-sans)] font-semibold text-[#164D27]">
              4. Direitos do titular
            </h3>
            <p className="mt-1">
              O titular dos dados pode solicitar, a qualquer momento,
              confirmação, correção, atualização ou eliminação das informações
              enviadas entrando em contato diretamente pelos canais disponíveis
              neste site.
            </p>
          </section>
        </div>

        <div className="mt-7 flex justify-end border-t border-[#26332A]/10 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0B6623] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
}
