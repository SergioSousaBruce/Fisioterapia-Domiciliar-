import { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateToBooking: () => void;
}

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#qualificacoes', label: 'Qualificações' },
  { href: '#atendimentos', label: 'Atendimentos' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#contato', label: 'Contato' },
] as const;

export function Header({ onNavigateToBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleBookingClick = () => {
    setMobileMenuOpen(false);
    onNavigateToBooking();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#26332A]/10 bg-[#FFFFFF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="inline-flex min-w-0 items-baseline gap-2 whitespace-nowrap shrink-0 text-[#164D27] transition-opacity duration-150 hover:opacity-85"
        >
          <span className="font-[var(--font-display)] text-xl font-semibold tracking-tight">
            Jéssica
          </span>
          <span
            aria-hidden="true"
            className="hidden text-[#26332A]/35 sm:inline"
          >
            ·
          </span>
          <span className="hidden text-sm font-medium text-[#26332A]/75 sm:inline">
            Fisioterapia Domiciliar
          </span>
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#26332A]/80 underline-offset-4 transition-colors duration-150 hover:text-[#0B6623] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookingClick}
            className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0B6623] px-4 py-2 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
          >
            <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Agendar atendimento</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#26332A]/15 text-[#26332A] transition-colors duration-150 hover:bg-[#F3F5F1] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#26332A]/10 bg-[#FFFFFF] px-5 py-4 lg:hidden"
        >
          <p className="mb-3 text-xs font-medium text-[#26332A]/65 sm:hidden">
            Jéssica · Fisioterapia Domiciliar
          </p>
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#26332A] transition-colors duration-150 hover:bg-[#F3F5F1] hover:text-[#0B6623]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
