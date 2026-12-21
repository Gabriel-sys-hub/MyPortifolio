export type Lang = 'pt' | 'en'

export interface Project {
  title: string
  tag: Record<Lang, string>
  problem: Record<Lang, string>
  solution: Record<Lang, string>
  stack: string[]
  github: string
  live?: string
}

export const projects: Project[] = [
  {
    title: 'rag-python',
    tag: { pt: 'IA aplicada · RAG', en: 'Applied AI · RAG' },
    problem: {
      pt: 'Responder perguntas sobre documentos próprios sem mandar tudo para uma API externa — e sem o modelo inventar resposta fora do contexto.',
      en: 'Answering questions over my own documents without shipping everything to an external API — and without the model making things up outside the context.',
    },
    solution: {
      pt: 'Pipeline RAG completo em Python: ingestão e chunking, embeddings locais com Ollama, busca vetorial no Postgres com pgvector e respostas ancoradas nos trechos recuperados. Roda 100% local no meu notebook.',
      en: 'A full RAG pipeline in Python: ingestion and chunking, local embeddings with Ollama, vector search in Postgres with pgvector, and answers grounded in the retrieved chunks. Runs 100% locally on my notebook.',
    },
    stack: ['Python', 'Ollama', 'Postgres', 'pgvector', 'RAG'],
    github: 'https://github.com/Gabriel-sys-hub/rag-python',
  },
  {
    title: 'multi-agent-pipeline-langgraph',
    tag: { pt: 'IA aplicada · Agentes', en: 'Applied AI · Agents' },
    problem: {
      pt: 'Um agente único pesquisando e escrevendo sozinho perde o fio: mistura coleta, análise e revisão, e ninguém confere o resultado.',
      en: 'A single agent researching and writing alone loses the thread: it mixes gathering, analysis and review, and nobody checks the result.',
    },
    solution: {
      pt: 'Pipeline multi-agente com LangGraph: Planejador → Pesquisador → Analista → Redator → Revisor, com estado tipado compartilhado e aresta condicional que devolve o texto para revisão (máx. 2 voltas). Testes automatizados e modo mock para rodar offline.',
      en: 'A multi-agent pipeline with LangGraph: Planner → Researcher → Analyst → Writer → Reviewer, with shared typed state and a conditional edge that sends the draft back for revision (max 2 rounds). Automated tests and a mock mode for offline runs.',
    },
    stack: ['Python', 'LangGraph', 'Ollama', 'pytest'],
    github: 'https://github.com/Gabriel-sys-hub/multi-agent-pipeline-langgraph',
  },
  {
    title: 'browser-agent-llm',
    tag: { pt: 'IA aplicada · Browser agent', en: 'Applied AI · Browser agent' },
    problem: {
      pt: 'Automatizar coleta na web com seletores fixos quebra a cada mudança de layout. Eu queria um agente que enxerga a página e decide o próximo passo.',
      en: 'Automating web collection with fixed selectors breaks on every layout change. I wanted an agent that sees the page and decides the next step.',
    },
    solution: {
      pt: 'Agente ReAct com Playwright: observa a página, o LLM devolve a ação em JSON (goto/click/type/scroll/finish), o navegador executa. Termina com fontes citadas e trilha de passos, com limites de segurança e parada ao detectar bloqueio.',
      en: 'A ReAct agent with Playwright: it observes the page, the LLM returns the action as JSON (goto/click/type/scroll/finish), the browser executes it. It finishes with cited sources and a step trace, with safety limits and stop-on-block detection.',
    },
    stack: ['Python', 'Playwright', 'LLM', 'ReAct'],
    github: 'https://github.com/Gabriel-sys-hub/browser-agent-llm',
  },
  {
    title: 'Preço Histórico Games',
    tag: { pt: 'Produto · Python', en: 'Product · Python' },
    problem: {
      pt: 'Promoção de jogo aparece e some rápido, e o "desconto" nem sempre é o menor preço de verdade. Faltava um lugar com curadoria e data de conferência.',
      en: 'Game deals appear and vanish fast, and the "discount" is not always the real lowest price. There was no place with curation and a checked-on date.',
    },
    solution: {
      pt: 'Site de ofertas de todas as plataformas (Nintendo, PlayStation, Xbox e PC) gerado em Python com Jinja2: dados em JSON, filtros e busca no cliente, camada de APIs de preço com cache e fallback, testes e deploy automático no GitHub Pages.',
      en: 'A deals site for every platform (Nintendo, PlayStation, Xbox and PC) generated in Python with Jinja2: JSON data, client-side filters and search, a price-API layer with cache and fallback, tests and automated GitHub Pages deploys.',
    },
    stack: ['Python', 'Jinja2', 'GitHub Actions', 'APIs'],
    github: 'https://github.com/Gabriel-sys-hub/preco-historico-games',
  },
  {
    title: 'trilha-estudos',
    tag: { pt: 'Produto · Estudos', en: 'Product · Learning' },
    problem: {
      pt: 'Estudar IA aplicada sem trilha vira coleção de links soltos. Eu precisava de progresso visível e prática diária.',
      en: 'Studying applied AI without a track becomes a pile of loose links. I needed visible progress and daily practice.',
    },
    solution: {
      pt: 'Meu site de estudos publicado no GitHub Pages: trilha de certificações, roadmap de AI Engineer, desafio diário com banco de questões e anotações — atualizado conforme avanço.',
      en: 'My study site published on GitHub Pages: certification track, AI Engineer roadmap, a daily challenge with a question bank and notes — updated as I progress.',
    },
    stack: ['JavaScript', 'GitHub Pages', 'HTML/CSS'],
    github: 'https://github.com/Gabriel-sys-hub/trilha-estudos',
    live: 'https://gabriel-sys-hub.github.io/trilha-estudos/',
  },
]

