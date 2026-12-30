"use client";

import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { ProjectCategory } from "@/types";

import clsx from "clsx";
import { useRef, useState } from "react";

import { FilterBar } from "@/components/filter-bar";
import { ProjectCover } from "@/components/project-cover";
import { ProjectDetails } from "@/components/project-details";
import { projectCategories, projects } from "@/data/projects";
import { useGridTransition } from "@/lib/use-grid-transition";

type Filter = ProjectCategory | "all";

interface ProjectsExplorerProps {
  locale: Locale;
  dict: Dictionary;
}

// Só oferece filtros que de fato têm projetos por trás.
const availableCategories = projectCategories.filter((category) =>
  projects.some((project) => project.category === category.id),
);

const matches = (filter: Filter, category: string | undefined) =>
  filter === "all" || filter === category;

export function ProjectsExplorer({ locale, dict }: ProjectsExplorerProps) {
  const [filter, setFilter] = useState<Filter>("all");
  // Vai atrás de `filter`: só muda depois que os cartões que saem sumiram.
  const [shown, setShown] = useState<Filter>("all");
  const [used, setUsed] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const transition = useGridTransition(grid);

  const change = (next: Filter) => {
    setFilter(next);
    setUsed(true);
    void transition(
      (card) => matches(next, card.dataset.category),
      () => setShown(next),
    );
  };

  const total = projects.filter((project) =>
    matches(filter, project.category),
  ).length;

  return (
    <div className="container">
      <FilterBar
        active={filter}
        label={dict.projects.filterLabel}
        options={[
          { id: "all", label: dict.projects.filterAll },
          ...availableCategories.map((category) => ({
            id: category.id,
            label: category.label[locale],
          })),
        ]}
        onChange={(id) => change(id as Filter)}
      />

      {/*
        O botão ativo e a lista trocando são pistas visuais. Sem esta região,
        quem usa leitor de tela aperta um filtro e não recebe retorno nenhum de
        quantos projetos sobraram.
      */}
      <span aria-live="polite" className="sr-only" role="status">
        {used
          ? `${total} ${total === 1 ? dict.projects.resultsSingular : dict.projects.resultsPlural}`
          : ""}
      </span>

      <div ref={grid} className={clsx("project-grid", used && "settled")}>
        {projects.map((project) => (
          <article
            key={project.slug}
            className="project"
            data-category={project.category}
            hidden={!matches(shown, project.category)}
            id={project.slug}
          >
            <ProjectCover
              aspectRatio={1.6}
              cover={project.cover}
              locale={locale}
            />
            <ProjectDetails
              short
              as="h2"
              dict={dict}
              locale={locale}
              project={project}
            />
          </article>
        ))}
      </div>
    </div>
  );
}

export default ProjectsExplorer;
