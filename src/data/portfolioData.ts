// Arquivos em public/ usam caminhos relativos, como foto.jpg. URLs vazias ocultam os links.
const available = true;

export const data = {
  "birthYear": 2003,
  "focus": "Back-end",
  "mainStack": ["Java", "Spring Boot", "PostgreSQL"],
  "available": available,
  "name": "Henrique Gomes",
  "role": "Desenvolvedor de Software",
  "status": available ? "Disponível para novos projetos e oportunidades" : "Indisponível para novas oportunidades",
  "summary": "Meu foco é o back-end com Java e Spring Boot. Desenvolvo APIs e integrações que conectam sistemas de gestão e automatizam a validação de notas fiscais.",
  "photo": "",
  "resume": "Jose-Henrique-Dev-Curriculo.pdf",
  "email": "josehenriquepgomes@gmail.com",
  "github": "https://github.com/josehenriquepg",
  "linkedin": "https://www.linkedin.com/in/josehenriquepg/",
  "whatsapp": "",
  "nav": {
    "sobre": "Sobre",
    "experiencia": "Experiência",
    "projetos": "Projetos",
    "stack": "Stack",
    "contato": "Contato"
  },
  "ui": {
    "resume": "Currículo",
    "projects": "Ver projetos",
    "contact": "Entrar em contato",
    "theme": "Alternar tema",
    "menu": "Menu",
    "github": "GitHub",
    "linkedin": "LinkedIn",
    "email": "E-mail",
    "whatsapp": "WhatsApp",
    "copy": "Copiar e-mail",
    "copied": "E-mail copiado!",
    "error": "Selecione o endereço e copie manualmente.",
    "code": "Código no GitHub",
    "demo": "Demo ao vivo",
    "top": "Voltar ao início",
    "rights": "Todos os direitos reservados."
  },
  "aboutTitle": "Sobre mim",
  "about": [
    "Sou José Henrique Pereira Gomes, desenvolvedor de software com foco em back-end. Comecei como freelancer em 2022, criando APIs e integrando aplicações a bancos de dados. Hoje, trabalho principalmente com Java e Spring Boot.",
    "Também desenvolvo interfaces com JSF, PrimeFaces e React. Sou técnico em Informática e estudei Análise e Desenvolvimento de Sistemas na Universidade Cruzeiro do Sul."
  ],
  "stackTitle": "Stack tecnológica",
  "stack": [
    {
      "name": "Back-end & APIs",
      "items": [
        "Java",
        "Java EE",
        "Spring Boot",
        "APIs REST",
        "Node.js",
        "Go",
        "NF-e / NFC-e",
        "XML"
      ]
    },
    {
      "name": "Front-end",
      "items": [
        "JSF",
        "PrimeFaces",
        "React",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS"
      ]
    },
    {
      "name": "Banco de Dados & Ferramentas",
      "items": [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Git",
        "Insomnia"
      ]
    }
  ],
  "experienceTitle": "Experiência profissional",
  "experiences": [
    {
      "role": "Programador",
      "company": "Top Systems",
      "period": "Ago de 2025 — atual",
      "description": "Desenvolvo e mantenho módulos de um ERP legado em Java. Investigo falhas, implemento regras de negócio e integro APIs internas. Nos processos fiscais, trabalho com a estrutura e a validação de XML de NF-e e NFC-e. Priorizo correções com a liderança técnica para manter o sistema estável.",
      "tags": [
        "Java EE",
        "JSF",
        "PrimeFaces",
        "PostgreSQL",
        "XML"
      ]
    },
    {
      "role": "Desenvolvedor back-end",
      "company": "Freelance",
      "period": "Set de 2022 — nov de 2025",
      "description": "Desenvolvi e mantive APIs e integrações com bancos de dados para clientes em projetos remotos. Corrigi falhas e otimizei o desempenho dos sistemas conforme as necessidades de cada cliente.",
      "tags": [
        "APIs",
        "Bancos de dados",
        "Otimização de desempenho"
      ]
    }
  ],
  "projectsTitle": "Projetos em destaque",
  "projects": [
    {
      "name": "Serviço de empréstimos",
      "description": "Serviço em Go que aplica regras de elegibilidade para identificar quais modalidades de empréstimo estão disponíveis para uma pessoa.",
      "tags": [
        "Go",
        "Regras de negócio"
      ],
      "image": "",
      "code": "https://github.com/josehenriquepg/loans-service",
      "demo": ""
    },
    {
      "name": "Gestor financeiro",
      "description": "Aplicação para importar extratos, acompanhar o orçamento mensal e reunir contas, cartões e investimentos. A interface em React consome uma API REST em Java com Spring Boot e PostgreSQL.",
      "tags": ["Java 21", "Spring Boot 4", "PostgreSQL", "React", "TypeScript"],
      "image": "",
      "code": "https://github.com/josehenriquepg/financial-manager",
      "demo": ""
    },
    {
      "name": "Cadastro de clientes",
      "description": "Aplicação de terminal para manter uma lista de clientes entre sessões, sem depender de um servidor de banco de dados.",
      "tags": [
        "Java",
        "Collections",
        "Java IO"
      ],
      "image": "",
      "code": "https://github.com/josehenriquepg/sistema-de-cadastro",
      "demo": ""
    }
  ],
  "contactTitle": "Vamos conversar?",
  "invite": "Tem uma vaga na sua equipe ou um projeto em mente? Entre em contato para conversarmos sobre os próximos passos."
};
