export const site = {
  name: "A Flecha Pro.",
  tagline: "Estratégia. Direção. Propósito.",
  description:
    "Hub estratégico de Comunicação, Marketing e Conteúdo B2B. Integramos estratégia, criatividade, gestão e execução com precisão e propósito.",
  url: "https://aflechapro.com.br",
  whatsapp: "5511940277664",
  email: "contato@aflechapro.com.br",
  instagram: "https://www.instagram.com/aflechapro",
  linkedin: "https://www.linkedin.com/company/a-flecha-pro",
};

export function waLink(text: string) {
  return `https://api.whatsapp.com/send/?phone=${site.whatsapp}&text=${encodeURIComponent(text)}&type=phone_number&app_absent=0`;
}

export const boot = {
  brand: "A FLECHA PRO. · SINCE 2023",
  line: "Antes de lançar a flecha, definimos o alvo.",
  lines: [
    { label: "> INICIALIZANDO HUB FLECHA_PRO", status: "" },
    { label: "> CARREGANDO ECOSSISTEMA", status: "OK" },
    { label: "> METODOLOGIA_3PS", status: "ONLINE" },
    { label: "> ALVO / FORJA / VOO", status: "ATIVO" },
    { label: "> ESTRATÉGIA. DIREÇÃO. PROPÓSITO.", status: "↗" },
  ],
};

export const metrics = [
  { value: 12, suffix: "+", label: "flechas em movimento (cases)" },
  { value: 10, suffix: "+", label: "soluções no ecossistema" },
  { value: 1, suffix: "", label: "ponto de contato. Uma direção." },
  { value: 3, suffix: "Ps", label: "do Pro. · Alvo · Forja · Voo" },
];

export const nav = [
  { href: "#hub", label: "Hub" },
  { href: "#metodo", label: "Método" },
  { href: "#alvo", label: "Seu Alvo" },
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#flechas", label: "Cases" },
];

export const hero = {
  eyebrow: "Hub de Comunicação · Marketing · Conteúdo B2B",
  brand: "A Flecha Pro.",
  headline: "Direção para empresas que querem acertar o alvo.",
  body: "Integramos estratégia, criatividade, gestão e execução com precisão e propósito — em um único lugar, com um único ponto de contato.",
  primary: { label: "Definir meu alvo", href: "#alvo" },
  secondary: {
    label: "Vamos conversar",
    href: waLink(
      "Olá! Vim pelo site da A Flecha Pro. e gostaria de conversar sobre uma demanda.",
    ),
  },
};

export const diagnosis = {
  eyebrow: "Diagnóstico",
  title: "Você tem um problema de fragmentação.",
  subtitle:
    "E pode ter tudo centralizado em um único lugar — com direção, não só execução.",
  items: [
    {
      num: "01",
      title: "Fragmentação e falta de integração",
      body: "Um designer. Um gestor de tráfego. Um fotógrafo. Um videomaker. Uma agência de posts. Cinco fornecedores, cinco versões da marca — e ninguém responsável pelo resultado final.",
    },
    {
      num: "02",
      title: "Falta de direção estratégica",
      body: "Conteúdo sendo produzido. Verba sendo gasta. Relatórios que falam muito e dizem quase nada. Tudo sem entender o negócio, o cliente e o resultado que importa.",
    },
    {
      num: "03",
      title: "Experiências anteriores frustrantes",
      body: "Quem prometeu resultado rápido entregou soluções genéricas, não entendeu a empresa e absorveu recursos sem impacto real.",
    },
  ],
};

export const who = {
  eyebrow: "Quem somos",
  title: "Nós não somos uma agência.",
  highlight: "Somos um Hub Estratégico.",
  body: "Integramos estratégia, criatividade, gestão e execução com precisão e propósito em um único fluxo — coordenando times especializados sob uma inteligência central e um único ponto de contato.",
  points: [
    "Não somos uma peça do quebra-cabeça.",
    "Somos o ecossistema completo.",
    "Traduzimos propósito em estratégia e estratégia em resultado.",
  ],
};

