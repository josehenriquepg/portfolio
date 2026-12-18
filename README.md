[🇧🇷 Português](#-português) | [🇺🇸 English](#-english)

# Henrique Gomes · Portfolio

## 🇧🇷 Português

[Ver portfólio](https://josehenriquepg.github.io/portfolio/pt.html) · [Baixar currículo](public/Jose-Henrique-Dev-Curriculo.pdf)

### Visão geral

O portfólio de Henrique Gomes reúne experiência profissional, competências e projetos de desenvolvimento de software com foco em back-end. Recrutadores podem consultar a trajetória e baixar o currículo em uma única página. Equipes técnicas podem explorar a arquitetura de cada projeto e acessar o código-fonte diretamente pelos cards.

### Funcionalidades

- Seleção de português ou inglês, com detecção inicial do idioma do navegador e download do currículo correspondente.
- Navegação responsiva, indicação da seção ativa e animações que respeitam a preferência por movimento reduzido.
- Temas claro e escuro. O navegador salva as preferências de tema e idioma em `localStorage`.
- Modais com fluxo da aplicação, decisões técnicas, desafios e soluções de cada projeto.
- Galeria do Gestor Financeiro com gestos de deslizar, controles de teclado e visualização ampliada.
- Links para GitHub e LinkedIn e botão para copiar o e-mail.

### Tecnologias e arquitetura

O site é estático e usa React 19, TypeScript, Vite 8 e Tailwind CSS 4. Os ícones vêm do Lucide React e a fonte Inter é servida localmente via Fontsource. A aplicação dispensa servidor de API e banco de dados.

- [src/data/portfolioData.ts](src/data/portfolioData.ts) centraliza os textos, as traduções, os links e os dados dos projetos.
- [src/App.tsx](src/App.tsx) organiza as seções e os modais. [ProfileCard](src/ProfileCard.tsx) exibe o perfil em JSON e [ProjectGallery](src/ProjectGallery.tsx) controla as imagens.
- [vite.config.ts](vite.config.ts) pré-renderiza o HTML e gera metadados de SEO, Open Graph e dados estruturados. [src/main.tsx](src/main.tsx) ativa a interatividade no navegador com `hydrateRoot`.
- [public/](public/) contém os dois currículos em PDF, as imagens, o favicon e o sitemap. Os PDFs são independentes dos textos da página.

### Como executar localmente

Use Git, Node.js 24 e npm. Essa versão do Node.js também é usada no GitHub Actions. Nenhuma variável de ambiente ou arquivo `.env` é necessário.

```sh
git clone https://github.com/josehenriquepg/portfolio.git
cd portfolio
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite, normalmente [localhost:5173](http://localhost:5173/). Para testar cada idioma diretamente, acesse [pt.html](http://localhost:5173/pt.html) ou [en.html](http://localhost:5173/en.html).

### Build e publicação

```sh
npm run build
npm run preview
```

O build verifica os tipos com TypeScript e gera o site em `dist/`. O segundo comando serve essa versão para revisão local. A cada push na branch `main`, o [GitHub Actions](.github/workflows/pages.yml) executa o build e publica o resultado no GitHub Pages.

[Voltar ao topo](#top)

---

## 🇺🇸 English

[View portfolio](https://josehenriquepg.github.io/portfolio/en.html) · [Download resume](public/Jose-Henrique-Dev-Resume.pdf)

### Overview

Henrique Gomes’s portfolio brings together his work experience, skills and software projects, with a focus on backend development. Recruiters can review his background and download his resume from a single page. Engineering teams can explore each project’s architecture and open its source code directly from the project card.

### Features

- English and Brazilian Portuguese language selection, with initial browser language detection and a matching resume download.
- Responsive navigation, active section highlighting and animations that respect reduced motion preferences.
- Light and dark themes. The browser saves theme and language preferences in `localStorage`.
- Project dialogs covering application flow, technical decisions, challenges and solutions.
- A personal finance manager gallery with swipe gestures, keyboard controls and an enlarged view.
- GitHub and LinkedIn links and a button to copy the email address.

### Technology and architecture

This static site uses React 19, TypeScript, Vite 8 and Tailwind CSS 4. Lucide React provides the icons, and Fontsource supplies the locally hosted Inter font. The site requires no API server or database.

- [src/data/portfolioData.ts](src/data/portfolioData.ts) centralizes copy, translations, links and project data.
- [src/App.tsx](src/App.tsx) organizes the sections and dialogs. [ProfileCard](src/ProfileCard.tsx) displays the profile as JSON, and [ProjectGallery](src/ProjectGallery.tsx) handles image navigation.
- [vite.config.ts](vite.config.ts) pre-renders HTML and generates SEO metadata, Open Graph tags and structured data. [src/main.tsx](src/main.tsx) adds browser interactivity with `hydrateRoot`.
- [public/](public/) contains both resume PDFs, images, the favicon and the sitemap. The PDFs are maintained separately from the page content.

### Run locally

Use Git, Node.js 24 and npm. GitHub Actions uses the same Node.js version. No environment variables or `.env` file are required.

```sh
git clone https://github.com/josehenriquepg/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open the URL printed by Vite, usually [localhost:5173](http://localhost:5173/). To test each language directly, open [en.html](http://localhost:5173/en.html) or [pt.html](http://localhost:5173/pt.html).

### Build and deployment

```sh
npm run build
npm run preview
```

The build runs TypeScript checks and generates the site in `dist/`. The second command serves that build for local review. On each push to `main`, [GitHub Actions](.github/workflows/pages.yml) builds the site and deploys it to GitHub Pages.

[Back to top](#top)
