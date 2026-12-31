import type pt from "./pt";

/**
 * Tipado a partir do dicionário em português: se uma chave for adicionada lá e
 * esquecida aqui, o TypeScript acusa.
 */
const en: typeof pt = {
  meta: {
    title: "João Pedro Zampoli",
    tagline: "Software developer",
    description:
      "Software developer focused on web and data. Former intern at Nubank and Unifesp graduate, where I led teams at CodeLab.",
  },
  nav: {
    label: "Main",
    home: "Home",
    about: "About",
    projects: "Projects",
    blog: "Blog",
    contact: "Contact",
    toggleTheme: "Switch between light and dark theme",
    changeLanguage: "Ler esta página em português",
    menu: "Menu",
  },
  home: {
    greeting: "Hi, I'm",
    intro:
      "Software developer focused on web and data. I interned at Nubank and graduated from Unifesp, where I led teams at CodeLab building free software with social impact.",
    photoAlt: "João sitting on a lit staircase, smiling",
    ctaProjects: "See projects",
    ctaContact: "Get in touch",
    ctaResume: "Résumé",
    featuredTitle: "Featured projects",
    allProjects: "See all projects",
    aboutTitle: "A bit about me",
    aboutText:
      "I started in 2015, trying to make games in Unity 5 and understanding almost nothing. Since then there has been technical school, university, Arduino classes and a team to lead.",
    aboutCta: "Read more about me",
  },
  about: {
    title: "About me",
    description:
      "From Itaquaquecetuba to Jacareí, from Unity 5 to Nubank: João Pedro Zampoli's path so far.",
    portraitAlt: "Portrait of João",
    bio: [
      "I was born in Itaquaquecetuba, grew up in Poá and moved to Jacareí, in the state of São Paulo, as a young adult. I started programming around 2015, trying to make games in Unity 5 and understanding almost nothing. That is part of what brought me here.",
      "I studied Systems Development at Etec de Poá, a technical high school, where programming stopped being a hobby and became a craft. Then came Science and Technology at Unifesp, in São José dos Campos, with an emphasis on Computer Science.",
      "At university I led a team at CodeLab, a community program that builds free software for social causes, and helped plan and teach Arduino classes for high school students. I also represented students on the student council.",
      "In 2026, at Nubank, I built services in Clojure and learned first-hand what changes when software runs at large scale.",
    ],
    facts: [
      {
        label: "I speak",
        value: "Portuguese, English (B2/C1) and Spanish (B1)",
      },
      { label: "I like", value: "Games, music, travel and languages" },
    ],
    timelineTitle: "My path",
    eventsTitle: "Volunteering and events",
    skillsTitle: "What I work with",
    doodles: {
      pause: "Pause",
      play: "Play",
      pauseLabel: "Pause drawings",
      playLabel: "Play drawings",
    },
  },
  projects: {
    title: "Projects",
    subtitle:
      "University, community and personal work. Some of it is live, the rest lives on GitHub.",
    filterAll: "All",
    filterLabel: "Filter by category",
    resultsSingular: "project found",
    resultsPlural: "projects found",
    viewCode: "See the code",
  },
  blog: {
    title: "Blog",
    subtitle: "Notes on development, university and whatever I'm learning.",
    empty: "No posts published in this language yet.",
    backToBlog: "Back to the blog",
    minutesRead: "min read",
    draft: "Draft",
  },
  contact: {
    title: "Let's talk",
    description: "João Pedro Zampoli's email, LinkedIn, GitHub and Lattes.",
    subtitle:
      "Got an idea, a project or an opportunity? Email is the most direct way to reach me.",
    write: "Write an email",
    copy: "Copy address",
    copied: "Address copied",
    copyFailed: "Couldn't copy it",
    locationTitle: "Where I am",
    location: "Jacareí, next to São José dos Campos, Brazil",
    linkedin: "Opportunities and professional connections",
    github: "Repositories and open projects",
    lattes: "Academic CV on Brazil's CNPq platform",
  },
  footer: {
    text: "Software developer in Jacareí and São José dos Campos, Brazil. Open to opportunities and collaborations.",
    navLabel: "Site pages",
    sections: "Pages",
    elsewhere: "Elsewhere",
    sourceCode: "Code for this site",
    resume: "Résumé",
    maps: "Maps of São José dos Campos, Poá and Jacareí:",
  },
  common: {
    skipToContent: "Skip to content",
    backToTop: "Back to top",
    error: "Something went wrong",
    errorText: "This page could not be loaded.",
    tryAgain: "Try again",
    notFound: "Page not found",
    notFoundText: "The address you visited doesn't exist (or doesn't anymore).",
    goHome: "Go home",
  },
};

export default en;
