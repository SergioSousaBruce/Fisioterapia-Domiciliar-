import type {
  ContactConfiguration,
  CourseCertificate,
  DifferentialItem,
  HomeCareStep,
  ProfessionalProfile,
  ServiceCoverageConfig,
  ServiceModality,
} from '../types/physiotherapy';

/**
 * CONFIGURAÇÃO CENTRAL DO SITE — JÉSSICA FISIOTERAPIA DOMICILIAR
 * -------------------------------------------------------------------------
 * Edite este arquivo para atualizar:
 * - Contato, WhatsApp e Instagram (contactConfig)
 * - Perfil profissional, áreas de atendimento e formação (professionalProfile)
 * - Cidades e bairros atendidos (serviceCoverage)
 * - Serviços e modalidades (serviceModalities)
 * - Cursos e certificados (courseCertifications)
 *
 * IMPORTANTE: Nenhum dado clínico, número de telefone, endereço comercial
 * ou credencial fictícia deve ser inserido aqui antes da confirmação oficial.
 */

export const siteImages = {
  heroHomePhysio: '/src/assets/images/hero_home_physio_1797467683414.jpg',
  aboutPortrait: '/src/assets/images/about_jessica_portrait_1797467683428.jpg',
  homeCareSession: '/src/assets/images/home_care_session_1797467684162.jpg',
  seniorMobilityCare: '/src/assets/images/senior_mobility_care_1797467684686.jpg',
} as const;

export const contactConfig: ContactConfiguration = {
  // Insira aqui o WhatsApp oficial com DDI + DDD + número (ex: '5511999999999')
  whatsappNumber: '',
  // Insira aqui o telefone formatado para exibição (ex: '(11) 99999-9999')
  displayPhone: '',
  // Insira aqui o @ do Instagram quando confirmado (ex: '@jessica.fisioterapia')
  instagramHandle: '',
  // Insira aqui o link completo do Instagram quando confirmado
  instagramUrl: '',
  // Região de atendimento domiciliar configurável
  serviceRegion: 'Região de atendimento domiciliar a definir',
  // Horários de atendimento configuráveis
  serviceHours: 'Atendimentos mediante agendamento prévio (horários a definir)',
};

export const professionalProfile: ProfessionalProfile = {
  name: 'Jéssica',
  title: 'Fisioterapia Domiciliar',
  photoSrc: siteImages.aboutPortrait,
  photoAlt:
    'Retrato ilustrativo de fisioterapeuta em ambiente residencial iluminado, espaço reservado para fotografia oficial da profissional Jéssica',
  photoCaptionNote:
    'Espaço reservado para fotografia oficial da profissional.',
  biography:
    'Espaço reservado para a apresentação pessoal de Jéssica, sua trajetória na fisioterapia e sua abordagem acolhedora no cuidado realizado diretamente na residência de cada paciente.',
  serviceAreas: [
    'Atendimento fisioterapêutico exclusivamente em domicílio',
    'Áreas clínicas de atuação — em confirmação pela profissional',
  ],
  servicesSummary:
    'Modalidades iniciais listadas na seção de Atendimentos, com confirmação individual de escopo e disponibilidade no contato.',
  academicFormation: 'Graduação em Fisioterapia — instituição e ano a confirmar',
  professionalExperience:
    'Experiência profissional e áreas de atuação — informações a confirmar',
  crefitoRegistration: 'Registro no CREFITO — número a confirmar',
  certificationsSummary:
    '3 cursos de formação complementar com certificados originais cadastrados na seção de Qualificações.',
};

/**
 * Cidades e bairros atendidos no atendimento domiciliar.
 * Adicione itens nos arrays `cities` e `neighborhoods` quando definidos pela profissional.
 */
export const serviceCoverage: ServiceCoverageConfig = {
  cities: [
    // Exemplo futuro: 'Cidade A'
  ],
  neighborhoods: [
    // Exemplo futuro: 'Centro', 'Bairro Jardim'
  ],
  coverageNote:
    'Cidades e bairros atendidos estão em definição. Informe seu bairro na solicitação para verificação direta de disponibilidade de deslocamento.',
};

/**
 * Modalidades iniciais sugeridas para apresentação.
 * Cada item possui `isProvisionalSuggestion: true` até confirmação formal pela profissional.
 * Novos serviços podem ser adicionados neste array com descrição, benefícios e imagem opcional.
 */
