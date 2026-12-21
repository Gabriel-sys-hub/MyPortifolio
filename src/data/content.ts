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
    tag: { pt: 'RAG em Python', en: 'RAG in Python' },
    problem: {
      pt: 'Eu queria fazer perguntas pros meus próprios documentos sem mandar tudo pra uma API de fora. E sem o modelo inventar resposta que não tá no texto, que é o que mais acontece.',
      en: 'I wanted to ask questions about my own documents without sending everything to an outside API. And without the model making up answers that are not in the text, which happens a lot.',
    },
    solution: {
      pt: 'Fiz um RAG em Python que lê os documentos, quebra em pedaços, gera os embeddings com Ollama aqui no meu notebook e guarda tudo no Postgres com pgvector. Na hora de responder, ele busca os trechos certos e responde em cima deles. É projeto de estudo, mas rodei ele inteiro aqui em casa e funcionou.',
      en: 'I built a RAG in Python that reads the documents, splits them into chunks, creates embeddings with Ollama on my own notebook and stores everything in Postgres with pgvector. When answering, it finds the right chunks first and answers based on them. It is a study project, but I ran the whole thing at home and it worked.',
    },
    stack: ['Python', 'Ollama', 'Postgres', 'pgvector', 'RAG'],
    github: 'https://github.com/Gabriel-sys-hub/rag-python',
  },
  {
    title: 'multi-agent-pipeline-langgraph',
    tag: { pt: 'Agentes com LangGraph', en: 'Agents with LangGraph' },
    problem: {
      pt: 'Quando um agente só pesquisa, escreve e revisa, ele se perde no caminho. Queria ver se separar as tarefas em etapas deixava o resultado melhor.',
      en: 'When one agent researches, writes and reviews everything, it gets lost along the way. I wanted to see if splitting the work into steps gave a better result.',
    },
    solution: {
      pt: 'Montei um pipeline no LangGraph com cinco etapas: um planeja, outro pesquisa, outro analisa, outro escreve e o último revisa. Se a revisão não aprova, o texto volta pra ser refeito, no máximo duas vezes pra não ficar em loop. Tem teste automatizado e um modo mock pra rodar sem internet. Também é estudo, feito pra aprender LangGraph na prática.',
      en: 'I built a LangGraph pipeline with five steps: one plans, one researches, one analyzes, one writes and the last one reviews. If the review does not approve, the text goes back to be redone, twice at most so it does not loop forever. It has automated tests and a mock mode to run offline. Also a study project, built to learn LangGraph by doing.',
    },
    stack: ['Python', 'LangGraph', 'Ollama', 'pytest'],
    github: 'https://github.com/Gabriel-sys-hub/multi-agent-pipeline-langgraph',
  },
  {
    title: 'browser-agent-llm',
    tag: { pt: 'Agente que navega', en: 'Browser agent' },
    problem: {
      pt: 'Automação com seletor fixo quebra toda vez que o site muda o layout. Eu queria testar um agente que olha a página e decide sozinho o próximo clique.',
      en: 'Automation with fixed selectors breaks every time a site changes its layout. I wanted to test an agent that looks at the page and decides the next click by itself.',
    },
    solution: {
      pt: 'É um agente ReAct usando Playwright. Ele lê a página, o modelo responde em JSON o que fazer (abrir, clicar, digitar, rolar ou terminar) e o navegador executa. No fim ele mostra as fontes que usou e cada passo que deu. Coloquei limite de passos e ele para se o site bloquear. Projeto de estudo, a navegação de verdade roda no meu notebook.',
      en: 'It is a ReAct agent using Playwright. It reads the page, the model answers in JSON what to do (open, click, type, scroll or finish) and the browser does it. At the end it shows the sources it used and every step it took. I set a step limit and it stops if the site blocks it. Study project, the real browsing runs on my notebook.',
    },
    stack: ['Python', 'Playwright', 'LLM', 'ReAct'],
    github: 'https://github.com/Gabriel-sys-hub/browser-agent-llm',
  },
  {
    title: 'Preço Histórico Games',
    tag: { pt: 'Site em Python', en: 'Site built in Python' },
    problem: {
      pt: 'Eu tenho um canal de ofertas de jogos e faltava um site pra juntar tudo num lugar só. Promoção aparece e some rápido, então cada oferta precisa mostrar quando o preço foi conferido.',
      en: 'I run a game deals channel and needed a site to put everything in one place. Deals come and go fast, so each one has to show when the price was checked.',
    },
    solution: {
      pt: 'Fiz o site em Python com Jinja2, gerando as páginas a partir de arquivos JSON. Tem oferta de Nintendo, PlayStation, Xbox e PC, com busca e filtro por plataforma. Parte dos preços vem de API, com cache pra não depender dela na hora de publicar. O deploy é automático pelo GitHub Actions.',
      en: 'I built the site in Python with Jinja2, generating the pages from JSON files. It has Nintendo, PlayStation, Xbox and PC deals, with search and platform filters. Some prices come from an API, cached so publishing does not depend on it. Deploys are automatic through GitHub Actions.',
    },
    stack: ['Python', 'Jinja2', 'GitHub Actions', 'APIs'],
    github: 'https://github.com/Gabriel-sys-hub/preco-historico-games',
  },
  {
    title: 'trilha-estudos',
    tag: { pt: 'Meus estudos', en: 'My studies' },
    problem: {
      pt: 'Eu estava estudando IA com um monte de link salvo e nenhuma organização. Precisava enxergar o que já fiz e o que falta.',
      en: 'I was studying AI with a pile of saved links and no organization. I needed to see what I had done and what was left.',
    },
    solution: {
      pt: 'Fiz um site pra organizar meus estudos: a trilha das certificações da Anthropic, um roadmap do que quero aprender, um desafio com questões todo dia e minhas anotações. Vou atualizando conforme avanço.',
      en: 'I made a site to organize my studies: the Anthropic certification track, a roadmap of what I want to learn, a daily question challenge and my notes. I update it as I go.',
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
        'Trabalhei com produto web em produção, mexendo no front, no back e no banco.',
        'No dia a dia era React, Node.js, TypeScript e banco relacional.',
      ],
      en: [
        'I worked on web products in production, touching frontend, backend and database.',
        'Day to day it was React, Node.js, TypeScript and relational databases.',
      ],
    },
  },
  {
    company: '360Hub',
    role: { pt: 'Desenvolvedor Front-End Pleno', en: 'Mid-level Front-End Developer' },
    period: { pt: 'fev/2023 – out/2024 · remoto', en: 'Feb 2023 – Oct 2024 · remote' },
    points: {
      pt: ['Fiz telas e fluxos web com React e TypeScript, num time todo remoto.'],
      en: ['I built web screens and flows with React and TypeScript, in a fully remote team.'],
    },
  },
  {
    company: 'Desrotulando',
    role: { pt: 'Desenvolvedor Júnior', en: 'Junior Developer' },
    period: { pt: 'dez/2021 – fev/2023 · remoto', en: 'Dec 2021 – Feb 2023 · remote' },
    points: {
      pt: ['Foi onde comecei a trabalhar com produto digital, entregando telas web e mobile.'],
      en: ['Where I started working with digital products, shipping web and mobile screens.'],
    },
  },
]

