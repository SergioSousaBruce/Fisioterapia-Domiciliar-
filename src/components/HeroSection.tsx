import { ArrowDownRight, CalendarCheck } from 'lucide-react';
import { siteImages } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onScheduleClick: () => void;
}

export function HeroSection({ onScheduleClick }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="border-b border-[#26332A]/8 bg-[#FFFFFF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
          <p className="text-sm font-medium tracking-wide text-[#0B6623]">
            Fisioterapia Domiciliar
          </p>

          <h1 className="mt-4 text-[clamp(2.15rem,4vw,3.35rem)] font-medium leading-[1.12] tracking-tight text-[#164D27]">
            Sua saúde merece cuidado, atenção e movimento.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#26332A]/85 sm:text-lg">
            Atendimento fisioterapêutico domiciliar com atenção
            individualizada, conforto e dedicação à sua recuperação e qualidade
            de vida.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onScheduleClick}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl bg-[#0B6623] px-6 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors duration-150 hover:bg-[#164D27]"
            >
              <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Agendar atendimento</span>
            </button>

            <a
              href="#sobre"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#0B6623]/25 bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#164D27] transition-colors duration-150 hover:bg-[#DCEBDD]/45"
            >
              <span>Conheça meu trabalho</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 border-t border-[#26332A]/10 pt-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#26332A]/70 sm:text-sm">
              <span>Atendimento exclusivo em domicílio</span>
              <span aria-hidden="true">·</span>
              <span>Atenção individualizada</span>
              <span aria-hidden="true">·</span>
              <span>Agendamento mediante disponibilidade</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#26332A]/10 bg-[#F3F5F1] sm:min-h-[380px] lg:min-h-[460px]">
            <ResilientImage
              src={siteImages.heroHomePhysio}
              alt="Fisioterapeuta orientando exercício de mobilidade de ombro e braço com paciente sentado na sala de estar de uma residência iluminada"
              fallbackTitle="Atendimento fisioterapêutico no conforto do lar"
              loading="eager"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
