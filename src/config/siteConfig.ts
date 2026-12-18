import type {
  ContactConfiguration,
  DifferentialItem,
  HomeCareStep,
  ProfessionalProfile,
  ServiceModality,
} from '../types/physiotherapy';

/**
 * CONFIGURAÇÃO CENTRAL DO SITE — JÉSSICA FISIOTERAPIA DOMICILIAR
 * -------------------------------------------------------------------------
 * Edite este arquivo para atualizar informações de contato, número do WhatsApp,
 * registro no CREFITO, formação, modalidades confirmadas e região atendida.
 *
 * IMPORTANTE: Nenhum dado clínico, número de telefone ou credencial fictícia
 * deve ser inserido aqui antes da confirmação oficial da profissional.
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
    'Espaço reservado para a apresentação pessoal de Jéssica, sua trajetória na fisioterapia e sua abordagem acolhedora no cuidado realizado no conforto da residência de cada paciente.',
  academicFormation: 'Graduação em Fisioterapia — instituição e ano a confirmar',
  professionalExperience:
    'Experiência profissional e áreas de atuação — informações a confirmar',
  crefitoRegistration: 'Registro no CREFITO — número a confirmar',
  certifications: [
    'Cursos de extensão e aprimoramento — lista em atualização pela profissional',
    'Especializações e certificações complementares — a confirmar',
  ],
};

/**
 * Modalidades iniciais sugeridas para apresentação.
 * Cada item possui `isProvisionalSuggestion: true` até confirmação formal pela profissional.
 */
export const serviceModalities: ServiceModality[] = [
  {
    id: 'ortopedica',
    slug: 'fisioterapia-ortopedica',
    name: 'Fisioterapia Ortopédica',
    shortDescription:
      'Acompanhamento direcionado a desconfortos musculoesqueléticos, articulares e cuidados posturais no ambiente residencial.',
    iconName: 'bone',
    isProvisionalSuggestion: true,
  },
  {
    id: 'geriatrica',
    slug: 'fisioterapia-geriatrica',
    name: 'Fisioterapia Geriátrica',
    shortDescription:
      'Cuidado voltado à pessoa idosa com foco em autonomia nas rotinas da casa, equilíbrio e preservação de movimentos.',
    iconName: 'heart-handshake',
    isProvisionalSuggestion: true,
  },
  {
    id: 'reabilitacao-funcional',
    slug: 'reabilitacao-funcional',
    name: 'Reabilitação Funcional',
    shortDescription:
      'Atividades planejadas para apoiar a mobilidade e a realização de tarefas cotidianas dentro do próprio espaço doméstico.',
    iconName: 'activity',
    isProvisionalSuggestion: true,
  },
  {
    id: 'preventiva',
    slug: 'fisioterapia-preventiva',
    name: 'Fisioterapia Preventiva',
    shortDescription:
      'Orientações de movimento, fortalecimento leve e adaptação ergonômica para promover bem-estar na rotina em casa.',
    iconName: 'shield-check',
    isProvisionalSuggestion: true,
  },
  {
    id: 'pos-operatoria',
    slug: 'recuperacao-pos-operatoria',
    name: 'Recuperação Pós-operatória',
    shortDescription:
      'Acompanhamento domiciliar conforme orientações médicas após procedimentos cirúrgicos, respeitando o ritmo individual.',
    iconName: 'sparkles-care',
    isProvisionalSuggestion: true,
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
