// Arquivos em public/ usam caminhos relativos, como foto.jpg. URLs vazias ocultam os links.
const available = true;

export const site = "https://josehenriquepg.github.io/portfolio/";
export const languages = { "pt-BR": "pt.html", en: "en.html" };
export type Language = keyof typeof languages;

export type ProjectImage = { src: string; labels: Record<Language, string> };

const pt = {
  gallery: { open: "Ampliar imagem", close: "Fechar", prev: "Imagem anterior", next: "Próxima imagem" },
  language: "Idioma",
  profile: {
    file: "perfil.json",
    name: "nome",
    year: "anoNascimento",
    role: "cargo",
    focus: "foco",
    available: "disponivelParaTrabalho",
  },
  birthYear: 2003,
  focus: "Back-end",
  mainStack: ["Java", "Spring Boot", "PostgreSQL"],
  available: available,
  name: "Henrique Gomes",
  role: "Desenvolvedor de Software",
  status: available
    ? "Disponível para novos projetos e oportunidades"
    : "Indisponível para novas oportunidades",
  summary:
    "Meu foco é o back-end com Java e Spring Boot. Desenvolvo APIs e integrações que conectam sistemas de gestão e automatizam a validação de notas fiscais.",
  photo: "",
  resume: "Jose-Henrique-Dev-Curriculo.pdf",
  email: "josehenriquepgomes@gmail.com",
  github: "https://github.com/josehenriquepg",
  linkedin: "https://www.linkedin.com/in/josehenriquepg/",
  whatsapp: "",
  nav: {
    sobre: "Sobre",
    experiencia: "Experiência",
    projetos: "Projetos",
    stack: "Stack",
    contato: "Contato",
  },
  ui: {
    resume: "Currículo",
    projects: "Ver projetos",
    contact: "Entrar em contato",
    theme: "Alternar tema",
    menu: "Menu",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "E-mail",
    whatsapp: "WhatsApp",
    copy: "Copiar e-mail",
    copied: "E-mail copiado!",
    error: "Selecione o endereço e copie manualmente.",
    code: "Código no GitHub",
    demo: "Demo ao vivo",
    top: "Voltar ao início",
    rights: "Todos os direitos reservados.",
  },
  aboutTitle: "Sobre mim",
  about: [
    "Sou José Henrique Pereira Gomes, desenvolvedor de software com foco em back-end. Comecei como freelancer em 2022, criando APIs e integrando aplicações a bancos de dados. Hoje, trabalho principalmente com Java e Spring Boot.",
    "Também desenvolvo interfaces com JSF, PrimeFaces e React. Sou técnico em Informática e estudei Análise e Desenvolvimento de Sistemas na Universidade Cruzeiro do Sul.",
  ],
  stackTitle: "Stack tecnológica",
  stack: [
    {
      name: "Back-end & APIs",
      items: [
        "Java",
        "Java EE",
        "Spring Boot",
        "APIs REST",
        "Node.js",
        "Go",
        "NF-e / NFC-e",
        "XML",
      ],
    },
    {
      name: "Front-end",
      items: [
        "JSF",
        "PrimeFaces",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
      ],
    },
    {
      name: "Banco de Dados & Ferramentas",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Git", "Insomnia"],
    },
  ],
  experienceTitle: "Experiência profissional",
  experiences: [
    {
      role: "Programador",
      company: "Top Systems",
      period: "Ago de 2025 — atual",
      description:
        "Desenvolvo e mantenho módulos de um ERP legado em Java. Investigo falhas, implemento regras de negócio e integro APIs internas. Nos processos fiscais, trabalho com a estrutura e a validação de XML de NF-e e NFC-e. Priorizo correções com a liderança técnica para manter o sistema estável.",
      tags: ["Java EE", "JSF", "PrimeFaces", "PostgreSQL", "XML"],
    },
    {
      role: "Desenvolvedor back-end",
      company: "Freelance",
      period: "Set de 2022 — nov de 2025",
      description:
        "Desenvolvi e mantive APIs e integrações com bancos de dados para clientes em projetos remotos. Corrigi falhas e otimizei o desempenho dos sistemas conforme as necessidades de cada cliente.",
      tags: ["APIs", "Bancos de dados", "Otimização de desempenho"],
    },
  ],
  projectsTitle: "Projetos em destaque",
  projects: [
    {
      name: "Serviço de empréstimos",
      description:
        "Serviço em Go que aplica regras de elegibilidade para identificar quais modalidades de empréstimo estão disponíveis para uma pessoa.",
      tags: ["Go", "Regras de negócio"],
      image: "",
      code: "https://github.com/josehenriquepg/loans-service",
      demo: "",
    },
    {
      name: "Gestor financeiro",
      description:
        "Aplicação para importar extratos, acompanhar o orçamento mensal e reunir contas, cartões e investimentos. A interface em React consome uma API REST em Java com Spring Boot e PostgreSQL.",
      tags: ["Java 21", "Spring Boot 4", "PostgreSQL", "React", "TypeScript"],
      image: "",
      images: [
        { src: "financial-manager.png", labels: { "pt-BR": "Visão geral", en: "Overview" } },
        { src: "financial-manager-investimentos.png", labels: { "pt-BR": "Investimentos", en: "Investments" } },
        { src: "financial-manager-analise.png", labels: { "pt-BR": "Análise", en: "Analysis" } },
      ] satisfies ProjectImage[],
      code: "https://github.com/josehenriquepg/financial-manager",
      demo: "",
    },
    {
      name: "Cadastro de clientes",
      description:
        "Aplicação de terminal para manter uma lista de clientes entre sessões, sem depender de um servidor de banco de dados.",
      tags: ["Java", "Collections", "Java IO"],
      image: "",
      code: "https://github.com/josehenriquepg/sistema-de-cadastro",
      demo: "",
    },
  ],
  contactTitle: "Vamos conversar?",
  invite:
    "Tem uma vaga na sua equipe ou um projeto em mente? Entre em contato para conversarmos sobre os próximos passos.",
};

