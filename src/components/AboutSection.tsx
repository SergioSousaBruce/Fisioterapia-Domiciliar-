import { Award, BookOpen, Briefcase, FileBadge2 } from 'lucide-react';
import { professionalProfile } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="border-b border-[#26332A]/8 bg-[#F3F5F1] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#26332A]/10 bg-[#FFFFFF]">
            <ResilientImage
              src={professionalProfile.photoSrc}
              alt={professionalProfile.photoAlt}
              fallbackTitle={professionalProfile.name}
              className="aspect-[3/4] w-full object-cover"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#26332A]/65">
            {professionalProfile.photoCaptionNote}
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#0B6623]">
            Sobre a fisioterapeuta
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-tight text-[#164D27]">
            {professionalProfile.name} · {professionalProfile.title}
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#26332A]/85">
            {professionalProfile.biography}
          </p>

          <div className="mt-8 grid gap-5 border-t border-[#26332A]/12 pt-8 sm:grid-cols-2">
            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Formação acadêmica
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.academicFormation}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <FileBadge2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Registro no CREFITO
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.crefitoRegistration}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Experiência profissional
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.professionalExperience}
              </p>
            </div>

            <div className="rounded-xl border border-[#26332A]/10 bg-[#FFFFFF] p-5">
              <div className="flex items-center gap-2.5 text-[#0B6623]">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-[var(--font-sans)] text-sm font-semibold text-[#164D27]">
                  Cursos e especializações
                </h3>
              </div>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#26332A]/80">
                {professionalProfile.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#26332A]/65">
            Nota de transparência: os campos institucionais acima permanecem
            como espaços provisórios até o envio e confirmação dos dados
            oficiais pela profissional.
          </p>
        </div>
      </div>
    </section>
  );
}
