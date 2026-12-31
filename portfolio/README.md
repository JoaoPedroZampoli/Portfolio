# Portfólio — João Pedro Zampoli

Site pessoal bilíngue (pt-BR / en), com projetos, trajetória e blog.

## Stack

- [Next.js 16](https://nextjs.org/docs) — App Router, React 19, rotas estáticas
- CSS puro em `styles/`, sem biblioteca de componentes nem de animação
- [next-themes](https://github.com/pacocoursey/next-themes) para tema claro/escuro
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) + gray-matter para o blog

## Desenvolvimento

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # build de produção
npm run typecheck  # tsc --noEmit
npm run lint       # eslint --fix
```

## Estrutura

```
app/
  [locale]/            todas as páginas, prefixadas pelo idioma
    layout.tsx         layout raiz (define <html lang>), metadata e OpenGraph
    page.tsx           home
    about/  projects/  blog/  contact/
  robots.ts  sitemap.ts
components/            componentes de UI, todos reutilizáveis entre as páginas
config/                site.ts (links, e-mail, navegação) e fonts.ts
content/blog/{pt,en}/  posts em MDX, um arquivo por post e por idioma
data/                  conteúdo estruturado: projects, experience, doodles
i18n/                  locales, dicionários de interface e helper de tipos
lib/                   leitura dos posts (blog.ts) e rotas por idioma (navigation.ts)
proxy.ts               detecta o idioma e redireciona / → /pt ou /en
```

### Idiomas

Os textos de interface ficam em `i18n/dictionaries/{pt,en}.ts`. O dicionário `pt`
é a fonte da verdade do formato: o TypeScript exige que `en` tenha exatamente as
mesmas chaves.

Já o conteúdo (projetos, trajetória, habilidades) mora em `data/` com os dois
idiomas lado a lado:

```ts
role: { pt: "Coordenei o time de desenvolvimento", en: "I led the development team" }
```

A escolha do usuário é gravada no cookie `NEXT_LOCALE` e respeitada pelo
proxy nas visitas seguintes.

### Estilos

```
styles/
  tokens.css    cores e medidas; `light-dark()` guarda o valor de cada tema
  globals.css   base, navegação, rodapé, fundos de mapa
  home.css  projects.css  about.css  blog.css  contact.css
  motion.css    entrada dos títulos e dos textos
```

As animações de entrada só valem quando o `<html>` tem a classe `motion`, posta
antes da primeira pintura por `components/motion-root.tsx`, e só para quem não
pediu menos movimento no sistema. Sem JavaScript, tudo aparece parado e visível.

### Adicionar um projeto

Acrescente uma entrada em `data/projects.ts`, com a capa em
`public/projectimages/`. Para aparecer na home, use `featured: "large"` (com
abas, pede `screens`) ou `featured: "medium"`.

### Desenhos da página Sobre

Cada desenho é uma imagem em `public/desenhos/` com 8 quadros lado a lado. A
posição e o ritmo ficam em `data/doodles.ts` (em volta do texto) e em
`data/experience.ts` (um por item da trajetória). Só aparecem a partir de 1200px.

Ao entrar na tela, a lousa é riscada traço a traço, seguindo `data/strokes.json`.
Depois de trocar um desenho ou o título de uma das lousas, gere os traços de novo:

```bash
node scripts/trace-doodles.mjs
```

### Mapas

Os fundos são ruas reais de São José dos Campos, Poá e Jacareí, desenhadas a
partir do [OpenStreetMap](https://www.openstreetmap.org/copyright). A licença
(ODbL) pede o crédito, que está no rodapé: não remova.

### Adicionar um post

Crie `content/blog/pt/meu-post.mdx` (e/ou `content/blog/en/...`) com frontmatter:

```mdx
---
title: "Título do post"
summary: "Uma ou duas frases que aparecem na listagem."
date: "2026-03-10"
tags: ["tag-um", "tag-dois"]
cover: "/blog/meu-post.jpg"
coverAlt: "O que aparece na foto"
---

Conteúdo em Markdown/MDX.
```

A capa é opcional: coloque a foto em `public/blog/`, de preferência em 16:9 e com
1760px de largura (outras proporções são cortadas pelo centro). Ela aparece na
listagem, no topo do post e no cartão de compartilhamento. Sem `cover`, o site
mostra um mapa no lugar.

O tempo de leitura é calculado automaticamente. Use `draft: true` para manter o
post visível em desenvolvimento e escondido em produção. Posts só existem no
idioma em que o arquivo existe — não há fallback entre idiomas.

## Deploy

O projeto é estático exceto pelo proxy de idioma, e roda em qualquer
plataforma com suporte a Next.js. Antes de publicar, ajuste `siteConfig.url` em
`config/site.ts` para o domínio real — ele alimenta o sitemap, o `robots.txt` e as
URLs de OpenGraph.
