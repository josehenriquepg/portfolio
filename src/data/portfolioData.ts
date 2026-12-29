// Arquivos em public/ usam caminhos relativos, como foto.jpg. URLs vazias ocultam os links.
const available = true;

export const site = "https://josehenriquepg.github.io/portfolio/";
export const languages = { "pt-BR": "pt.html", en: "en.html" };
export type Language = keyof typeof languages;

export type ProjectImage = { src: string; labels: Record<Language, string> };

const pt = {
  reading: { home: "Início", scroll: "Rolagem da página", copy: "Copiar JSON", copied: "JSON copiado!", error: "Não foi possível copiar o JSON." },
  technical: { button: "Detalhes técnicos", architecture: "Arquitetura e fluxo", decisions: "Decisões técnicas", challenges: "Desafios e soluções" },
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
      details: {
        architecture: "A rota /customer-loans recebe JSON. O handler em Go decodifica os dados em CustomerRequest e chama getAvailableLoans, que devolve as modalidades e suas taxas.",
        decisions: "Separar a elegibilidade do HTTP permite verificar as regras sem iniciar o servidor. As structs definem os campos de entrada e saída.",
        challenges: "As faixas de renda se sobrepõem. Com renda de R$ 5.000, uma pessoa de 29 anos de SP atende às três regras. Cada modalidade é avaliada separadamente para preservar todas as opções.",
      },
      description:
        "Serviço em Go que aplica regras de elegibilidade para identificar quais modalidades de empréstimo estão disponíveis para uma pessoa.",
      tags: ["Go", "Regras de negócio"],
      image: "",
      code: "https://github.com/josehenriquepg/loans-service",
      demo: "",
    },
    {
      name: "Gestor financeiro",
      details: {
        architecture: "A interface em React e TypeScript envia o extrato para uma API REST em Java 21 e Spring Boot. O usuário revisa os lançamentos antes de confirmar a gravação no PostgreSQL.",
        decisions: "A importação separa a leitura do arquivo da atualização do saldo. Essa divisão permite revisar categorias, duplicatas e transferências entre contas próprias sem alterar os dados da conta.",
        challenges: "Os bancos exportam arquivos CSV com formatos diferentes. O leitor aceita UTF-8 e Windows-1252 e reconhece vírgula, ponto e vírgula ou tabulação como separador.",
      },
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
      name: "Sistema de Gestão para Petshop (Full-Stack)",
      details: {
        architecture: "Uma SPA em React, TypeScript e Tailwind CSS consome a API REST em Java 21 e Spring Boot 4. O PostgreSQL armazena os cadastros e a agenda, com migrações versionadas pelo Flyway.",
        decisions: "A autenticação stateless usa JWT HS256, senhas com hash PBKDF2 e perfis ADMIN e ATENDENTE. Logout e troca de senha revogam tokens. O agendamento preserva preço e duração históricos e a API retorna erros em application/problem+json (RFC 7807).",
        challenges: "Para evitar reservas simultâneas acima da capacidade, uma transação bloqueia a linha de controle da agenda no PostgreSQL. A verificação de intervalos e a gravação ocorrem sob o mesmo bloqueio, inclusive com várias instâncias da API.",
      },
      description: "Sistema web para gestão de tutores, pets e serviços, com agenda que controla a capacidade simultânea e dashboard de operação diária.",
      tags: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Spring Security (JWT)", "React", "TypeScript", "Tailwind CSS"],
      image: "",
      images: [
        { src: "petshop-dashboard.png", labels: { "pt-BR": "Dashboard", en: "Dashboard" } },
        { src: "petshop-tutores.png", labels: { "pt-BR": "Tutores", en: "Owners" } },
        { src: "petshop-pets.png", labels: { "pt-BR": "Pets", en: "Pets" } },
      ] satisfies ProjectImage[],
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
  reading: { home: "Home", scroll: "Page scroll", copy: "Copy JSON", copied: "JSON copied!", error: "Could not copy JSON." },
  technical: { button: "Technical details", architecture: "Architecture and flow", decisions: "Technical decisions", challenges: "Challenges and solutions" },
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
      details: {
        architecture: "The /customer-loans endpoint accepts JSON. The Go handler decodes it into CustomerRequest and calls getAvailableLoans to determine loan types and interest rates.",
        decisions: "Keeping eligibility logic separate from HTTP makes it possible to check the rules without starting a server. Go structs define the request and response fields.",
        challenges: "Income brackets overlap. A 29-year-old applicant from São Paulo earning R$5,000 qualifies for all three loan types. The function checks each type independently so the response includes every match.",
      },
      name: "Loan eligibility service",
      description:
        "A Go service that applies eligibility rules to determine which types of loans an applicant qualifies for.",
      tags: ["Go", "Business rules"],
    },
    {
      ...pt.projects[1],
      details: {
        architecture: "The React and TypeScript interface sends a statement to a REST API built with Java 21 and Spring Boot. Users review transactions before saving them to PostgreSQL.",
        decisions: "Parsing a statement and updating account balances are separate steps. Users can check categories, duplicates and transfers between their own accounts without changing the balance.",
        challenges: "Banks export CSV files in different formats. The parser supports UTF-8 and Windows-1252, with commas, semicolons or tabs as delimiters.",
      },
      name: "Personal finance manager",
      description:
        "Import bank statements, track monthly budgets and manage accounts, cards and investments in one place. The React interface connects to a Java REST API built with Spring Boot and PostgreSQL.",
    },
    {
      ...pt.projects[2],
      name: "Petshop Management System (Full-Stack)",
      details: {
        architecture: "A React, TypeScript and Tailwind CSS SPA consumes a Java 21 and Spring Boot 4 REST API. PostgreSQL stores records and appointments, with versioned Flyway migrations.",
        decisions: "Stateless authentication uses HS256 JWTs, PBKDF2 password hashes and ADMIN and ATENDENTE roles. Logout and password changes revoke tokens. Appointments retain historical prices and durations, and API errors use application/problem+json (RFC 7807).",
        challenges: "A transaction locks the schedule control row in PostgreSQL to prevent concurrent bookings from exceeding capacity. Interval checks and writes share the same lock across API instances.",
      },
      description: "A web application for managing pet owners, pets and services, with capacity-aware scheduling and a daily operations dashboard.",
    },
  ],
  contactTitle: "Let’s talk",
  invite:
    "Hiring for your team or planning a project? Get in touch to discuss how I can help.",
};

export const portfolios = { "pt-BR": pt, en };
