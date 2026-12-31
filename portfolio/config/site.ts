export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  /** Usado em metadata e em URLs absolutas de OpenGraph. */
  url: "https://joaopedrozampoli.vercel.app",
  author: "João Pedro da Silva Zampoli",
  shortName: "João Pedro Zampoli",
  email: "joaopedro.zampoli@gmail.com",
  /** Para os dados estruturados. O texto da página de contato fica no dicionário. */
  address: {
    locality: "São José dos Campos",
    region: "SP",
    country: "BR",
  },
  /** A ordem aqui define a ordem no menu e no rodapé. */
  navItems: [
    { key: "home", href: "" },
    { key: "projects", href: "/projects" },
    { key: "blog", href: "/blog" },
    { key: "about", href: "/about" },
    { key: "contact", href: "/contact" },
  ] as const,
  links: {
    github: "https://github.com/JoaoPedroZampoli",
    repo: "https://github.com/JoaoPedroZampoli/Portfolio",
    linkedin: "https://www.linkedin.com/in/joaopedrozampoli/",
    lattes: "http://lattes.cnpq.br/2122344284482660",
  },
  /**
   * Código da verificação do Google Search Console (método "Tag HTML"): só o
   * valor do `content` da meta tag que o Search Console mostra. Não é segredo —
   * vai no HTML de toda página. Vazio, a tag não é gerada.
   */
  googleSiteVerification: "I6GS6G0ZDTvOUm5-iGJXjJEIe7pVJWlS102hPbzb2AA",
  /**
   * Liga os links do currículo (herói e rodapé). Os PDFs de `public/resume`
   * são a versão para a web, sem telefone. Desligar só tira os links: os
   * arquivos continuam acessíveis por quem tiver a URL direta.
   */
  showResume: true,
  resume: {
    pt: "/resume/Curriculo - Online Version - JoaoPedroZampoli.pdf",
    en: "/resume/Resume - Online Version - JoaoPedroZampoli.pdf",
  },
};
