# Meu portfólio

Sou o Gabriel Pimentel Fernandes, desenvolvedor fullstack pleno de Barreiras (BA), trabalhando remoto. Este é o código do meu site pessoal: apresento quem eu sou, meu foco em IA aplicada (RAG, agentes e automação), os projetos que construí, minha experiência e como falar comigo. O site tem versão em português e inglês, com um botão para trocar o idioma.

No ar em: https://gabriel-sys-hub.github.io/MyPortifolio/

## Como eu construí

- **React + TypeScript + Vite** para a interface, **Tailwind CSS** para o visual e **lucide-react** para os ícones.
- Todo o conteúdo (textos nos dois idiomas, projetos, experiência e skills) fica em `src/data/content.ts` — para atualizar o site, eu edito esse arquivo, sem mexer nos componentes.
- Acessibilidade: link para pular ao conteúdo, navegação por teclado com foco visível, `aria-label`s, respeito a `prefers-reduced-motion` e contraste pensado para leitura.
- SEO básico: título, descrição e Open Graph no `index.html`.

## Rodando localmente

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicação

Publico no GitHub Pages com GitHub Actions (`.github/workflows/deploy.yml`): a cada push na `main`, o workflow instala as dependências com Node 22, roda o build e publica a pasta `dist`. O `base` no `vite.config.ts` é `/MyPortifolio/`, que é o caminho do site no Pages — se um dia eu renomear o repositório, preciso ajustar esse valor.

## Contato

- E-mail: gabrielfernandessilva.ba@gmail.com
- LinkedIn: https://www.linkedin.com/in/gabrielpfernandes
- GitHub: https://github.com/Gabriel-sys-hub
