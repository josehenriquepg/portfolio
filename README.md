# Henrique Gomes · Desenvolvedor de Software

Meu portfólio reúne experiências profissionais, projetos e tecnologias com foco em desenvolvimento back-end, Java, Spring Boot e integração de sistemas.

[Portfólio no GitHub Pages](https://josehenriquepg.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/josehenriquepg/) · [GitHub](https://github.com/josehenriquepg)

## Sobre o site

A página foi construída com React 19, TypeScript, Vite 8 e Tailwind CSS 4. Usa ícones do Lucide React e a fonte Inter hospedada localmente.

- Cartão de apresentação em formato JSON ou foto de perfil.
- Linha do tempo profissional e projetos com links para o código.
- Layout responsivo e temas claro e escuro com preferência salva no navegador.
- Download do currículo e botão para copiar o e-mail.

## Executar localmente

Use Node.js 22.12 ou superior e npm. Na raiz do repositório, execute

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite, normalmente [localhost:5173](http://localhost:5173/).

## Personalizar

Os dados do portfólio ficam em [src/data/portfolioData.ts](src/data/portfolioData.ts).

| O que atualizar | Onde editar |
| --- | --- |
| Apresentação | `name`, `role`, `summary` e `about` |
| Cartão de perfil | `birthYear`, `focus`, `mainStack` e a constante `available` |
| Tecnologias e trajetória | `stack` e `experiences` |
| Projetos | `projects`, incluindo `image`, `code` e `demo` |
| Contato | `email`, `github`, `linkedin` e `whatsapp`. Links vazios ficam ocultos. |
| Foto | Adicione `public/foto.jpg` e defina `photo` como `"foto.jpg"`. Deixe o campo vazio para exibir o cartão JSON. |
| Currículo | Substitua [public/Jose-Henrique-Dev-Curriculo.pdf](public/Jose-Henrique-Dev-Curriculo.pdf). Se mudar o nome do arquivo, atualize `resume`. |

A versão em inglês usa [public/Jose-Henrique-Dev-Resume.pdf](public/Jose-Henrique-Dev-Resume.pdf). Atualize os dois PDFs separadamente. As cores e os estilos ficam em [src/style.css](src/style.css), e o ícone da aba fica em [public/favicon.svg](public/favicon.svg).

## Idiomas e compartilhamento

A página inicial usa a preferência salva no navegador e, na primeira visita, o idioma do navegador. O padrão é português para idiomas sem tradução. Para compartilhar uma versão específica, use `pt.html` ou `en.html`. O seletor mantém a seção da URL e grava a escolha em `portfolio.language`.

Edite os objetos `pt` e `en` em `src/data/portfolioData.ts`. Mantenha os projetos, experiências e categorias na mesma ordem nos dois idiomas. Os links e as tecnologias em comum vêm de `pt`.

O Vite pré-renderiza o conteúdo e gera os metadados, incluindo Open Graph e dados estruturados. As imagens `public/share-pt-BR.png` e `public/share-en.png` têm 1200 × 630 pixels. Se mudar de domínio, ajuste `site`, os PDFs, `public/sitemap.xml` e `public/robots.txt`. No GitHub Pages, o arquivo robots.txt só tem efeito na raiz do domínio. O sitemap pode ser enviado diretamente ao Search Console.

## Validar e gerar a versão de produção

```sh
npm run build
npm run preview
```

O primeiro comando verifica os tipos com o TypeScript e gera os arquivos estáticos em `dist/`. O segundo serve essa versão localmente para revisão. A cada push na branch `main`, o [GitHub Actions](https://github.com/josehenriquepg/portfolio/actions/workflows/pages.yml) executa o build e publica `dist/` no GitHub Pages. O Vite está configurado com caminhos relativos para funcionar em `/portfolio/`.
