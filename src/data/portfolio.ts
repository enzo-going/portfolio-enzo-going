export type Project = {
  id: string;
  name: string;
  repo: string;
  kindLabel: string;
  tagline: string;
  description: string;
  problem?: string;
  approach?: string;
  highlights: string[];
  stack: string[];
  link?: string;
  linkNote?: string;
  demo?: { href: string; label: string };
  /** Print real do projeto (em public/projects): 960x600 nos cards, 960x1200 no destaque. */
  image?: { src: string; alt: string };
  featured?: boolean;
  side?: boolean;
};

export type SkillGroup = {
  title: string;
  hint?: string;
  items: string[];
};

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
};

export const profile = {
  name: "Enzo Liutkus Going",
  shortName: "Enzo Going",
  role: "Desenvolvedor em formação — Software · Dados & ML · Segurança",
  summary:
    "Estudante de Ciência da Computação na UniSantos, transformando fundamentos em projetos reais: pipeline de machine learning com validação temporal, automação aplicada a fluxo administrativo e software com arquitetura e testes.",
  location: "Santos, SP — Brasil",
  github: "https://github.com/enzo-going",
  linkedin: "https://www.linkedin.com/in/enzo-going-4a1917306/",
  email: "enzogoingpro@gmail.com",
};

export const projects: Project[] = [
  {
    id: "conflict-risk",
    image: {
      src: "/projects/conflict-risk.webp",
      alt: "Resultado oficial no dashboard publicado: Logistic Regression com F1 0,8722 contra 0,8571 da baseline de persistência, e a comparação com Random Forest, Gradient Boosting e MLP",
    },
    name: "International Conflict Risk ML",
    repo: "international-conflict-risk-ml",
    kindLabel: "Machine Learning · Dados",
    tagline:
      "Sistema de ML para análise preditiva de risco de conflitos internacionais a partir de dados heterogêneos em estrutura country-year.",
    description:
      "Projeto flagship: um pipeline completo de machine learning aplicado a um problema difícil de verdade — estimar risco de conflito combinando fontes de dados heterogêneas por país e ano.",
    problem:
      "Prever risco de conflito exige integrar fontes heterogêneas, alinhar tudo em estrutura country-year e — o ponto mais crítico — impedir que informação do futuro vaze para o treino.",
    approach:
      "Pipeline em Python: ingestão e padronização dos dados, engenharia de features, validação temporal (treina no passado, testa no futuro), modelagem supervisionada com scikit-learn e leitura dos resultados em dashboard.",
    highlights: [
      "Pipeline de dados reproduzível, da ingestão ao relatório",
      "Validação temporal desenhada para evitar vazamento de dados",
      "Modelagem supervisionada com scikit-learn",
      "Dashboard e documentação técnica organizada",
    ],
    stack: ["Python", "pandas", "scikit-learn", "Jupyter", "Dashboard"],
    link: "https://github.com/enzo-going/international-conflict-risk-ml",
    demo: {
      href: "https://enzo-going.github.io/international-conflict-risk-ml/",
      label: "Ver dashboard",
    },
    featured: true,
  },
  {
    id: "netpulse",
    image: {
      src: "/projects/netpulse.webp",
      alt: "Painel do NetPulse no modo demo: resumo do parque e linha do tempo com uma queda correlacionada de 6 ativos na mesma sub-rede",
    },
    name: "NetPulse",
    repo: "netpulse",
    kindLabel: "Backend · Redes",
    tagline:
      "Monitoramento de ativos de rede que agrupa falhas simultâneas em um único incidente, em vez de disparar um alerta por equipamento.",
    description:
      "Um monitor comum trata cada host como problema isolado: quando o uplink de uma filial cai, ele enterra o operador em ruído. O NetPulse agrupa falhas simultâneas da mesma sub-rede em um incidente só. O marco v0.1 está completo: coleta, API, dashboard, histórico e motor de incidentes testados, com análise de causa por IA opcional, feita só quando o operador pede.",
    highlights: [
      "Correlação de falhas por sub-rede: um incidente no lugar de N alertas",
      "Dashboard React com linha do tempo de incidentes e histórico por ativo",
      "Estado do ativo é o pior dos seus checks, não uma média otimista",
      "Demo completa em um `docker compose up`, sem tocar em nenhuma rede real",
    ],
    stack: ["Python", "FastAPI", "React", "SQLite", "Docker", "pytest"],
    link: "https://github.com/enzo-going/netpulse",
  },
  {
    id: "corptv",
    image: {
      src: "/projects/corptv.webp",
      alt: "Visão geral do painel do CorporTV: telas online e offline, link de cada player e a programação no ar, com um conteúdo vencido oculto",
    },
    name: "CorporTV",
    repo: "corptv",
    kindLabel: "Backend · Digital Signage",
    tagline:
      "Plataforma de TV corporativa: um painel central publica e agenda o conteúdo, e um agente na Raspberry Pi atrás da TV exibe tudo do disco local, sem depender da rede.",
    description:
      "Sistema em produção em um ambiente corporativo. Tocando direto do servidor, quatro TVs ocupavam 11,6 Mb/s o dia inteiro, no limite do QoS da rede. Com o agente na Raspberry, cada vídeo é baixado uma vez, conferido e exibido do disco: o tráfego medido caiu para cerca de 106 KB por hora. Como quem publica não é do TI, o servidor converte sozinho o vídeo que chega fora do padrão, e a Pi se prepara com um único comando e recebe a tela pelo painel.",
    highlights: [
      "Agente offline: de 11,6 Mb/s permanentes para ~106 KB por hora com quatro TVs",
      "Vídeo convertido no servidor com ffmpeg antes de ir ao ar; download conferido por SHA-256",
      "Raspberry preparada com o mesmo comando para todas; a tela de cada uma se escolhe no painel",
      "Agendamento por período, dia e horário, inclusive virando a noite, respeitado também offline",
      "Perfis TI/editor/leitura, auditoria verificável e monitor de tráfego minuto a minuto",
      "225 testes automatizados em CI com Node.js 22 e 24",
    ],
    stack: ["Node.js", "Express", "JavaScript", "NeDB", "Raspberry Pi", "ffmpeg"],
    link: "https://github.com/enzo-going/corptv",
  },
  {
    id: "odoye-pratas",
    image: {
      src: "/projects/odoye-pratas.webp",
      alt: "Página de pingentes do catálogo Odoyê Pratas: busca por nome ou código, ordenação e a grade de peças com fotos limpas",
    },
    name: "Odoyê Pratas — Catálogo online",
    repo: "odoyepratas.com.br",
    kindLabel: "Freelance · Site em produção",
    tagline:
      "Catálogo online de uma loja de joias em prata que vende pelo WhatsApp: cada peça com foto, preço e um botão que já abre a conversa com o nome e o código dela.",
    description:
      "Projeto freelance para uma cliente real, do domínio à entrega. As fotos vinham da fornecedora com etiquetas de preço e peças vizinhas no quadro; um pipeline em Python separou as páginas, recortou cada peça e removeu etiqueta e vizinha em 123 fotos, todas revisadas. O site é estático, no domínio da loja, sem mensalidade de hospedagem, e a cliente tem um painel próprio para mudar preço e disponibilidade sem depender de mim. Na entrega, ela resumiu: \"o site superou minhas expectativas\".",
    highlights: [
      "245 peças em 4 categorias, com busca por nome ou código e botão de WhatsApp em cada uma",
      "Pipeline de fotos com OpenCV: recorte por peça e remoção automática de etiqueta e peça vizinha",
      "Painel da cliente com login: disponibilidade e preço em um toque, publicados por botão",
      "Banco com regras de acesso por linha (RLS); migrations e importação testadas em CI",
      "Publicação travada por um verificador de todas as páginas, ~9.000 links internos, sitemap e cabeçalhos de segurança",
      "Indexado no Google; um bloqueio de robôs da CDN que barrava o Googlebot foi achado no log e corrigido",
    ],
    stack: ["Astro", "TypeScript", "Supabase", "Cloudflare Workers", "Python", "OpenCV"],
    linkNote: "código privado (projeto de cliente)",
    demo: { href: "https://odoyepratas.com.br/", label: "Ver o site no ar" },
  },
  {
    id: "ti-chamados",
    image: {
      src: "/projects/ti-chamados.webp",
      alt: "Painel de chamados em aberto do helpdesk, com categoria, prioridade, responsável e tempo aberto, usando dados fictícios",
    },
    name: "Helpdesk de TI — Chamados via WhatsApp",
    repo: "ti-chamados-whatsapp",
    kindLabel: "Backend · Arquitetura",
    tagline:
      "Helpdesk de TI que transforma mensagens de WhatsApp em chamados — triagem automática, rodízio de atendentes e um app Windows para rodar a demonstração com um clique.",
    description:
      "Núcleo de helpdesk que transforma mensagens em chamados organizados — triagem automática por palavras-chave, rodízio entre atendentes ativos, follow-up sem duplicação, idempotência de eventos, persistência SQLite e painel local somente leitura. Um app de desktop empacota tudo isso num atalho, sem exigir Python instalado. Python puro, zero dependências de runtime.",
    highlights: [
      "Domínio isolado das integrações: transporte e armazenamento plugáveis",
      "Borda da WhatsApp Cloud API (webhook, assinatura HMAC) testável sem rede",
      "App Windows empacotado (PyInstaller): atalho na área de trabalho, sem instalar Python",
      "Suíte com mais de 200 testes unittest, do fluxo de chamados ao painel",
    ],
    stack: ["Python", "SQLite", "unittest", "Zero dependências"],
    link: "https://github.com/enzo-going/ti-chamados-whatsapp",
  },
  {
    id: "print-monitor",
    image: {
      src: "/projects/print-monitor.webp",
      alt: "Visão mensal do Print Monitor com a produção do período, a cobertura das impressoras e a última coleta, em dados de demonstração",
    },
    name: "Print Monitor Local",
    repo: "print-monitor-local",
    kindLabel: "Automação · Redes",
    tagline:
      "Monitor local de impressoras de rede: contadores coletados por SNMP, histórico em SQLite e volume real de impressão por período, com dashboard e executável Windows.",
    description:
      "Impressoras de rede expõem um contador acumulado de páginas, não o volume de um mês. A ferramenta coleta leituras periódicas por SNMP, guarda o histórico em SQLite e calcula o volume de cada período pela diferença entre leituras — respondendo quanto cada setor imprimiu de fato.",
    highlights: [
      "Coleta SNMP em Python puro, sem dependências nativas",
      "Cálculo por diferença entre leituras, tratando reinício de contador",
      "Dashboard Flask com filtros, ranking e exportação CSV",
      "Descoberta de impressoras na rede e empacotamento Windows com PyInstaller",
    ],
    stack: ["Python", "SNMP", "SQLite", "Flask", "PyInstaller"],
    link: "https://github.com/enzo-going/print-monitor-local",
  },
  {
    id: "autobattler",
    image: {
      src: "/projects/autobattler.webp",
      alt: "Partida em andamento no navegador: as duas formações no campo de batalha, as cartas das unidades e o painel de ordens",
    },
    name: "Tactical Autobattler",
    repo: "tactical-autobattler-python",
    kindLabel: "Software · POO",
    tagline:
      "Jogo tático por turnos em Python, jogável no navegador — recrute o esquadrão, dê uma ordem por unidade e abra caminho até o forte rival.",
    description:
      "Projeto acadêmico de POO que virou jogo: a partida existe como uma sessão em Python que valida cada comando — recrutar, atacar, proteger, curar, reposicionar — e espera a próxima decisão, sem cronômetro. O mesmo pacote roda no navegador via Pyodide, sem servidor. O laboratório anterior continua ao lado: estratégias automáticas de bot, torneios round-robin e relatórios em JSON, com o motor separado da interface e protegido por testes.",
    highlights: [
      "Partida por turnos: uma ação por unidade, alvo confirmado e resposta do rival",
      "O mesmo pacote Python jogando no navegador via Pyodide, sem servidor",
      "POO com o motor de batalha separado da interface e da CLI",
      "Laboratório preservado: estratégias automáticas, torneios e relatórios JSON",
      "Viés de iniciativa medido e corrigido: vantagem de quem age primeiro caiu de 55 para 9 pontos em 3.200 batalhas",
      "105 testes em CI, que instalam o pacote e o exercitam em duas versões de Python",
    ],
    stack: ["Python", "POO", "CLI", "unittest", "Pyodide", "JavaScript"],
    link: "https://github.com/enzo-going/tactical-autobattler-python",
    demo: {
      href: "https://enzo-going.github.io/tactical-autobattler-python/",
      label: "Jogar no navegador",
    },
  },
  {
    id: "pdf-document-manager",
    image: {
      src: "/projects/pdf-document-manager.webp",
      alt: "Lista de documentos do PDF Document Manager com título, autor, tipo, tamanho, status de assinatura e ações",
    },
    name: "PDF Document Manager",
    repo: "pdf-document-manager",
    kindLabel: "Automação · Backend",
    tagline:
      "Sistema de gestão, validação e digitalização de documentos PDF com metadados, aplicado a rotinas reais de organização documental.",
    description:
      "Projeto nascido de uma necessidade concreta em ambiente corporativo: backend em Flask com autenticação, upload, validação e metadados para organizar um fluxo administrativo de documentos, mais um painel de gestão.",
    highlights: [
      "Autenticação JWT com papéis (admin, usuário e visualizador)",
      "Upload, validação e edição dos metadados dos PDFs",
      "Registro de auditoria das ações e painel de métricas",
      "Configuração inteiramente por variáveis de ambiente",
      "Suíte de testes da API rodando em CI nas versões 3.11 a 3.13 do Python",
    ],
    stack: ["Python", "Flask", "SQLAlchemy", "JWT", "pytest", "PDF"],
    link: "https://github.com/enzo-going/pdf-document-manager",
  },
  {
    id: "cesta-basica",
    image: {
      src: "/projects/cesta-basica.webp",
      alt: "Gráfico das horas de trabalho necessárias para comprar a cesta básica de 1995 a 2024 em quatro capitais",
    },
    name: "Análise — Cesta Básica Brasil",
    repo: "analise-cesta-basica-brasil",
    kindLabel: "Dados · EDA",
    tagline:
      "Análise exploratória da evolução do preço da cesta básica e das horas de trabalho necessárias para comprá-la no Brasil.",
    description:
      "Notebooks com limpeza de dados, séries históricas e visualizações relacionando preço da cesta básica e poder de compra — leitura socioeconômica orientada por dados.",
    highlights: [
      "Séries históricas e análise exploratória",
      "Visualizações com interpretação socioeconômica",
      "CI reprocessa os dados brutos e falha se os CSVs versionados divergirem",
    ],
    stack: ["Python", "Jupyter", "pandas", "Visualização"],
    link: "https://github.com/enzo-going/analise-cesta-basica-brasil",
    demo: {
      href: "https://enzo-going.github.io/analise-cesta-basica-brasil/",
      label: "Ver dashboard",
    },
  },
  {
    id: "clinica-app",
    name: "PsiUnisantos — Gestão de Clínica",
    repo: "pce-clinica-psicologia/clinica-app",
    kindLabel: "Projeto em equipe · Backend",
    tagline:
      "Sistema de gestão da clínica-escola de psicologia, construído por squads no mesmo monorepo — fiquei com os épicos de agendamento e de triagem e prontuário.",
    description:
      "Projeto em equipe com client React, server Spring Boot e MySQL. Minha parte foram dois épicos inteiros: a agenda, que só aceita consulta entre o paciente e o psicólogo vinculado a ele e recusa conflito de horário, e a triagem com prontuário, em que o dado clínico fica restrito a quem atende o paciente.",
    highlights: [
      "Agendamento com checagem de conflito de psicólogo, paciente e sala, e séries recorrentes",
      "Regra de vínculo: só o psicólogo vinculado agenda e acessa o dado clínico do paciente",
      "Triagem, anamnese e prontuário, com a secretaria vendo só a parte administrativa",
      "Entregue em PRs revisados por colegas, com JUnit e E2E rodando em CI",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "React", "TypeScript", "Docker"],
    link: "https://github.com/pce-clinica-psicologia/clinica-app",
  },
  {
    id: "riscv-simulator",
    name: "Simulador de Computador RISC-V",
    repo: "simulador-riscv-grupo7",
    kindLabel: "Acadêmico · Arquitetura",
    tagline:
      "Um computador completo simulado em C: CPU RV32I, barramento, RAM e VRAM, periféricos e uma instrução própria.",
    description:
      "Projeto final de Organização de Computadores, feito em dupla. Cada instrução é buscada na memória pelo barramento, decodificada e executada, com o vídeo lendo a VRAM e o teclado gerando interrupção. Vai além do enunciado com cache, depurador interativo e um modelo de pipeline.",
    highlights: [
      "Base RV32I completa mais a instrução MAX, com interrupções e retorno por MRET",
      "Cache associativa de 4 vias com LRU entre a CPU e o barramento",
      "Modo depurador: passo a passo, breakpoints, registradores e memória",
      "Modelo de pipeline de 5 estágios com hazards, comparado ao ciclo único",
      "144 verificações automáticas rodando em CI",
    ],
    stack: ["C", "RISC-V", "GCC", "Make", "GitHub Actions"],
    link: "https://github.com/enzo-going/simulador-riscv-grupo7",
  },
  {
    id: "windows-deploy-kit",
    name: "Windows Deploy Kit",
    repo: "windows-deploy-kit",
    kindLabel: "Automação · Windows",
    tagline:
      "Pendrive que prepara e restaura máquinas Windows sem acompanhamento — remove o Microsoft 365 de fábrica, instala Office, apps e antivírus, e entra no domínio.",
    description:
      "Preparar um notebook novo consumia mais de uma hora de trabalho manual e falhava de um jeito diferente a cada tentativa. O kit reduz isso a um duplo clique: menu único, etapas que retomam de onde pararam e um modo simulação que mostra tudo o que seria feito antes de mudar qualquer coisa na máquina.",
    highlights: [
      "PowerShell 5.1 sem dependências: roda offline numa máquina recém-formatada",
      "Etapas idempotentes — rodar de novo pula o que já deu certo",
      "Senha de domínio só em memória: nunca em arquivo, log ou linha de comando",
      "Restauração com dupla trava, delegando o apagamento ao próprio Windows",
    ],
    stack: ["PowerShell", "Windows", "Active Directory", "Automação"],
    linkNote: "repositório privado",
  },
  {
    id: "network-folder-search",
    name: "Network Folder Search",
    repo: "network-folder-search",
    kindLabel: "Automação · PowerShell",
    tagline:
      "Busca instantânea de arquivos em pastas locais e compartilhamentos de rede, a partir de um catálogo local — estritamente somente leitura.",
    description:
      "Varrer um compartilhamento de rede a cada consulta é lento. A ferramenta cataloga os nomes e caminhos uma vez em um índice local e transforma a busca em consulta imediata, sem nunca abrir, mover ou alterar os arquivos catalogados.",
    highlights: [
      "Índice local separado da consulta: varre a rede uma vez, busca em segundos",
      "Busca por várias palavras, tolerante a acentos e maiúsculas",
      "Caminhos de rede externalizados em configuração não versionada",
    ],
    stack: ["PowerShell", "Windows", "CSV", "Somente leitura"],
    link: "https://github.com/enzo-going/network-folder-search",
  },
  {
    id: "f1-modpack",
    name: "Super F1 Modpack",
    repo: "super-f1-modpack",
    kindLabel: "Projeto lateral · Documentação",
    tagline:
      "Curadoria e documentação de um modpack histórico para F1 25 — carros lendários, liveries clássicas, performance e estabilidade.",
    description:
      "Projeto lateral de organização técnica: estrutura de arquivos, compatibilidade entre mods e documentação cuidadosa para instalação reproduzível.",
    highlights: ["Documentação técnica", "Curadoria e organização de arquivos"],
    stack: ["Documentação", "Curadoria", "Performance"],
    link: "https://github.com/enzo-going/super-f1-modpack",
    side: true,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Linguagens",
    items: ["Python", "Java", "C", "TypeScript / JavaScript", "SQL", "PowerShell"],
  },
  {
    title: "Frontend",
    items: ["React", "HTML", "CSS", "Vite"],
  },
  {
    title: "Dados & ML",
    items: [
      "pandas",
      "scikit-learn",
      "Jupyter",
      "Análise exploratória",
      "Modelagem supervisionada",
      "Validação temporal",
    ],
  },
  {
    title: "Backend & Automação",
    items: ["Java / Spring Boot", "Node.js / Express", "Flask", "APIs", "Scripts Python", "Automação de rotinas"],
  },
  {
    title: "Redes & Segurança",
    hint: "fundamentos em construção",
    items: [
      "Fundamentos de redes",
      "SNMP e monitoramento de ativos",
      "Segurança da informação",
      "Windows Server / GPO (em aprendizado)",
    ],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "GitHub Actions", "Docker", "VS Code", "PowerShell"],
  },
];