export const method = {
  eyebrow: "Metodologia exclusiva · 3Ps do Pro.",
  title: "Antes de qualquer flecha ser lançada, definimos exatamente onde está o alvo.",
  steps: [
    {
      id: "proposito",
      num: "01",
      name: "Propósito",
      codename: "O Alvo",
      part: "Rémiges · Estratégia",
      body: "Antes de executar, definimos para onde ir. Mapeamos objetivos e necessidades, alinhando cada ação aos melhores caminhos. Evitamos o desperdício mais caro: o tempo.",
    },
    {
      id: "processo",
      num: "02",
      name: "Processo",
      codename: "A Forja",
      part: "Haste · Estrutura",
      body: "Cada projeto passa por preparação rigorosa: pesquisa de mercado, negócio e público, diagnóstico, planejamento, execução integrada, revisão e melhoria contínua. Nada é lançado sem estar impecável.",
    },
    {
      id: "promessa",
      num: "03",
      name: "Promessa",
      codename: "O Voo",
      part: "Ponta · Identidade",
      body: "Uma vez lançada, a flecha cumpre sua função. Acompanhamos o voo para garantir que o alvo seja atingido no centro — e que nada fique pelo caminho.",
    },
  ],
  process: [
    {
      num: "01",
      title: "Diagnóstico",
      body: "Entendemos o negócio, desafios, metas e o que impede o resultado. Nenhuma proposta antes disso.",
    },
    {
      num: "02",
      title: "Estratégia",
      body: "Plano com clareza de metas, prazos e o Alvo. Você sabe o quê, quando e por quê.",
    },
    {
      num: "03",
      title: "Execução integrada",
      body: "Coordenamos o ecossistema inteiro. Você fala com a gente — nós fazemos acontecer.",
    },
  ],
};

export const quest = {
  eyebrow: "Missão guiada",
  title: "Defina o seu alvo",
  subtitle:
    "Responda em 3 passos. Vamos mirar a solução certa — e preparar sua mensagem para o WhatsApp.",
  steps: [
    {
      id: "momento",
      question: "Qual é o momento da sua empresa?",
      options: [
        { id: "clareza", label: "Preciso de clareza antes de investir", tags: ["express"] },
        { id: "fragmentado", label: "Tenho vários fornecedores desconectados", tags: ["360", "gestao"] },
        { id: "conteudo", label: "Falta conteúdo com padrão profissional", tags: ["conteudo", "audiovisual"] },
        { id: "marca", label: "Minha marca precisa de direção e identidade", tags: ["forja", "gestao"] },
        { id: "digital", label: "Quero presença digital e demanda", tags: ["trafego", "presenca"] },
        { id: "evento", label: "Tenho evento ou ativação pela frente", tags: ["evento", "audiovisual"] },
      ],
    },
    {
      id: "setor",
      question: "Em qual arena você compete?",
      options: [
        { id: "industria", label: "Indústria", tags: ["b2b"] },
        { id: "agro", label: "Agronegócio", tags: ["b2b"] },
        { id: "tech", label: "Tecnologia / SaaS", tags: ["digital"] },
        { id: "varejo", label: "Varejo / Automotivo", tags: ["evento"] },
        { id: "servicos", label: "Serviços B2B", tags: ["b2b"] },
        { id: "outro", label: "Outro setor", tags: ["geral"] },
      ],
    },
    {
      id: "urgencia",
      question: "Qual o próximo movimento que você quer?",
      options: [
        { id: "diagnostico", label: "Começar pelo diagnóstico (1h30)", tags: ["express"] },
        { id: "imersao", label: "Imersão profunda e plano de ação", tags: ["360"] },
        { id: "executar", label: "Já sei o alvo — quero execução", tags: ["gestao", "conteudo"] },
        { id: "apresentacao", label: "Receber a apresentação comercial", tags: ["deck"] },
      ],
    },
  ],
};

