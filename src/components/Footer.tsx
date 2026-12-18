import { contactConfig, professionalProfile } from '../config/siteConfig';
import { buildWhatsappUrl, isWhatsappConfigured } from '../utils/whatsapp';

interface FooterProps {
  onOpenPrivacyPolicy: () => void;
}

const footerLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#qualificacoes', label: 'Qualificações' },
  { href: '#atendimentos', label: 'Atendimentos' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#agendamento', label: 'Agendamento' },
  { href: '#contato', label: 'Contato' },
] as const;

export function Footer({ onOpenPrivacyPolicy }: FooterProps) {
  const whatsappUrl = isWhatsappConfigured(contactConfig.whatsappNumber)
    ? buildWhatsappUrl(
        contactConfig.whatsappNumber,
        'Olá, Jéssica! Gostaria de saber mais sobre a fisioterapia domiciliar.'
      )
    : null;

  const hasInstagram = Boolean(
    contactConfig.instagramHandle.trim() && contactConfig.instagramUrl.trim()
  );

  return (
    <footer className="bg-[#164D27] text-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#FFFFFF]/15 pb-10 lg:flex-row lg:items-start">
          <div>
            <p className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#FFFFFF]">
              {professionalProfile.name}
            </p>
            <p className="mt-1 text-sm text-[#DCEBDD]">
              {professionalProfile.title}
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#DCEBDD]/85">
              Atendimento fisioterapêutico realizado exclusivamente na
              residência do paciente, mediante agendamento e disponibilidade.
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <h3 className="font-[var(--font-sans)] text-xs font-semibold tracking-wide text-[#DCEBDD]">
                Navegação
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[#FFFFFF]/90 underline-offset-4 transition-colors duration-150 hover:text-[#DCEBDD] hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-[var(--font-sans)] text-xs font-semibold tracking-wide text-[#DCEBDD]">
                Canais e privacidade
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFFFFF]/90 underline-offset-4 hover:text-[#DCEBDD] hover:underline"
                    >
                      WhatsApp
                    </a>
                  ) : (
                    <a
                      href="#agendamento"
                      className="text-[#FFFFFF]/80 underline-offset-4 hover:text-[#DCEBDD] hover:underline"
                    >
                      WhatsApp (configurável)
                    </a>
                  )}
                </li>
                <li>
                  {hasInstagram ? (
                    <a
                      href={contactConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FFFFFF]/90 underline-offset-4 hover:text-[#DCEBDD] hover:underline"
                    >
                      Instagram ({contactConfig.instagramHandle})
                    </a>
                  ) : (
                    <span className="text-[#DCEBDD]/75">
                      Instagram (a definir)
                    </span>
                  )}
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenPrivacyPolicy}
                    className="text-left text-[#FFFFFF]/90 underline underline-offset-4 transition-colors duration-150 hover:text-[#DCEBDD]"
                  >
                    Política de Privacidade
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[#DCEBDD]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {professionalProfile.name} —{' '}
            {professionalProfile.title}. Todos os direitos reservados.
          </p>
          <p>LGPD · Coleta mínima de dados no formulário de solicitação</p>
        </div>
      </div>
    </footer>
  );
}
