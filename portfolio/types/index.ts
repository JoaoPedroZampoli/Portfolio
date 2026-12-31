import type { Localized } from "@/i18n/config";

export type ProjectCategory = "web" | "games" | "data" | "systems";

export interface ProjectImage {
  /** Caminho em /public. */
  src: string;
  alt: Localized;
  /** `object-position` do CSS: que parte aparece quando a imagem é cortada. */
  position?: string;
}

export interface Project {
  /** Identificador estável, usado como key e âncora. */
  slug: string;
  name: string | Localized;
  /** Idioma do nome, quando é o mesmo nas duas páginas. */
  nameLang?: string;
  /** O que o João fez, em uma frase. */
  role: Localized;
  description: Localized;
  /** Versão curta da descrição, para a página de projetos. */
  summary?: Localized;
  category: ProjectCategory;
  period: string | Localized;
  tech: string | Localized;
  /** Onde aparece na home. Sem isso, fica só na página de projetos. */
  featured?: "large" | "medium";
  /** `slide` mostra a imagem inteira sobre um fundo azul, em vez de preencher o quadro. */
  cover: ProjectImage & { slide?: boolean };
  /** Telas com abas, para `featured: "large"`. */
  screens?: (ProjectImage & { label: Localized })[];
  links: {
    live?: { href: string; label: Localized };
    repo?: string;
  };
}

export type TimelineKind = "work" | "education" | "extension" | "volunteering";

export interface TimelineEntry {
  id: string;
  /** Nome exibido, ex.: "CodeLab Dev, Unifesp". */
  title: Localized;
  /** Nome da instituição, para os dados estruturados. */
  organization: string;
  organizationUrl?: string;
  kind: TimelineKind;
  period: Localized;
  /** Verdadeiro enquanto durar: é o que põe o emprego nos dados estruturados. */
  current?: boolean;
  text: Localized;
  /** Desenho ao lado da entrada, em public/desenhos. */
  doodle: DoodleProps;
}

export interface DoodleProps {
  /** Arquivo em public/desenhos, sem a extensão: 8 quadros lado a lado. */
  name: string;
  /** Posição e tamanho, em px. */
  x: number;
  y: number;
  size: number;
  /** Duração de uma volta, em segundos. */
  duration: number;
  /** Anima em 40% do tempo e descansa no resto. */
  rests?: boolean;
}

/** Um traço de giz, gerado por scripts/trace-doodles.mjs. */
export interface ChalkStroke {
  /** Caminho SVG, em 300 unidades por desenho (ou por 1em, nos títulos). */
  d: string;
  width: number;
  length: number;
}

export interface TitledText {
  title: Localized;
  text: Localized;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  readingTime: number;
  /** Capa, em public/. Sem ela, o site mostra um mapa no lugar. */
  cover?: string;
  coverAlt: string;
  draft?: boolean;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
}
