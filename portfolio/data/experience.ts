import type { TimelineEntry, TitledText } from "@/types";

/**
 * Ordem cronológica reversa: o mais recente primeiro. Os desenhos acompanham a
 * ordem, um a cada 140px, então mudar um item de lugar pede trocar o `y`.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "nubank",
    title: { pt: "Nubank", en: "Nubank" },
    organization: "Nubank",
    organizationUrl: "https://nubank.com.br",
    kind: "work",
    period: { pt: "2026", en: "2026" },
    text: {
      pt: "Estágio em Engenharia de Software, com Clojure. Por conta própria, corrigi um loop de navegação, um dos bloqueios de uma migração do app, e ajudei na antecipação de parcelas.",
      en: "Software Engineering intern, with Clojure. I took the initiative to fix a navigation loop that was one of the blockers of an app migration, and contributed to early loan payments.",
    },
    doodle: {
      name: "cartao",
      x: 97,
      y: -38,
      size: 216,
      duration: 3.4,
      rests: true,
    },
  },
  {
    id: "daak",
    title: { pt: "DAAK, diretório acadêmico", en: "DAAK, student council" },
    organization: "DAAK — Diretório Acadêmico Ada King",
    kind: "volunteering",
    period: { pt: "2025 a 2026", en: "2025 to 2026" },
    text: {
      pt: "Fiz a mediação entre estudantes, coordenação e docentes na área de Assuntos Estudantis.",
      en: "I mediated between students, coordinators and faculty in Student Affairs.",
    },
    doodle: {
      name: "megafone",
      x: 29,
      y: 134,
      size: 152,
      duration: 2.6,
      rests: true,
    },
  },
  {
    id: "codelab-dev",
    title: { pt: "CodeLab Dev, Unifesp", en: "CodeLab Dev, Unifesp" },
    organization: "CodeLab — Unifesp",
    organizationUrl: "https://www.codelab-unifesp.org/",
    kind: "extension",
    period: { pt: "2024 a 2026", en: "2024 to 2026" },
    text: {
      pt: "Coordenação de time e desenvolvimento do VApt, como bolsista PIBEX.",
      en: "Team lead and developer on VApt, with a PIBEX community outreach grant.",
    },
    doodle: { name: "onibus", x: 107, y: 242, size: 216, duration: 1 },
  },
  {
    id: "codelab-teen",
    title: { pt: "CodeLab Teen, Unifesp", en: "CodeLab Teen, Unifesp" },
    organization: "CodeLab — Unifesp",
    organizationUrl: "https://www.codelab-unifesp.org/",
    kind: "extension",
    period: { pt: "2024 a 2025", en: "2024 to 2025" },
    text: {
      pt: "Planejamento e aulas de Arduino para o ensino médio, até uma competição de barcos movidos a Arduino.",
      en: "Planned and taught Arduino classes for high school students, up to an Arduino-powered boat race.",
    },
    doodle: { name: "barco", x: 29, y: 420, size: 152, duration: 2.4 },
  },
  {
    id: "unifesp",
    title: {
      pt: "Ciência e Tecnologia, Unifesp",
      en: "Science and Technology, Unifesp",
    },
    organization: "Unifesp",
    organizationUrl: "https://www.unifesp.br",
    kind: "education",
    period: { pt: "2023 a 2025", en: "2023 to 2025" },
    text: {
      pt: "Bacharelado com ênfase em Ciência da Computação, em São José dos Campos.",
      en: "Bachelor's degree with an emphasis on Computer Science, in São José dos Campos.",
    },
    doodle: { name: "capelo", x: 139, y: 554, size: 152, duration: 2 },
  },
  {
    id: "inprint",
    title: { pt: "Inprint Prime", en: "Inprint Prime" },
    organization: "Inprint Prime",
    organizationUrl: "https://www.inprint01.com.br/",
    kind: "work",
    period: { pt: "2022", en: "2022" },
    text: {
      pt: "Estágio em desenvolvimento web: fluxos de trabalho em sistemas de ECM, páginas e integração de APIs.",
      en: "Web development intern: workflows in ECM systems, web pages and API integration.",
    },
    doodle: {
      name: "janela",
      x: 34,
      y: 694,
      size: 152,
      duration: 4,
      rests: true,
    },
  },
  {
    id: "etec",
    title: { pt: "Etec de Poá", en: "Etec de Poá" },
    organization: "Etec de Poá",
    organizationUrl: "https://www.cps.sp.gov.br/etecs/etec-de-poa/",
    kind: "education",
    period: { pt: "2020 a 2022", en: "2020 to 2022" },
    text: {
      pt: "Técnico em Desenvolvimento de Sistemas, integrado ao ensino médio.",
      en: "Technical course in Systems Development, alongside high school.",
    },
    doodle: { name: "escola", x: 124, y: 834, size: 152, duration: 1.3 },
  },
];

export const events: TitledText[] = [
  {
    title: { pt: "SBSeg, setembro de 2024", en: "SBSeg, September 2024" },
    text: {
      pt: "Time local do Simpósio Brasileiro de Segurança da Informação, no apoio a palestrantes e a quem apresentava teses e dissertações.",
      en: "Local team at the Brazilian Symposium on Information Security, helping speakers and people presenting theses and dissertations.",
    },
  },
  {
    title: {
      pt: "Science Days Brasil, março de 2024",
      en: "Science Days Brasil, March 2024",
    },
    text: {
      pt: "No estande da Unifesp, apresentando os cursos de graduação a alunos de várias escolas.",
      en: "At the Unifesp booth, showing undergraduate courses to students from several schools.",
    },
  },
];

/** Com o que trabalho. */
export const skills: TitledText[] = [
  {
    title: { pt: "Linguagens", en: "Languages" },
    text: {
      pt: "TypeScript, JavaScript, Python, Clojure, C, C#, Java, PHP, SQL",
      en: "TypeScript, JavaScript, Python, Clojure, C, C#, Java, PHP, SQL",
    },
  },
  {
    title: { pt: "Front-end", en: "Front end" },
    text: {
      pt: "React, Next.js, Vue.js, Nuxt, Tailwind CSS, Vuetify",
      en: "React, Next.js, Vue.js, Nuxt, Tailwind CSS, Vuetify",
    },
  },
  {
    title: { pt: "Back-end e dados", en: "Back end and data" },
    text: {
      pt: "Node.js, PostgreSQL, MongoDB, Datomic, pandas, scikit-learn",
      en: "Node.js, PostgreSQL, MongoDB, Datomic, pandas, scikit-learn",
    },
  },
  {
    title: { pt: "Ferramentas", en: "Tools" },
    text: {
      pt: "Git, Docker, Linux, Figma, Unity, Arduino",
      en: "Git, Docker, Linux, Figma, Unity, Arduino",
    },
  },
];