export const solutions = [
  {
    id: "express",
    group: "Consultoria",
    title: "Consultoria Express",
    pitch: "Diagnóstico estratégico real em 1h30. O passo inicial certo.",
    cta: "Agendar sessão",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e gostaria de agendar uma Consultoria Express.",
  },
  {
    id: "360",
    group: "Consultoria",
    title: "Visão 360° Pro.",
    pitch: "Consultorias profundas com diagnóstico, plano de ação e acompanhamento real.",
    cta: "Quero a imersão",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse em uma Consultoria da Visão 360° Pro.",
  },
  {
    id: "gestao",
    group: "Marketing Digital",
    title: "Marca em Movimento",
    pitch: "Gestão de marca digital, conteúdo e redes com direção e consistência.",
    cta: "Gestão de Marca",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse na solução Gestão de Marca.",
  },
  {
    id: "trafego",
    group: "Marketing Digital",
    title: "Alvo Certo",
    pitch: "Tráfego pago orientado por dados reais. Cada centavo com precisão.",
    cta: "Atingir o Alvo",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse em Tráfego e Performance.",
  },
  {
    id: "conteudo",
    group: "Mídia & Conteúdo",
    title: "Conteúdo Pro.",
    pitch: "Produção audiovisual mensal com direção criativa, roteiro e padrão profissional.",
    cta: "Conteúdo Mensal",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse no Conteúdo Pro. Mensal.",
  },
  {
    id: "evento",
    group: "Mídia & Conteúdo",
    title: "Direção de Evento Pro.",
    pitch: "Seu evento não termina quando o público vai embora. Nós garantimos o resultado.",
    cta: "Planejar evento",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse na Consultoria para Eventos e Audiovisual.",
  },
  {
    id: "audiovisual",
    group: "Mídia & Conteúdo",
    title: "Audiovisual Pro.",
    pitch: "Foto, vídeo e direção estratégica para eventos, institucionais e campanhas.",
    cta: "Falar do Projeto",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e gostaria de falar sobre um projeto Audiovisual.",
  },
  {
    id: "forja",
    group: "Branding",
    title: "A Forja",
    pitch: "Branding, identidade e manual de marca forjados no propósito e com precisão.",
    cta: "Quero Forjar",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse na solução A Forja.",
  },
  {
    id: "presenca",
    group: "Tech",
    title: "Presença Digital Pro.",
    pitch: "Sites, blog, LP, IA e automações. Tecnologia a serviço da sua marca.",
    cta: "Iniciar projeto",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e tenho interesse em Site, Blog ou Landing Page.",
  },
  {
    id: "palco",
    group: "Capacitação",
    title: "O Palco",
    pitch: "Capacitação estratégica para eventos, times e lideranças que querem evoluir.",
    cta: "Quero saber mais",
    message:
      "Olá! Vim pelo site da A Flecha Pro. e gostaria de saber mais sobre Treinamentos e Palestras.",
  },
];

export const pillars = [
  {
    title: "Estratégia de Marca",
    body: "Posicionamento, direção estratégica, identidade e comunicação.",
  },
  {
    title: "Marketing Digital",
    body: "Geração de demanda, conteúdo, tráfego, branding e presença online.",
  },
  {
    title: "Conteúdo Estratégico",
    body: "Criação e produção alinhada ao propósito e ao funil de vendas.",
  },
  {
    title: "Comunicação Integrada",
    body: "Mensagem consistente em todos os canais e pontos de contato.",
  },
  {
    title: "Consultoria Estratégica",
    body: "Visão consultiva em tempo integral com diagnóstico e aceleração.",
  },
  {
    title: "Gestão de Projetos",
    body: "Execução com método, prazo, responsabilidade e excelência.",
  },
];

export const cases = [
  {
    title: "Desfile Legado",
    client: "Camargo Alfaiataria",
    body: "Desfile Legado no Theatro Municipal de SP.",
  },
  {
    title: "Range Rover Experience",
    client: "Jaguar Land Rover",
    body: "Experiência de evento com captação e direção estratégica.",
  },
  {
    title: "Track Day Ducati SP",
    client: "Ducati",
    body: "Cobertura no autódromo com direção estratégica.",
  },
  {
    title: "Companhia de Negócios",
    client: "Smart Talk",
    body: "Estratégia e conteúdo da Plenária.",
  },
  {
    title: "Conteúdo Mitsubishi",
    client: "Mitsubishi",
    body: "Produção de conteúdo para mídias digitais.",
  },
  {
    title: "BYD — Evento Promocional",
    client: "BYD · GrandBrasil",
    body: "Cobertura do lançamento na loja.",
  },
  {
    title: "JDR Agronegócios",
    client: "JDR",
    body: "Conteúdo institucional — a operação em 5 minutos.",
  },
  {
    title: "Ativação Banco do Brasil",
    client: "Banco do Brasil",
    body: "Captação e direção no Circuito de Rua.",
  },
  {
    title: "Gestão de Marca Grupo Perfetto",
    client: "Grupo Perfetto",
    body: "Posicionamento, demanda e produção de conteúdo.",
  },
  {
    title: "Comunicação Interna BMW",
    client: "BMW Brasil",
    body: "Audiovisual para comunicação interna e lançamento.",
  },
  {
    title: "Desfile Evolution",
    client: "Camargo Alfaiataria",
    body: "Desfile de moda masculina no WTC São Paulo.",
  },
  {
    title: "Posicionamento CashMobi",
    client: "CashMobi",
    body: "Posicionamento do time comercial para presença digital.",
  },
];

