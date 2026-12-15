export interface GameBenchmark {
  id: 'cs2' | 'valorant' | 'fortnite' | 'notebook';
  label: string;
  subtitle: string;
  badge: string;
  image: string;
  before: {
    avgFps: number;
    low1: number;
    frameTime: number;
    temp: number;
    status: string;
    alerts: string[];
  };
  after: {
    avgFps: number;
    low1: number;
    frameTime: number;
    temp: number;
    gainAvg: string;
    gainLow1: string;
    gainFrameTime: string;
    gainTemp: string;
    status: string;
    tags: string[];
  };
}

export interface PlanItem {
  id: 'engine' | 'express' | 'pro';
  code: string;
  name: string;
  tagline: string;
  badge: string;
  featured?: boolean;
  isBeta?: boolean;
  price: string;
  priceRangeNote: string;
  duration: string;
  delivery: string;
  description: string;
  features: string[];
  idealFor: string;
  ctaLabel: string;
  whatsappPreset: string;
}

export const BRAND_CONFIG = {
  name: 'VORTEX TUNE',
  shortName: 'VORTEX',
  accentName: 'TUNE',
  handle: '@vortextune.gg',
  seoName: 'VORTEX TUNE | FPS Boost • Otimização PC',
  sloganPrimary: 'Seu PC não é fraco. Só está mal configurado.',
  sloganSecondary: 'Mais 1% Low. Menos Input Lag. Zero achismo.',
  credential: 'B.SC. CIÊNCIA DA COMPUTAÇÃO',
  // WhatsApp oficial (DDI + DDD + Número)
  whatsappNumber: '5585996630561',
  whatsappDisplay: '(85) 99663-0561',
  socials: {
    instagram: 'https://www.instagram.com/vortextune.gg/',
    tiktok: 'https://www.tiktok.com/@vortextune.gg',
    discord: '#diagnostico',
  },
  instagramBio: [
    '🎓 Cientista da Computação',
    '⚡ +1% Low e -Input Lag (CS2 • Val • Fort)',
    '🛠️ Software + Otimização Remota',
    '👇 Diagnóstico GRÁTIS no WhatsApp',
  ],
  highlights: [
    { code: 'FPS', label: 'ANTES/DEPOIS', desc: 'Benchmarks reais de 1% Low e frame-time' },
    { code: '★', label: 'FEEDBACKS', desc: 'Relatos reais de jogadores no WhatsApp' },
    { code: '⚙', label: 'COMO FUNCIONA', desc: 'Backup, processo seguro e transparência' },
    { code: 'EXE', label: 'SOFTWARE', desc: 'Bastidores e acesso ao Vortex Engine' },
    { code: '01', label: 'DICAS FPS', desc: 'Ajustes práticos gratuitos e guias rápidos' },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const GAME_BENCHMARKS: GameBenchmark[] = [
  {
    id: 'cs2',
    label: 'CS2',
    subtitle: 'MIRAGE // COMPETITIVO 5V5',
    badge: 'PRO + BIOS',
    image: '/assets/game-cs2-official.png',
    before: {
      avgFps: 284,
      low1: 112,
      frameTime: 11.4,
      temp: 84,
      status: 'FRAME-TIME INSTÁVEL // STUTTER NA TROCAÇÃO',
      alerts: ['DPC LATENCY SPIKE', 'MIRA PESADA +18ms', '1% LOW INSTÁVEL'],
    },
    after: {
      avgFps: 446,
      low1: 241,
      frameTime: 4.1,
      temp: 70,
      gainAvg: '+57%',
      gainLow1: '+115%',
      gainFrameTime: '-64%',
      gainTemp: '-14°C',
      status: 'TELEMETRIA ESTABILIZADA // VORTEX TUNE',
      tags: ['ZERO STUTTER', 'USB POLLING LIMPO', 'XMP/EXPO ATIVO'],
    },
  },
  {
    id: 'valorant',
    label: 'VALORANT',
    subtitle: 'RANKED // ALVO 240Hz+',
    badge: 'PRO + BIOS',
    image: '/assets/game-valorant-official.png',
    before: {
      avgFps: 310,
      low1: 148,
      frameTime: 9.2,
      temp: 81,
      status: 'QUEDAS EM UTILS & EXECS // INPUT LAG ALTO',
      alerts: ['C-STATES ATIVO', 'DRIVER BLOATWARE', 'DELAY NO FLICK'],
    },
    after: {
      avgFps: 498,
      low1: 312,
      frameTime: 3.2,
      temp: 68,
      gainAvg: '+61%',
      gainLow1: '+111%',
      gainFrameTime: '-65%',
      gainTemp: '-13°C',
      status: 'FLUÊNCIA COMPETITIVA // VANGUARD 100% OK',
      tags: ['1% LOW > 240Hz', 'VANGUARD SEGURO', '-58% INPUT LAG'],
    },
  },
  {
    id: 'fortnite',
    label: 'FORTNITE',
    subtitle: 'ENDGAME // MODO DESEMPENHO',
    badge: 'PRO + BIOS',
    image: '/assets/game-fortnite-official.png',
    before: {
      avgFps: 215,
      low1: 94,
      frameTime: 14.1,
      temp: 85,
      status: 'HITCHING NA BUILD FIGHT // RAM EM 2133MHz',
      alerts: ['MICRO-STUTTER', 'RAM FORA DO XMP', 'CPU BOUND DROP'],
    },
    after: {
      avgFps: 358,
      low1: 218,
      frameTime: 4.6,
      temp: 71,
      gainAvg: '+67%',
      gainLow1: '+132%',
      gainFrameTime: '-67%',
      gainTemp: '-14°C',
      status: 'ENDGAME LISO // ZERO HITCHING',
      tags: ['BUILD INSTANTÂNEA', 'RAM OTIMIZADA', 'SHADER CACHE LIMPO'],
    },
  },
  {
    id: 'notebook',
    label: 'NOTEBOOK',
    subtitle: 'THERMAL & ENERGIA // 60 → 120 FPS',
    badge: 'VIDA ÚTIL + FPS',
    image: '/assets/notebook-cutout.png',
    before: {
      avgFps: 60,
      low1: 38,
      frameTime: 16.6,
      temp: 91,
      status: 'THERMAL THROTTLING ATIVO // 91°C',
      alerts: ['91°C SUPER-AQUECENDO', '60 FPS TRAVADO', '16.6ms DELAY'],
    },
    after: {
      avgFps: 120,
      low1: 98,
      frameTime: 6.8,
      temp: 72,
      gainAvg: '+100%',
      gainLow1: '+158%',
      gainFrameTime: '-59%',
      gainTemp: '-19°C',
      status: 'PLACA PROTEGIDA // 120 FPS ESTÁVEL',
      tags: ['PLACA PROTEGIDA ✓', 'BATERIA SAUDÁVEL ✓', 'CPU FRIA ✓'],
    },
  },
];

export const FOUR_BOTTLENECKS = [
  {
    code: '01',
    title: 'ENERGIA & C-STATES DO WINDOWS',
    metric: '-38% CLOCK NA TROCAÇÃO',
    description:
      'O plano de energia padrão estaciona núcleos da CPU e reduz tensão em milissegundos de pausa. Na hora do clutch, o processador demora para acordar e seu 1% Low despenca.',
  },
  {
    code: '02',
    title: 'LATÊNCIA DPC & DRIVERS INCHADOS',
    metric: '+14ms INPUT LAG OCULTO',
    description:
      'Drivers cheios de telemetria, overlays e serviços invisíveis criam filas de interrupção no Kernel. O contador marca 300 FPS, mas seu mouse parece pesado e atrasado.',
  },
  {
    code: '03',
    title: 'MEMÓRIA RAM & BIOS DE FÁBRICA',
    metric: '2133MHz CAPANDO A CPU',
    description:
      'Milhares de PCs de R$ 5.000+ rodam memória RAM na frequência mínima de fábrica sem XMP/EXPO e sem Resizable BAR — um gargalo brutal em jogos competitivos CPU-bound.',
  },
  {
    code: '04',
    title: 'BLOATWARE & THERMAL THROTTLING',
    metric: '88°C+ CORTANDO FPS',
    description:
      'Processos em segundo plano somados a curvas térmicas ruins fazem PCs e notebooks ultrapassarem 85°C–91°C, forçando o hardware a derrubar clocks e reduzindo a vida útil da placa.',
  },
];

export const AUTHORITY_PILLARS = [
  {
    code: 'OS // 01',
    title: 'Sistemas Operacionais',
    subtitle: 'Escalonador, Prioridade de Kernel & Serviços',
    description:
      'Nada de copiar .bat às cegas. Entendemos exatamente qual processo compete por interrupção de CPU e quais serviços do Windows podem ser ajustados sem quebrar estabilidade ou anti-cheats.',
  },
  {
    code: 'ARCH // 02',
    title: 'Arquitetura & BIOS/UEFI',
    subtitle: 'Hierarquia de Cache, XMP/EXPO & Controle Térmico',
    description:
      'Ajuste fino de perfil de memória, C-States, Resizable BAR e curva de ventilação respeitando os limites seguros do fabricante — mais performance mantendo o hardware frio e protegido.',
  },
  {
    code: 'NET // 03',
    title: 'Latência DPC & Rede',
    subtitle: 'USB Polling, Fila de Interrupção & Pilha TCP/IP',
    description:
      'Redução real do tempo entre o clique do mouse e o frame desenhado no monitor. Foco obsessivo em Frame-Time linear (ms) e 1% Low consistente em momentos decisivos.',
  },
];

export const PLANS: PlanItem[] = [
  {
    id: 'engine',
    code: 'NÍVEL 01 // SAAS GUIADO',
    name: 'VORTEX ENGINE',
    tagline: 'Software Proprietário com Chave de Acesso',
    badge: 'LISTA BETA',
    isBeta: true,
    price: 'R$ 59',
    priceRangeNote: 'Faixa de lançamento R$ 49–79 · Sem mensalidade oculta',
    duration: 'Execução guiada em ~5 min',
    delivery: 'Chave de acesso (.exe) + Guia',
    description:
      'Nosso software próprio desenvolvido em Ciência da Computação para quem quer otimização segura e reversível gastando menos — você clica nos módulos e o sistema aplica automaticamente.',
    features: [
      'Chave de acesso individual ao Vortex Engine (.exe)',
      'Interface guiada por cliques (sem comandos no terminal)',
      'Ponto de Restauração criado automaticamente antes de tudo',
      'Ajuste seguro de energia, serviços do Windows e latência base',
      'Perfis dedicados para CS2, Valorant, Fortnite e Notebooks',
      '100% reversível — zero scripts piratas ou alterações destrutivas',
    ],
    idealFor: 'Quem busca custo-benefício máximo e autonomia segura em 1 clique.',
    ctaLabel: 'GARANTIR ACESSO BETA',
    whatsappPreset: 'Vortex Engine (Software Guiado — R$ 59)',
  },
  {
    id: 'express',
    code: 'NÍVEL 02 // 1 A 1 REMOTO',
    name: 'EXPRESS 1 A 1',
    tagline: 'Ajuste Manual Ao Vivo (Sem Mexer em BIOS)',
    badge: '100% REMOTO',
    price: 'R$ 149',
    priceRangeNote: 'Pagamento único · Faixa R$ 119–169 · Agendamento direto',
    duration: '~35 a 45 minutos ao vivo',
    delivery: 'Acesso remoto seguro (AnyDesk / RustDesk)',
    description:
      'Atendimento individual direto na sua máquina com você acompanhando cada clique em tempo real. Ideal para destravar FPS, limpar drivers e cortar input lag sem precisar entrar na BIOS.',
    features: [
      'Diagnóstico ao vivo dos gargalos de Windows, CPU e GPU',
      'Backup completo + Ponto de Restauração obrigatório',
      'Limpeza profunda de bloatware e serviços pesados do Windows',
      'Instalação limpa de driver de vídeo (DDU + NVCleanstall)',
      'Otimização de Rede, USB Polling e redução de DPC Latency',
      'Perfil sob medida para CS2, Valorant, Fortnite ou Notebook',
      'Suporte direto de 7 dias no WhatsApp pós-otimização',
    ],
    idealFor: 'Quem quer um especialista ajustando o sistema ao vivo com rapidez e zero risco.',
    ctaLabel: 'AGENDAR EXPRESS NO WHATSAPP',
    whatsappPreset: 'Otimização Express 1 a 1 (R$ 149)',
  },
  {
    id: 'pro',
    code: 'NÍVEL 03 // VIP COMPLETO',
    name: 'PRO + BIOS / RAM',
    tagline: 'Limite Físico Seguro + Relatório Antes/Depois',
    badge: '★ RECOMENDADO',
    featured: true,
    price: 'R$ 269',
    priceRangeNote: 'Pagamento único · Faixa R$ 229–299 · Suporte VIP 30 dias',
    duration: '~60 a 90 minutos ao vivo',
    delivery: 'Remoto completo + Call guiada na BIOS',
    description:
      'Nossa otimização definitiva para jogadores competitivos e setups exigentes. Inclui tudo da Express + call guiada na BIOS/UEFI para liberar RAM, controle térmico e estabilidade máxima.',
    features: [
      'Tudo incluído na Otimização Express 1 a 1',
      'Call guiada em tempo real dentro da BIOS / UEFI',
      'Configuração segura de XMP / EXPO, timings e Resizable BAR',
      'Ajuste fino de energia da CPU, PBO e C-States (sem perder garantia)',
      'Curva personalizada de fans e controle térmico (-°C em carga)',
      'Teste real de estabilidade e estresse em jogo competitivo',
      'Relatório Técnico Antes vs. Depois (AVG, 1% Low, ms, °C)',
      'Suporte prioritário de 30 dias no WhatsApp',
    ],
    idealFor: 'Quem joga ranqueado/competitivo e quer extrair 100% de 1% Low e fluidez do hardware.',
    ctaLabel: 'AGENDAR PRO + BIOS',
    whatsappPreset: 'Otimização Pro + BIOS/RAM (R$ 269)',
  },
];

export const COMPETITOR_MATRIX = [
  {
    criterion: 'Formação & Base Técnica',
    packs: 'Scripts .bat/.reg copiados sem critério',
    market: 'Perfis anônimos sem formação técnica comprovada',
    vortex: 'Fundador formado em Ciência da Computação (SO, Arquitetura & Redes)',
  },
  {
    criterion: 'Escada de Soluções',
    packs: 'Arquivo solto arriscado — tudo igual para qualquer PC',
    market: 'Apenas serviço manual 1 a 1 preso em agenda e ticket único',
    vortex: 'Software Próprio (Vortex Engine) + Express 1 a 1 + Pro com BIOS/RAM',
  },
  {
    criterion: 'Segurança & Reversibilidade',
    packs: 'Alto risco de corromper Windows, áudio ou rede',
    market: 'Depende do técnico; raramente entrega reversão limpa',
    vortex: 'Ponto de Restauração obrigatório antes de qualquer clique (100% reversível)',
  },
  {
    criterion: 'Métricas de Comprovação',
    packs: 'Nenhuma validação real',
    market: 'Foco superficial em pico de FPS médio no menu/mapa vazio',
    vortex: 'Telemetria real: AVG FPS + 1% Low + Frame-Time (ms) + Temperatura (°C)',
  },
  {
    criterion: 'Notebooks & Vida Útil',
    packs: 'Pode travar ventoinhas ou agravar superaquecimento',
    market: 'Pouca atenção à saúde térmica e throttling de notebooks',
    vortex: 'Redução de thermal throttling (91°C → 72°C) protegendo placa e bateria',
  },
  {
    criterion: 'Compatibilidade Anti-Cheat',
    packs: 'Risco frequente de erro no Vanguard / TPM / Secure Boot',
    market: 'Variável conforme script utilizado',
    vortex: '100% compatível com Vanguard, VAC, EAC, Ricochet e Faceit AC',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    tag: 'GRATUITAMENTE',
    title: 'Diagnóstico do seu Hardware',
    description:
      'Você manda sua config (CPU, GPU, RAM, Desktop ou Notebook) e qual jogo está travando no WhatsApp ou Direct. Analisamos se existe margem real antes de você gastar R$ 1.',
  },
  {
    step: '02',
    tag: 'SEGURANÇA ZERO RISCO',
    title: 'Backup & Ponto de Restauração',
    description:
      'Antes de alterar qualquer parâmetro, criamos um Ponto de Restauração completo do Windows e salvamos os perfis originais. Se quiser desfazer, volta em minutos.',
  },
  {
    step: '03',
    tag: 'ENGENHARIA APLICADA',
    title: 'Otimização Guiada ou 1 a 1',
    description:
      'Você escolhe o plano ideal: executa os módulos validados no Vortex Engine ou acompanha nossa engenharia ao vivo via acesso remoto (+ call na BIOS no plano Pro).',
  },
  {
    step: '04',
    tag: 'PROVA NUMÉRICA',
    title: 'Validação de Telemetria Real',
    description:
      'Comparamos AVG FPS, 1% Low, Frame-Time (ms) e temperaturas antes e depois. Você só termina o atendimento vendo o gráfico liso e a mira respondendo na hora.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como funciona a contratação agora que não há pagamento direto (Stripe) no site?',
    answer:
      'Nesta fase inicial operamos com atendimento consultivo direto via WhatsApp e Direct do Instagram (@vortextune.gg). Primeiro fazemos um Diagnóstico Gratuito de 5 minutos para confirmar o potencial real do seu PC ou notebook — só depois você escolhe e agenda o plano ideal com transparência total.',
  },
  {
    question: 'A otimização faz perder a garantia do meu PC ou notebook?',
    answer:
      'Não! Não abrimos a máquina, não removemos lacres e não aplicamos overclocks perigosos acima do limite térmico. Trabalhamos com engenharia de sistema operacional, drivers limpos, gestão inteligente de energia e perfis oficiais suportados pela placa-mãe (como XMP/EXPO). Em notebooks, a redução de temperatura inclusive ajuda a preservar a vida útil da placa e da bateria.',
  },
  {
    question: 'Existe algum risco de banimento no Valorant (Vanguard), CS2 (VAC), Faceit ou Fortnite?',
    answer:
      'Zero risco. Não injetamos nenhum arquivo, modificação ou DLL dentro dos jogos. Todos os ajustes são feitos a nível de Windows, drivers oficiais, pilha de rede, USB e BIOS — preservando 100% dos requisitos de segurança como TPM 2.0 e Secure Boot exigidos pelo Vanguard e Faceit.',
  },
  {
    question: 'Por que a Vortex Tune tem Software Próprio se critica "packs de FPS" da internet?',
    answer:
      'O problema nunca foi automação bem feita — o problema são scripts .bat/.reg piratas copiados do YouTube que rodam comandos cegos sem checar seu hardware e quebram recursos do Windows. O Vortex Engine é um software proprietário desenvolvido com base em Ciência da Computação que cria ponto de restauração automático e só aplica módulos seguros e validados. Já o serviço 1 a 1 vai ainda mais fundo no seu hardware específico e na BIOS.',
  },
  {
    question: 'Funciona em notebook gamer ou PC mais antigo sem placa top de linha?',
    answer:
      'Sim, e muitas vezes é onde a diferença é mais sentida! Notebooks sofrem muito com Windows inchado, limites agressivos de energia e thermal throttling (passando de 85°C–91°C e derrubando o clock). Nossa otimização destrava a fluidez (como sair de 60 travados para até 120 FPS estáveis dependendo do hardware), corta input lag e reduz a temperatura operacional.',
  },
  {
    question: 'Acesso remoto é seguro? Eu consigo ver tudo o que está sendo feito?',
    answer:
      '100% transparente. O acesso remoto via AnyDesk ou RustDesk só acontece com o código que você aprova na hora, você assiste cada ajuste em tempo real na sua tela e pode encerrar a conexão com um clique assim que terminarmos. Nenhuma senha ou arquivo pessoal é acessado.',
  },
];