export const serviceModalities: ServiceModality[] = [
  {
    id: 'ortopedica',
    slug: 'fisioterapia-ortopedica',
    name: 'Fisioterapia Ortopédica',
    shortDescription:
      'Acompanhamento direcionado a desconfortos musculoesqueléticos, articulares e cuidados posturais no ambiente residencial.',
    benefits: [
      'Observação das tarefas e posturas reais do dia a dia em casa',
      'Adaptação dos exercícios ao espaço disponível na residência',
    ],
    imageSrc: siteImages.heroHomePhysio,
    imageAlt:
      'Atendimento fisioterapêutico domiciliar com exercícios de mobilidade de membro superior em sala residencial',
    iconName: 'bone',
    isProvisionalSuggestion: true,
  },
  {
    id: 'geriatrica',
    slug: 'fisioterapia-geriatrica',
    name: 'Fisioterapia Geriátrica',
    shortDescription:
      'Cuidado voltado à pessoa idosa com foco em autonomia nas rotinas da casa, equilíbrio e preservação de movimentos.',
    benefits: [
      'Treino de equilíbrio e deslocamento seguro nos próprios cômodos',
      'Conforto para o paciente e tranquilidade para os familiares',
    ],
    imageSrc: siteImages.seniorMobilityCare,
    imageAlt:
      'Acompanhamento fisioterapêutico domiciliar de equilíbrio e mobilidade para pessoa idosa em sala residencial',
    iconName: 'heart-handshake',
    isProvisionalSuggestion: true,
  },
  {
    id: 'reabilitacao-funcional',
    slug: 'reabilitacao-funcional',
    name: 'Reabilitação Funcional',
    shortDescription:
      'Atividades planejadas para apoiar a mobilidade e a realização de tarefas cotidianas dentro do próprio espaço doméstico.',
    benefits: [
      'Exercícios alinhados às atividades diárias e mobiliário da casa',
      'Ritmo individualizado sem deslocamentos externos',
    ],
    iconName: 'activity',
    isProvisionalSuggestion: true,
  },
  {
    id: 'preventiva',
    slug: 'fisioterapia-preventiva',
    name: 'Fisioterapia Preventiva',
    shortDescription:
      'Orientações de movimento, fortalecimento leve e adaptação ergonômica para promover bem-estar na rotina em casa.',
    benefits: [
      'Orientações práticas para postura e organização do ambiente doméstico',
      'Estímulo regular à mobilidade com acompanhamento individual',
    ],
    iconName: 'shield-check',
    isProvisionalSuggestion: true,
  },
  {
    id: 'pos-operatoria',
    slug: 'recuperacao-pos-operatoria',
    name: 'Recuperação Pós-operatória',
    shortDescription:
      'Acompanhamento domiciliar conforme orientações médicas após procedimentos cirúrgicos, respeitando o ritmo individual.',
    benefits: [
      'Evita deslocamentos desgastantes no período pós-cirúrgico',
      'Atenção dedicada no conforto e privacidade do lar',
    ],
    iconName: 'sparkles-care',
    isProvisionalSuggestion: true,
  },
];

/**
 * FORMAÇÃO COMPLEMENTAR E QUALIFICAÇÕES — CERTIFICADOS
 * -------------------------------------------------------------------------
 * Organizados automaticamente por ordem cronológica no componente.
 *
 * ATENÇÃO ÀS VERIFICAÇÕES PENDENTES:
 * - Existe diferença na grafia do nome da profissional entre os dois certificados;
 *   não padronize nem altere automaticamente até confirmação oficial.
 * - Existe divergência entre a data de emissão e a data de realização indicada;
 *   mantenha a data de emissão sem confirmação pública até conferência.
 * - Para exibir as imagens originais dos certificados em tamanho ampliado,
 *   salve os arquivos originais em `public/certificados/` (ou `src/assets/certificados/`)
 *   sem alterações e informe o caminho em `originalImageSrc`.
 */