export const experience = [
  {
    company: 'Synvia',
    role: { pt: 'Desenvolvedor Fullstack Pleno', en: 'Mid-level Fullstack Developer' },
    period: { pt: 'out/2024 – dez/2026 · remoto', en: 'Oct 2024 – Dec 2026 · remote' },
    points: {
      pt: [
        'Produtos web fullstack em produção, do front ao banco de dados.',
        'Stack principal: React, Node.js, TypeScript e bancos relacionais.',
      ],
      en: [
        'Fullstack web products in production, from frontend to database.',
        'Main stack: React, Node.js, TypeScript and relational databases.',
      ],
    },
  },
  {
    company: '360Hub',
    role: { pt: 'Desenvolvedor Front-End Pleno', en: 'Mid-level Front-End Developer' },
    period: { pt: 'fev/2023 – out/2024 · remoto', en: 'Feb 2023 – Oct 2024 · remote' },
    points: {
      pt: ['Interfaces e experiências web com React e TypeScript em time remoto.'],
      en: ['Web interfaces and experiences with React and TypeScript in a remote team.'],
    },
  },
  {
    company: 'Desrotulando',
    role: { pt: 'Desenvolvedor Júnior', en: 'Junior Developer' },
    period: { pt: 'dez/2021 – fev/2023 · remoto', en: 'Dec 2021 – Feb 2023 · remote' },
    points: {
      pt: ['Início da carreira em produto digital, entregando features web e mobile.'],
      en: ['Start of my career in digital product, shipping web and mobile features.'],
    },
  },
]