export const education = [
  {
    institution: 'Estácio',
    degree: {
      pt: 'CST em Análise e Desenvolvimento de Sistemas',
      en: 'Associate degree in Systems Analysis and Development',
    },
    period: { pt: 'nov/2021 – abr/2024', en: 'Nov 2021 – Apr 2024' },
  },
  {
    institution: 'Trybe',
    degree: { pt: 'Desenvolvimento Web', en: 'Web Development' },
    period: { pt: 'mar/2021 – mar/2022', en: 'Mar 2021 – Mar 2022' },
  },
  {
    institution: 'CETEP',
    degree: { pt: 'Técnico em Informática', en: 'Technical degree in Informatics' },
    period: { pt: 'jan/2009 – dez/2013', en: 'Jan 2009 – Dec 2013' },
  },
]

export interface Certificate {
  title: string
  date: Record<Lang, string>
}

export interface CertificateGroup {
  issuer: string
  featured?: boolean
  certificates: Certificate[]
}

// Agrupados por emissor, emissores e certificados do mais recente para o mais antigo.
export const certificateGroups: CertificateGroup[] = [
  {
    issuer: 'Anthropic',
    featured: true,
    certificates: [
      { title: 'Claude Code 101', date: { pt: 'dez/2026', en: 'Dec 2026' } },
      { title: 'Introduction to evals', date: { pt: 'dez/2026', en: 'Dec 2026' } },
      { title: 'Introduction to Model Context Protocol', date: { pt: 'dez/2026', en: 'Dec 2026' } },
      { title: 'AI capabilities and limitations', date: { pt: 'dez/2026', en: 'Dec 2026' } },
    ],
  },
  {
    issuer: 'Estácio',
    certificates: [
      { title: 'Programação para Dispositivos Móveis', date: { pt: 'abr/2024', en: 'Apr 2024' } },
      { title: 'Programação para Internet', date: { pt: 'abr/2024', en: 'Apr 2024' } },
      { title: 'Programação de Sistemas de Informação', date: { pt: 'abr/2024', en: 'Apr 2024' } },
      { title: 'Programação de Algoritmos Escaláveis', date: { pt: 'abr/2024', en: 'Apr 2024' } },
    ],
  },
  {
    issuer: 'OSF Digital',
    certificates: [
      { title: 'Salesforce Commerce Cloud React', date: { pt: 'out/2023', en: 'Oct 2023' } },
    ],
  },
  {
    issuer: 'Trybe',
    certificates: [
      { title: 'Módulo Ciência da Computação', date: { pt: 'abr/2022', en: 'Apr 2022' } },
      { title: 'Desenvolvimento Web', date: { pt: 'jan/2022', en: 'Jan 2022' } },
      { title: 'Desenvolvedor Back-end', date: { pt: 'jan/2022', en: 'Jan 2022' } },
      { title: 'Desenvolvimento Front-end', date: { pt: 'ago/2021', en: 'Aug 2021' } },
      { title: 'Módulo Fundamentos do Desenvolvimento Web', date: { pt: 'mai/2021', en: 'May 2021' } },
    ],
  },
  {
    issuer: 'Rocketseat',
    certificates: [{ title: 'Ignite ReactJS', date: { pt: 'out/2021', en: 'Oct 2021' } }],
  },
  {
    issuer: 'Origamid',
    certificates: [
      { title: 'JavaScript ES6+', date: { pt: 'ago/2021', en: 'Aug 2021' } },
      { title: 'React with Hooks', date: { pt: 'jul/2021', en: 'Jul 2021' } },
      { title: 'CSS Grid Layout', date: { pt: 'mar/2021', en: 'Mar 2021' } },
      { title: 'Javascript e jQuery', date: { pt: 'mar/2021', en: 'Mar 2021' } },
    ],
  },
  {
    issuer: 'freeCodeCamp',
    certificates: [{ title: 'Responsive Web Design', date: { pt: 'fev/2021', en: 'Feb 2021' } }],
  },
  {
    issuer: 'DIO',
    certificates: [{ title: 'Bootcamp HTML Web Developer', date: { pt: 'fev/2021', en: 'Feb 2021' } }],
  },
  {
    issuer: 'Kenzie',
    certificates: [
      { title: 'Introdução à Lógica de Programação', date: { pt: 'jan/2021', en: 'Jan 2021' } },
    ],
  },
]