export const courseCertifications: CourseCertificate[] = [
  {
    id: 'cert-ventosaterapia-2025',
    courseName: 'Minicurso de Ventosaterapia',
    workloadHours: 5,
    workloadLabel: '5 horas',
    instructor: 'Prof. Dr. Luan Beltrão',
    eventName: '1ª Jornada Acadêmica de Fisioterapia da UNOPAR',
    informedDateLabel: '09 de outubro de 2025',
    chronologicalDate: '2025-10-09',
    issuingInstitution: 'IEA – Instituto Educacional Azevedo',
    originalImageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.08.555_93cb4429.jpeg',
    originalImageAlt:
      'Imagem original do certificado do Minicurso de Ventosaterapia emitido pelo IEA – Instituto Educacional Azevedo',
    nameSpellingPendingConfirmation: true,
    emissionDatePendingVerification: true,
    verificationNotes:
      'Grafia do nome da profissional e data de emissão aguardam conferência antes da exibição definitiva desses campos.',
  },
  {
    id: 'cert-liberacao-miofascial-2025',
    courseName: 'Minicurso de Liberação Miofascial Manual',
    workloadHours: 5,
    workloadLabel: '5 horas',
    instructor: 'Prof. Dr. Luan Beltrão',
    eventName: '1ª Jornada Acadêmica de Fisioterapia da UNOPAR',
    informedDateLabel: '09 de outubro de 2025',
    chronologicalDate: '2025-10-09',
    issuingInstitution: 'IEA – Instituto Educacional Azevedo',
    originalImageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.09.22_d410a685.jpeg',
    originalImageAlt:
      'Imagem original do certificado do Minicurso de Liberação Miofascial Manual emitido pelo IEA – Instituto Educacional Azevedo',
    nameSpellingPendingConfirmation: true,
    emissionDatePendingVerification: true,
    verificationNotes:
      'Grafia do nome da profissional e data de emissão aguardam conferência antes da exibição definitiva desses campos.',
  },
  {
    id: 'cert-dry-needling-2025',
    courseName: 'Curso Livre: Dry Needling',
    workloadHours: 18,
    workloadLabel: '18 horas',
    instructor: 'Prof. Dr. Luan Beltrão',
    eventName: 'Curso Livre — IEA',
    informedDateLabel: '16 de novembro de 2025',
    chronologicalDate: '2025-11-16',
    issuingInstitution: 'IEA – Instituto Educacional Azevedo',
    originalImageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.08.55_9fd479ac.jpeg',
    originalImageAlt:
      'Imagem original do certificado do Curso Livre de Dry Needling emitido pelo IEA – Instituto Educacional Azevedo',
    nameSpellingPendingConfirmation: true,
    emissionDatePendingVerification: false,
    verificationNotes:
      'Grafia do nome da profissional entre os certificados aguarda confirmação oficial.',
  },
];

export const homeCareBenefits: string[] = [
  'Comodidade de receber atendimento sem precisar se deslocar',
  'Atenção individualizada e tempo dedicado exclusivamente a você',
  'Facilidade para solicitar e alinhar o melhor horário',
  'Atendimento realizado mediante verificação de disponibilidade',
];

export const homeCareSteps: HomeCareStep[] = [
  {
    stepNumber: '01',
    title: 'O paciente entra em contato',
    description:
      'O primeiro passo acontece pelo formulário de solicitação ou pelos canais diretos disponíveis no site.',
  },
  {
    stepNumber: '02',
    title: 'Informa sua necessidade de atendimento',
    description:
      'Você indica a modalidade de interesse, o bairro, o período preferido e informações práticas de contato.',
  },
  {
    stepNumber: '03',
    title: 'A profissional verifica a disponibilidade',
    description:
      'Jéssica avalia a compatibilidade de agenda, o deslocamento até o bairro informado e o tipo de atendimento.',
  },
  {
    stepNumber: '04',
    title: 'O horário e o endereço são combinados',
    description:
      'Após o retorno, data, horário e detalhes de acesso à residência são confirmados de comum acordo.',
  },
  {
    stepNumber: '05',
    title: 'O atendimento é realizado no domicílio',
    description:
      'A sessão acontece na privacidade e tranquilidade da sua casa, com cuidado adaptado ao seu ambiente.',
  },
];

export const differentialItems: DifferentialItem[] = [
  {
    index: '01',
    title: 'Comodidade',
    description:
      'Evite trânsito, esperas e deslocamentos. O cuidado fisioterapêutico chega até a sua residência com praticidade.',
  },
  {
    index: '02',
    title: 'Atenção individualizada',
    description:
      'Atendimento focado em uma única pessoa por horário, respeitando suas particularidades e a dinâmica do seu lar.',
  },
  {
    index: '03',
    title: 'Atendimento humanizado',
    description:
      'Escuta atenta, comunicação clara e acolhimento desde o primeiro contato até o acompanhamento das sessões.',
  },
  {
    index: '04',
    title: 'Facilidade de contato',
    description:
      'Canal direto para tirar dúvidas sobre disponibilidade, regiões atendidas e orientações iniciais de agendamento.',
  },
  {
    index: '05',
    title: 'Agendamento organizado',
    description:
      'Solicitação estruturada com data, período e bairro para agilizar a confirmação de horários com transparência.',
  },
];