export const diff = {
  eyebrow: "O que nos diferencia",
  title: "O problema nunca foi marketing.",
  subtitle: "Foi a ausência de estratégia e direção.",
  market: [
    "Múltiplos fornecedores sem integração",
    "Execução antes da estratégia",
    "Relatório de alcance e engajamento",
    "Promessa de visibilidade",
    "Rotatividade de equipe",
    "Não entendem setor, negócio e propósito",
  ],
  us: [
    "Um Hub. Um ponto de contato. Uma direção.",
    "Estratégia definida antes de qualquer ação",
    "Resultado conectado ao objetivo de negócio",
    "Compromisso com direção e impacto real",
    "Parceria de longo prazo com memória do negócio",
    "Diagnóstico profundo antes de qualquer proposta",
  ],
  values: [
    "Verdade acima da conveniência",
    "Responsabilidade acima de pressa",
    "Propósito acima de performance vazia",
  ],
};

export const purpose = {
  eyebrow: "Nossa razão de existir",
  title: "Empresas falam muito, mas dizem pouco.",
  highlight: "Existimos para mudar isso.",
  body: "Acreditamos que marcas fortes se constroem com estratégia, consistência e presença. Que comunicação deve ser simples, verdadeira e eficiente. Que o trabalho com excelência edifica ambientes, pessoas e empresas.",
  mission:
    "Existimos para empresas que desejam prosperar com verdade, ética e intenção.",
};

export const faq = [
  {
    q: "Qual a diferença entre A Flecha Pro. e uma agência tradicional?",
    a: "Agência entrega execução. Nós entregamos direção. Antes de qualquer ação entendemos sua empresa, definimos o alvo, a estratégia e o caminho. Você fala com um ponto de contato — nós coordenamos o resto.",
  },
  {
    q: "Como funciona o processo antes de fechar um projeto?",
    a: "Nenhuma proposta é feita sem diagnóstico. Começamos pela Consultoria Express com até 1h30 para entender negócio, desafios e objetivos. Só depois montamos o que faz sentido.",
  },
  {
    q: "Preciso contratar todas as soluções de uma vez?",
    a: "Pode começar por uma. A maioria entra pela Consultoria Express e expande conforme a parceria evolui. Não há pacote obrigatório — só o que faz sentido para o seu momento.",
  },
  {
    q: "A Flecha Pro. substitui ou complementa o que já tenho?",
    a: "Os dois são possíveis. Se já tem um time, atuamos como reforço estratégico. Se a estrutura atual não entrega, entramos com soluções do ecossistema. O diagnóstico define o caminho.",
  },
  {
    q: "Como começar a trabalhar com A Flecha Pro.?",
    a: "Pelo WhatsApp. Uma conversa para entender seu momento. O próximo passo natural é a Consultoria Express — diagnóstico real antes de qualquer proposta.",
  },
  {
    q: "Vocês entendem o meu setor?",
    a: "Nosso processo começa pelo diagnóstico do setor, público e concorrência. Já atendemos BMW, Ducati, Bayer, Mitsubishi e muitas outras. Cada estratégia é construída do zero.",
  },
];

export const cta = {
  title: "Sua flecha já está pronta.",
  subtitle: "Falta definirmos o alvo.",
  body: "Uma conversa. Um diagnóstico. Uma direção.",
  primary: {
    label: "Quero definir meu alvo",
    href: waLink(
      "Olá! Vim pelo site da A Flecha Pro. e quero definir o alvo da minha empresa.",
    ),
  },
  secondary: {
    label: "Solicitar apresentação",
    href: waLink(
      "Olá! Vim pelo site da A Flecha Pro. e gostaria de solicitar a apresentação comercial completa.",
    ),
  },
};

export const guideStages = [
  { id: "topo", label: "Mirar" },
  { id: "hub", label: "Hub" },
  { id: "metodo", label: "Método" },
  { id: "alvo", label: "Alvo" },
  { id: "ecossistema", label: "Ecossistema" },
  { id: "flechas", label: "Cases" },
  { id: "contato", label: "Lançar" },
];
