import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";

import { RevealTitle } from "@/components/reveal-title";
import { pick } from "@/i18n/config";

interface ProjectDetailsProps {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  /**
   * Nível do nome do projeto. Na home os cards ficam sob um `h2` de seção, na
   * página de projetos ficam direto sob o `h1` — sem isso um dos dois casos
   * pularia um nível.
   */
  as: "h2" | "h3";
  /** Usa a versão curta da descrição, quando existe. */
  short?: boolean;
}

/** Nome, papel, descrição, tecnologias e links de um projeto. */
export function ProjectDetails({
  project,
  locale,
  dict,
  as,
  short = false,
}: ProjectDetailsProps) {
  const { live, repo } = project.links;
  const name = pick(project.name, locale);
  const description = (short && project.summary) || project.description;

  return (
    <>
      <RevealTitle
        as={as}
        lang={project.nameLang}
        text={name}
        year={pick(project.period, locale)}
      />
      <p className="role">{project.role[locale]}</p>
      <p>{description[locale]}</p>
      <p className="tech">{pick(project.tech, locale)}</p>
      {/*
        "Ver código" se repete em cada card, cada um com um destino. Quem pede à
        tecnologia assistiva a lista de links da página não teria o card em
        volta para desempatar, então o nome do projeto entra no nome acessível.
        O texto visível continua sendo o começo dele, como a WCAG 2.5.3 pede.
      */}
      <div className="text-links">
        {live ? (
          <a aria-label={`${live.label[locale]}: ${name}`} href={live.href}>
            {live.label[locale]}
          </a>
        ) : null}
        {repo ? (
          <a aria-label={`${dict.projects.viewCode}: ${name}`} href={repo}>
            {dict.projects.viewCode}
          </a>
        ) : null}
      </div>
    </>
  );
}