export const skills: { group: Record<Lang, string>; items: string[] }[] = [
  { group: { pt: 'Front-end', en: 'Frontend' }, items: ['React', 'Next.js', 'Angular', 'TypeScript', 'JavaScript'] },
  { group: { pt: 'Back-end & dados', en: 'Backend & data' }, items: ['Node.js', 'Python', 'Postgres', 'SQL Server', 'REST'] },
  { group: { pt: 'Mobile', en: 'Mobile' }, items: ['Flutter', 'Dart'] },
  {
    group: { pt: 'IA', en: 'AI' },
    items: ['RAG', 'Agentes / LangGraph', 'Ollama', 'Claude / Claude Code', 'Playwright', 'pgvector'],
  },
]

export const t = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: {
      ai: 'IA',
      projects: 'Projetos',
      experience: 'Experiência',
      education: 'Formação',
      certificates: 'Certificados',
      skills: 'Skills',
      contact: 'Contato',
    },
    heroKicker: 'Gabriel Pimentel Fernandes · Barreiras, BA · trabalho remoto',
    heroTitle: 'Oi, eu sou o Gabriel. Sou desenvolvedor fullstack.',
    heroText:
      'Trabalho com desenvolvimento desde 2021 e remoto desde 2022, aqui de Barreiras mesmo. Já passei por front, back e mobile, com React, Node, TypeScript, Flutter e Python. De um tempo pra cá tenho estudado bastante IA: RAG, agentes, essas coisas. Os projetos aqui embaixo mostram o que eu já construí.',
    heroCtaProjects: 'Ver meus projetos',
    heroCtaContact: 'Falar comigo',
    openTo: 'Aceito projetos remotos',
    aiTitle: 'O que eu faço com IA',
    aiText:
      'Comecei a mexer com IA por curiosidade e fui ficando. Hoje estudo RAG e agentes, quase tudo rodando com modelo local no meu notebook, com Ollama. São projetos de estudo, não vou fingir que é produção. Mas é assim que eu aprendo: construindo, quebrando e arrumando.',
    aiCards: [
      { title: 'RAG nos meus documentos', text: 'Busca por significado no Postgres com pgvector, respondendo só com o que tá no documento.' },
      { title: 'Agentes com revisão', text: 'Um agente escreve, outro revisa. Se não aprovar, volta. Com limite pra não ficar em loop.' },
      { title: 'Agente que navega', text: 'Ele abre o site, clica, digita e no fim mostra de onde tirou cada informação.' },
    ],
    projectsTitle: 'Projetos',
    problem: 'Por que eu fiz',
    solution: 'O que eu fiz',
    code: 'Código',
    live: 'Ver online',
    experienceTitle: 'Experiência',
    educationTitle: 'Formação',
    certificatesTitle: 'Certificados',
    certificatesText:
      'Venho estudando desde 2021, primeiro a base de web e agora IA. Os mais recentes são os da Anthropic, de dezembro de 2026.',
    featuredCertificates: 'Os mais recentes',
    skillsTitle: 'Skills',
    contactTitle: 'Quer falar comigo?',
    contactText: 'Me chama no e-mail ou no LinkedIn, respondo por lá.',
    footer: 'Fiz esse site com React, TypeScript e Tailwind.',
  },
  en: {
    skip: 'Skip to content',
    nav: {
      ai: 'AI',
      projects: 'Projects',
      experience: 'Experience',
      education: 'Education',
      certificates: 'Certificates',
      skills: 'Skills',
      contact: 'Contact',
    },
    heroKicker: 'Gabriel Pimentel Fernandes · Barreiras, Brazil · remote work',
    heroTitle: "Hi, I'm Gabriel. I'm a fullstack developer.",
    heroText:
      "I've been working as a developer since 2021, remotely since 2022, from Barreiras, Brazil. I've done frontend, backend and mobile, with React, Node, TypeScript, Flutter and Python. Lately I've been studying AI a lot: RAG, agents, that kind of thing. The projects below show what I've built so far.",
    heroCtaProjects: 'See my projects',
    heroCtaContact: 'Talk to me',
    openTo: 'Open to remote projects',
    aiTitle: 'What I do with AI',
    aiText:
      "I started playing with AI out of curiosity and stayed. Today I study RAG and agents, mostly running local models on my notebook with Ollama. These are study projects, I won't pretend they're production systems. But that's how I learn: building, breaking and fixing.",
    aiCards: [
      { title: 'RAG over my documents', text: 'Search by meaning in Postgres with pgvector, answering only with what is in the document.' },
      { title: 'Agents with review', text: 'One agent writes, another reviews. If it does not approve, it goes back. With a limit so it does not loop.' },
      { title: 'An agent that browses', text: 'It opens the site, clicks, types and at the end shows where each piece of information came from.' },
    ],
    projectsTitle: 'Projects',
    problem: 'Why I built it',
    solution: 'What I did',
    code: 'Code',
    live: 'Live site',
    experienceTitle: 'Experience',
    educationTitle: 'Education',
    certificatesTitle: 'Certificates',
    certificatesText:
      "I've been studying since 2021, first the web basics and now AI. The most recent ones are from Anthropic, December 2026.",
    featuredCertificates: 'Most recent',
    skillsTitle: 'Skills',
    contactTitle: 'Want to talk?',
    contactText: 'Reach me by email or LinkedIn, I reply there.',
    footer: 'I built this site with React, TypeScript and Tailwind.',
  },
} as const