export const skills: { group: Record<Lang, string>; items: string[] }[] = [
  { group: { pt: 'Front-end', en: 'Frontend' }, items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript'] },
  { group: { pt: 'Back-end & dados', en: 'Backend & data' }, items: ['Node.js', 'Python', 'Postgres', 'SQL Server', 'REST'] },
  { group: { pt: 'Mobile', en: 'Mobile' }, items: ['Flutter', 'Dart'] },
  {
    group: { pt: 'IA aplicada', en: 'Applied AI' },
    items: ['RAG', 'Agentes / LangGraph', 'Ollama', 'Claude / Claude Code', 'Playwright', 'pgvector'],
  },
]

export const t = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: { ai: 'IA aplicada', projects: 'Projetos', experience: 'Experiência', skills: 'Skills', contact: 'Contato' },
    heroKicker: 'Gabriel Pimentel Fernandes · Barreiras, BA · remoto',
    heroTitle: 'Fullstack que coloca IA pra trabalhar no produto.',
    heroText:
      'Sou desenvolvedor fullstack pleno com 4+ anos construindo produto web e mobile remotamente. Hoje meu foco é IA aplicada: RAG, agentes e automação que resolvem problema real — com o mesmo cuidado de engenharia que eu coloco em qualquer sistema em produção.',
    heroCtaProjects: 'Ver projetos',
    heroCtaContact: 'Falar comigo',
    openTo: 'Aberto a projetos remotos',
    aiTitle: 'IA aplicada, sem hype',
    aiText:
      'Não trato IA como enfeite. Meus projetos partem de um problema concreto, rodam com modelo local quando faz sentido, têm limites de segurança e teste — e eu sei dizer onde a IA ajuda e onde ela atrapalha.',
    aiCards: [
      { title: 'RAG com fundamento', text: 'Busca vetorial + respostas ancoradas na fonte, rodando local com Ollama e pgvector.' },
      { title: 'Agentes que terminam o trabalho', text: 'Pipelines multi-agente com estado, revisão e limite de voltas — não um loop infinito torcendo pra dar certo.' },
      { title: 'Automação com freio', text: 'Browser agent com trilha de passos, fontes citadas e parada ao detectar bloqueio.' },
    ],
    projectsTitle: 'Projetos em destaque',
    problem: 'Problema',
    solution: 'Como eu resolvi',
    code: 'Código',
    live: 'Ver online',
    experienceTitle: 'Experiência',
    skillsTitle: 'Skills',
    certsTitle: 'Certificados',
    certs: [
      'Claude Academy — AI capabilities and limitations (dez/2026)',
      'Claude Academy — Build AI agents with Claude Code (dez/2026)',
    ],
    contactTitle: 'Vamos conversar?',
    contactText: 'O caminho mais rápido é e-mail ou LinkedIn. Respondo em português ou inglês.',
    footer: 'Feito por mim com React, TypeScript e Tailwind. Hospedado no GitHub Pages.',
  },
  en: {
    skip: 'Skip to content',
    nav: { ai: 'Applied AI', projects: 'Projects', experience: 'Experience', skills: 'Skills', contact: 'Contact' },
    heroKicker: 'Gabriel Pimentel Fernandes · Barreiras, Brazil · remote',
    heroTitle: 'Fullstack developer who puts AI to work in the product.',
    heroText:
      'I am a mid-level fullstack developer with 4+ years building web and mobile products remotely. My focus today is applied AI: RAG, agents and automation that solve real problems — with the same engineering care I bring to any production system.',
    heroCtaProjects: 'See projects',
    heroCtaContact: 'Get in touch',
    openTo: 'Open to remote projects',
    aiTitle: 'Applied AI, no hype',
    aiText:
      'I do not treat AI as decoration. My projects start from a concrete problem, run on local models when that makes sense, have safety limits and tests — and I can tell where AI helps and where it gets in the way.',
    aiCards: [
      { title: 'Grounded RAG', text: 'Vector search plus source-grounded answers, running locally with Ollama and pgvector.' },
      { title: 'Agents that finish the job', text: 'Multi-agent pipelines with state, review and round limits — not an endless loop hoping for the best.' },
      { title: 'Automation with brakes', text: 'Browser agent with a step trace, cited sources and stop-on-block detection.' },
    ],
    projectsTitle: 'Featured projects',
    problem: 'Problem',
    solution: 'How I solved it',
    code: 'Code',
    live: 'Live site',
    experienceTitle: 'Experience',
    skillsTitle: 'Skills',
    certsTitle: 'Certificates',
    certs: [
      'Claude Academy — AI capabilities and limitations (Dec 2026)',
      'Claude Academy — Build AI agents with Claude Code (Dec 2026)',
    ],
    contactTitle: "Let's talk?",
    contactText: 'The fastest path is email or LinkedIn. I reply in Portuguese or English.',
    footer: 'Built by me with React, TypeScript and Tailwind. Hosted on GitHub Pages.',
  },
} as const