export const marqueeItems = [
  "Python",
  "Java",
  "C",
  "TypeScript",
  "React",
  "pandas",
  "scikit-learn",
  "SQL",
  "Flask",
  "Spring Boot",
  "Node.js",
  "Express",
  "Jupyter",
  "Git",
  "Vite",
  "PowerShell",
  "SNMP",
  "Redes",
  "Segurança",
  "Automação",
];

export const timeline: TimelineEntry[] = [
  {
    org: "Universidade Católica de Santos — UniSantos",
    role: "Bacharelado em Ciência da Computação",
    period: "Em andamento",
    description:
      "Base formal em estruturas de dados, POO, bancos de dados, redes e segurança da informação — aplicada em paralelo nos projetos do portfólio.",
    tags: ["Estruturas de dados", "POO", "Banco de dados", "Redes"],
  },
  {
    org: "CAMPS Santos",
    role: "Experiência prática em TI",
    period: "Atual",
    description:
      "Rotina técnica de TI: suporte, organização de sistemas e documentos e automação de processos — contexto que originou o CorporTV, o PDF Document Manager e o Windows Deploy Kit.",
    tags: ["Suporte técnico", "Automação", "Sistemas internos"],
  },
  {
    org: "Freelance",
    role: "Desenvolvimento de sites para pequenos negócios",
    period: "2026",
    description:
      "Projetos sob medida para clientes reais, do domínio à entrega: o catálogo da Odoyê Pratas foi entregue em dezembro de 2026, com painel para a cliente e site indexado no Google.",
    tags: ["Freelance", "Sites", "Atendimento ao cliente"],
  },
  {
    org: "Projetos aplicados",
    role: "Evolução contínua",
    period: "Sempre",
    description:
      "Aprendizado dirigido por projetos: entender o problema, estruturar os dados, validar hipóteses, testar, documentar e iterar.",
    tags: ["Machine Learning", "Dados", "Software"],
  },
];