export type Portfolio = typeof pt;

const en: Portfolio = {
  ...pt,
  gallery: { open: "Enlarge image", close: "Close", prev: "Previous image", next: "Next image" },
  language: "Language",
  profile: {
    file: "profile.json",
    name: "name",
    year: "birthYear",
    role: "role",
    focus: "focus",
    available: "openToWork",
  },
  focus: "Backend",
  role: "Software Developer",
  status: available
    ? "Available for new projects and opportunities"
    : "Not currently available",
  summary:
    "I build backend services with Java and Spring Boot. My APIs connect business systems and automate electronic invoice validation.",
  resume: "Jose-Henrique-Dev-Resume.pdf",
  nav: {
    sobre: "About",
    experiencia: "Experience",
    projetos: "Projects",
    stack: "Stack",
    contato: "Contact",
  },
  ui: {
    ...pt.ui,
    resume: "Resume",
    projects: "View projects",
    contact: "Get in touch",
    theme: "Toggle theme",
    email: "Email",
    copy: "Copy email",
    copied: "Email copied!",
    error: "Select the address and copy it manually.",
    code: "View on GitHub",
    demo: "Live demo",
    top: "Back to top",
    rights: "All rights reserved.",
  },
  aboutTitle: "About me",
  about: [
    "I’m José Henrique Pereira Gomes, a software developer specializing in backend systems. I started freelancing in 2022, building APIs and connecting applications to databases. Today I work primarily with Java and Spring Boot.",
    "I also build user interfaces with JSF, PrimeFaces and React. I hold a technical diploma in Information Technology and studied Systems Analysis and Development at Universidade Cruzeiro do Sul.",
  ],
  stackTitle: "Tech stack",
  stack: [
    {
      name: "Backend & APIs",
      items: pt.stack[0].items.map((item) =>
        item === "APIs REST" ? "REST APIs" : item,
      ),
    },
    { ...pt.stack[1], name: "Frontend" },
    { ...pt.stack[2], name: "Databases & tools" },
  ],
  experienceTitle: "Work experience",
  experiences: [
    {
      ...pt.experiences[0],
      role: "Programmer",
      period: "Aug 2025 — Present",
      description:
        "I maintain and extend a legacy Java ERP system. I investigate bugs, implement business rules and integrate internal APIs. I also validate XML for Brazilian electronic invoices and receipts (NF-e and NFC-e) and work with the technical lead to prioritize fixes.",
    },
    {
      ...pt.experiences[1],
      role: "Backend Developer",
      period: "Sep 2022 — Nov 2025",
      description:
        "I built and maintained APIs and database integrations for remote clients. I fixed bugs and improved application performance based on each client’s needs.",
      tags: ["APIs", "Databases", "Performance optimization"],
    },
  ],
  projectsTitle: "Featured projects",
  projects: [
    {
      ...pt.projects[0],
      name: "Loan eligibility service",
      description:
        "A Go service that applies eligibility rules to determine which types of loans an applicant qualifies for.",
      tags: ["Go", "Business rules"],
    },
    {
      ...pt.projects[1],
      name: "Personal finance manager",
      description:
        "Import bank statements, track monthly budgets and manage accounts, cards and investments in one place. The React interface connects to a Java REST API built with Spring Boot and PostgreSQL.",
    },
    {
      ...pt.projects[2],
      name: "Customer registry",
      description:
        "A Java command-line application that stores customer records in local files between sessions, without a database server.",
    },
  ],
  contactTitle: "Let’s talk",
  invite:
    "Hiring for your team or planning a project? Get in touch to discuss how I can help.",
};

export const portfolios = { "pt-BR": pt, en };
