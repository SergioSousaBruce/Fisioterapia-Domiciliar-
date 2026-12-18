import { differentialItems } from '../config/siteConfig';

export function DifferentialsSection() {
  return (
    <section
      id="diferenciais"
      className="border-b border-[#26332A]/8 bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0B6623]">Diferenciais</p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
            Por que optar pelo atendimento em domicílio
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#26332A]/80">
            Um modelo pensado para unir acolhimento, organização e atenção
            integral dentro do ambiente em que você se sente mais seguro.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {differentialItems.map((item) => (
            <div
              key={item.index}
              className="rounded-2xl border border-[#26332A]/12 bg-[#F3F5F1]/65 p-6"
            >
              <span className="text-xs font-semibold tabular-nums text-[#0B6623]">
                {item.index}
              </span>
              <h3 className="mt-3 text-xl font-medium text-[#164D27]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
