import type { Locale } from "@/i18n/config";
import type { Project, ProjectCategory } from "@/types";

export const projects: Project[] = [
  {
    slug: "vapt",
    name: "VApt",
    role: {
      pt: "Coordenei o time de desenvolvimento por dois anos e conduzi a reformulação do web app.",
      en: "I led the development team for two years and drove the rewrite of the web app.",
    },
    description: {
      pt: "Plataforma do CodeLab que mostra a passageiros com deficiência o que esperar de cada linha de ônibus metropolitana. Os dados vêm da EMTU, hoje ARTESP, parceira do projeto.",
      en: "A CodeLab platform that shows passengers with disabilities what to expect from each intercity bus line. The data comes from EMTU, now ARTESP, a partner in the project.",
    },
    summary: {
      pt: "Plataforma do CodeLab que mostra a passageiros com deficiência o que esperar de cada linha de ônibus metropolitana.",
      en: "A CodeLab platform that shows passengers with disabilities what to expect from each intercity bus line.",
    },
    category: "web",
    period: { pt: "2024 a 2026", en: "2024 to 2026" },
    tech: "Vue.js, Nuxt, Vuetify, TypeScript, PostgreSQL, Docker",
    featured: "large",
    cover: {
      src: "/projectimages/VAptBusca.webp",
      alt: {
        pt: "Página inicial do VApt, com a busca de rota ao lado de um mapa",
        en: "VApt home page in Portuguese, with a route search next to a map",
      },
      position: "0 50%",
    },
    screens: [
      {
        src: "/projectimages/VAptBusca.webp",
        alt: {
          pt: "Formulário de busca de rota com origem, destino, horário e código CID, ao lado de um mapa",
          en: "Route search form with origin, destination, time and disability code, next to a map",
        },
        position: "0 50%",
        label: { pt: "Busca", en: "Search" },
      },
      {
        src: "/projectimages/VAptRota.webp",
        alt: {
          pt: "Rota de ônibus entre Jacareí e São José dos Campos, com horários, paradas e mapa",
          en: "Bus route between Jacareí and São José dos Campos, with timetable, stops and map",
        },
        label: { pt: "Rota e paradas", en: "Route and stops" },
      },
    ],
    links: {
      live: {
        href: "https://www.codelab-unifesp.org/projetos",
        label: { pt: "Conhecer o VApt", en: "Read about VApt" },
      },
      repo: "https://github.com/UnifespCodeLab/emtu-web",
    },
  },
  {
    slug: "memneo",
    name: "Memneo",
    role: {
      pt: "Modelei os dados em MongoDB e desenhei a API que serve o front em React.",
      en: "I modelled the data in MongoDB and designed the API behind the React front end.",
    },
    description: {
      pt: "Plataforma de estudo por flashcards em que cada pessoa cria, edita e compartilha seus baralhos. Nasceu na disciplina de Banco de Dados.",
      en: "A flashcard study platform where people create, edit and share their own decks. It started in a databases course.",
    },
    summary: {
      pt: "Plataforma de estudo por flashcards em que cada pessoa cria, edita e compartilha seus baralhos.",
      en: "A flashcard study platform where people create, edit and share their own decks.",
    },
    category: "web",
    period: "2025",
    tech: "React, TypeScript, Node.js, MongoDB",
    featured: "large",
    cover: {
      src: "/projectimages/Memneo3.webp",
      alt: {
        pt: "Painel do Memneo, com cartões criados, sequência e decks recentes",
        en: "Memneo dashboard in Portuguese, with cards created, streak and recent decks",
      },
    },
    screens: [
      {
        src: "/projectimages/Memneo3.webp",
        alt: {
          pt: "Painel do Memneo com cartões criados, sequência e decks recentes",
          en: "Memneo dashboard with cards created, streak and recent decks",
        },
        label: { pt: "Painel", en: "Dashboard" },
      },
      {
        src: "/projectimages/Memneo4.webp",
        alt: {
          pt: "Pergunta de múltipla escolha em uma sessão de estudo",
          en: "Multiple-choice question in a study session",
        },
        label: { pt: "Estudo", en: "Study" },
      },
      {
        src: "/projectimages/Memneo1.webp",
        alt: { pt: "Página inicial do Memneo", en: "Memneo home page" },
        label: { pt: "Início", en: "Home" },
      },
    ],
    links: {
      live: {
        href: "https://memneo.vercel.app",
        label: { pt: "Abrir o Memneo", en: "Open Memneo" },
      },
      repo: "https://github.com/JoaoPedroZampoli/Memneo",
    },
  },
  {
    slug: "fake-news-analyzer",
    name: "Fake News Analyzer",
    nameLang: "en",
    role: {
      pt: "O SVM, um modelo clássico, acertou 96% das notícias e ficou lado a lado com o BERT.",
      en: "SVM, a classical model, got 96% of the articles right and matched BERT.",
    },
    description: {
      pt: "Classificador de notícias verdadeiras e falsas, publicado como app. Trabalho final de Inteligência Artificial, em dupla com Luiza de Souza Ferreira.",
      en: "A classifier for real and fake news, published as an app. Final project for an Artificial Intelligence course, in a pair with Luiza de Souza Ferreira.",
    },
    summary: {
      pt: "Classificador de notícias verdadeiras e falsas, publicado como app. Em dupla com Luiza de Souza Ferreira.",
      en: "A classifier for real and fake news, published as an app. Built in a pair with Luiza de Souza Ferreira.",
    },
    category: "data",
    period: "2025",
    tech: "Python, scikit-learn, Transformers, Streamlit",
    featured: "medium",
    cover: {
      src: "/projectimages/FakeNewsAnalyzerCapa.webp",
      alt: {
        pt: "Capa da apresentação do trabalho: Detecção de Fake News com NLP, Inteligência Artificial, 2025.1",
        en: "Cover of the project presentation, in Portuguese: Fake News Detection with NLP, Artificial Intelligence, 2025",
      },
      slide: true,
    },
    links: {
      live: {
        href: "https://fake-news-analyzer.streamlit.app/",
        label: { pt: "Testar o app", en: "Try the app" },
      },
      repo: "https://github.com/JoaoPedroZampoli/Fake-News-Analyzer",
    },
  },
  {
    slug: "kerana",
    name: "Kerana: Firehose Origins",
    nameLang: "en",
    role: {
      pt: "Participei do game design e fiz parte da interface e dos diálogos.",
      en: "I worked on the game design and built part of the interface and the dialogue.",
    },
    description: {
      pt: "Protótipo de RPG 2D em que uma jovem onça vai atrás do vilão que destruiu sua vila. Feito na eletiva de Desenvolvimento de Games.",
      en: "A 2D RPG prototype about a young jaguar chasing the villain who destroyed her village. Made in a Game Development elective.",
    },
    summary: {
      pt: "Protótipo de RPG 2D em que uma jovem onça vai atrás do vilão que destruiu sua vila.",
      en: "A 2D RPG prototype about a young jaguar chasing the villain who destroyed her village.",
    },
    category: "games",
    period: "2024",
    tech: "Unity, C#",
    featured: "medium",
    cover: {
      src: "/projectimages/Kerana1.webp",
      alt: {
        pt: "Tela de abertura do jogo: uma onça com uma lança, de costas, diante de montanhas ao pôr do sol",
        en: "Title screen of the game: a jaguar holding a spear, seen from behind, facing mountains at sunset",
      },
    },
    links: {
      live: {
        href: "https://kerana-abaete.itch.io/firehose-kerana-origins",
        label: { pt: "Jogar no itch.io", en: "Play on itch.io" },
      },
      repo: "https://github.com/JoaoPedroZampoli/ProjetoDG-Unifesp",
    },
  },
  {
    slug: "compilador-c-minus",
    name: { pt: "Compilador C-", en: "C- compiler" },
    role: {
      pt: "O trabalho que mais me ensinou sobre como uma linguagem funciona por baixo.",
      en: "The project that taught me the most about how a language works underneath.",
    },
    description: {
      pt: "Análise léxica, sintática e semântica, com tabela de símbolos própria. A imagem é a árvore que ele gera para um programa que calcula o MDC.",
      en: "Lexical, syntactic and semantic analysis, with its own symbol table. The image is the tree it generates for a program that finds the greatest common divisor.",
    },
    category: "systems",
    period: "2025",
    tech: "C, Flex, Bison, Graphviz",
    cover: {
      src: "/projectimages/Compilador1.webp",
      alt: {
        pt: "Árvore sintática gerada pelo compilador, com as funções gcd e main no topo",
        en: "Syntax tree generated by the compiler, with the gcd and main functions at the top",
      },
    },
    links: {
      repo: "https://github.com/JoaoPedroZampoli/Trabalho-Comp-Unifesp",
    },
  },
  {
    slug: "ux-nautilus",
    name: "Nautilus",
    role: {
      pt: "Pesquisa e protótipo de uma interface que traduz os sons de um jogo em sinais visuais.",
      en: "Research and prototype of an interface that turns the sounds of a game into visual cues.",
    },
    description: {
      pt: "Pensado para jogadores surdos ou com deficiência auditiva. Em grupo de cinco, na disciplina de Interação Humano-Computador.",
      en: "Designed for deaf and hard-of-hearing players. Made by a group of five in a Human-Computer Interaction course.",
    },
    category: "web",
    period: "2025",
    tech: {
      pt: "Pesquisa com usuários, prototipagem, HTML e CSS",
      en: "User research, prototyping, HTML and CSS",
    },
    cover: {
      src: "/projectimages/Nautilus1.webp",
      alt: {
        pt: "Minimapa do Nautilus: o som de um carro se espalha pelas ruas e um sinal azul mostra ao jogador de que lado ele vem",
        en: "Nautilus minimap: the sound of a car spreads through the streets and a blue cue shows the player which side it comes from",
      },
    },
    links: {
      live: {
        href: "https://joaopedrozampoli.github.io/UX-Nautilus/",
        label: { pt: "Ver a pesquisa", en: "See the research" },
      },
      repo: "https://github.com/JoaoPedroZampoli/UX-Nautilus",
    },
  },
  {
    slug: "computacao-grafica",
    name: { pt: "Computação Gráfica", en: "Computer Graphics" },
    role: {
      pt: "Transformações, projeções, iluminação e rasterização direto no navegador.",
      en: "Transformations, projections, lighting and rasterisation, right in the browser.",
    },
    description: {
      pt: "Exercícios da disciplina e o trabalho final, um jogo de corrida em 3D chamado Hello Run.",
      en: "Course exercises and the final project, a 3D running game called Hello Run.",
    },
    category: "systems",
    period: "2025",
    tech: "JavaScript, WebGL, Canvas",
    cover: {
      src: "/projectimages/HelloRunCapa.webp",
      alt: {
        pt: "Cena do Hello Run, com um personagem correndo em uma pista",
        en: "Scene from Hello Run, with a character running down a track",
      },
    },
    links: { repo: "https://github.com/JoaoPedroZampoli/Trabalho-CG-Unifesp" },
  },
  {
    slug: "gato-o-jogo",
    name: "Gato, o jogo",
    nameLang: "pt-BR",
    role: {
      pt: "Um jogo de plataforma 2D feito em cerca de um mês.",
      en: "A 2D platformer made in about a month.",
    },
    description: {
      pt: "Você é um gato à procura do próprio sachê. Criado no curso de Unity do CEGI-Unifesp.",
      en: "You are a cat looking for its food pouch. Made in the CEGI-Unifesp Unity course.",
    },
    category: "games",
    period: "2023",
    tech: "Unity, C#",
    cover: {
      src: "/projectimages/Gato1.webp",
      alt: {
        pt: "O gato do jogo, em pixel art",
        en: "The cat from the game, in pixel art",
      },
    },
    links: { repo: "https://github.com/JoaoPedroZampoli/ProjetoCEGI" },
  },
];

export const projectCategories: {
  id: ProjectCategory;
  label: Record<Locale, string>;
}[] = [
  { id: "web", label: { pt: "Web", en: "Web" } },
  { id: "games", label: { pt: "Jogos", en: "Games" } },
  { id: "data", label: { pt: "IA e dados", en: "AI and data" } },
  { id: "systems", label: { pt: "Sistemas", en: "Systems" } },
];
