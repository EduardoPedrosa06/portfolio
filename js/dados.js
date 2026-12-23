// ================================================
// DADOS DO PORTFÓLIO
// Para adicionar ou alterar conteúdo, edite só este arquivo.
// ================================================

// ----- SOBRE MIM -----
// paragrafos: cada texto entre aspas vira um parágrafo.
// interesses: coisas suas fora da programação (3 ou 4 é o ideal).
const sobre = {
  paragrafos: [
    'Nasci e cresci em Recife. Durante muito tempo, o caminho esperado para mim era o de uma carreira tradicional, estável e previsível. Mas eu nunca me vi seguindo um roteiro pronto: queria construir algo meu.',
    'Encontrei isso na programação. Ela me dá autonomia para empreender, criar soluções que chegam a qualquer lugar e trabalhar com pessoas do mundo todo, conhecendo culturas diferentes da minha no caminho.',
    'Na gestão, o que me move não é dar ordens, mas entender o problema como um todo, tanto do grupo quanto de cada pessoa, e encontrar uma forma de resolvê-lo em que todos evoluam juntos. O back-end é onde estão os desafios que mais me prendem: quero entendê-lo por completo para conseguir explicá-lo e simplificá-lo para minha equipe, e assim fazer o projeto avançar com leveza.'
  ],
  interesses: [
    {
      titulo: 'Alvirrubro de berço',
      descricao: 'Cresci indo aos Aflitos com minha família para ver o Náutico. Hoje, cada jogo mistura saudade do passado com o carinho pelas memórias que continuo criando lá.'
    },
    {
      titulo: 'Marvel e Star Wars',
      descricao: 'Sou fã dos quadrinhos da Marvel (meu cachorro tem nome inspirado no Thor) e de Star Wars. Me fascina como esses universos unem o fantástico a temas reais e relevantes.'
    },
    {
      titulo: 'Viajar',
      descricao: 'Conhecer lugares é, para mim, conhecer novas formas de pensar. Entender pontos de vista diferentes do meu é um dos meus maiores propósitos.'
    }
  ]
};

// ----- FORMAÇÃO (aparece em destaque, no topo da seção) -----
// status: por exemplo 'Em andamento', 'Concluído' ou 'Trancado'
const formacao = [
  {
    curso: 'Graduação em Ciência da Computação',
    instituicao: 'CESAR School',
    periodo: '2026 – 2030',
    status: 'Em andamento',
    descricao: 'Estudo os fundamentos da computação (lógica, algoritmos, sistemas e bancos de dados) e busco unir essa base técnica à gestão: planejar, priorizar e entregar projetos.'
  }
];

// ----- CERTIFICADOS -----
// arquivo: nome do arquivo dentro de assets/certificados/ (.jpg, .png ou .pdf)
//          deixe '' (vazio) se ainda não tiver certificado (ex.: curso em andamento)
// Prefira imagens (.jpg ou .png). Use .pdf só para certificados com 2 páginas.
// Nomes de arquivo: minúsculas, sem acento, sem espaço (use hífen).
const certificados = [
  {
    nome: 'JavaScript Essentials 1',
    instituicao: 'Cisco Networking Academy · CESAR School',
    ano: '2026',
    arquivo: 'cisco-javascript-essentials.jpg'
  },
  {
    nome: 'Python Essentials 1',
    instituicao: 'Cisco Networking Academy',
    ano: '2026',
    arquivo: 'cisco-python-essentials.jpg'
  },
  {
    nome: 'Excel',
    instituicao: 'Alura',
    ano: '2026',
    arquivo: 'trilha-excel-alura.pdf'
  }
];

// ----- HABILIDADES -----
// Cada grupo tem um título e uma lista de itens.
// Deixe apenas o que você realmente usa: em entrevistas, perguntam sobre o que está aqui.
const habilidades = [
  {
    grupo: 'Back-end',
    itens: ['C#', '.NET', 'ASP.NET Core', 'Python']
  },
  {
    grupo: 'Outras linguagens',
    itens: ['C/C++', 'JavaScript', 'HTML', 'CSS']
  },
  {
    grupo: 'Gestão',
    itens: ['Scrum', 'Kanban', 'GitHub Projects', 'Notion']
  },
  {
    grupo: 'Ferramentas',
    itens: ['Git', 'GitHub', 'VS Code', 'Arduino', 'Figma']
  }
];

// ----- PROJETOS -----
// A ordem da lista é a ordem da hélice (o primeiro vira o 01).
// imagem: nome do arquivo dentro de assets/projetos/ (logo, print ou design)
//         deixe '' (vazio) se o projeto ainda não tiver imagem
// textoLink: opcional; texto do botão. Sem ele, aparece "Ver código no GitHub →".
const projetos = [
  {
    nome: 'Alô Recife',
    descricao: 'Projeto Destaque do 1º período na Mostra TechDesign da CESAR School. Desenvolvido em equipe com alunos de Ciência da Computação e Design, o Alô Recife transforma orelhões desativados em totenfones: totens interativos, acessíveis em 4 idiomas, que fazem algumas perguntas e recomendam o passeio ideal para cada perfil, dos pontos turísticos clássicos aos cantinhos pouco conhecidos. A interface roda em HTML, CSS, JavaScript e Python, conectada a um Arduino UNO que liga os botões físicos à tela.',
    imagem: 'alo-recife.webp',
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Python', 'Arduino'],
    link: 'https://sites.google.com/cesar.school/projeto-1-g10/home',
    textoLink: 'Visitar site do projeto →'
  },
  {
    nome: 'SentinelaLog',
    descricao: 'Sistema de cibersegurança em Python que monitora acessos em laboratórios de informática e classifica cada um como normal, suspeito ou crítico, explicando o motivo. Os registros são imutáveis e protegidos por um selo de integridade encadeado, inspirado em cadeias de hash, que denuncia qualquer alteração. Inclui auditoria completa, bloqueio automático após falhas e um assistente de IA para explicar os riscos.',
    imagem: 'sentinelalog.webp',
    tecnologias: ['Python', 'Groq API'],
    link: 'https://github.com/joaofilipe23/Repositorio-do-Projeto-SentinelaLog'
  },
  {
    nome: 'Edge of Adventure',
    descricao: 'Jogo de aventura em estilo retrô, desenvolvido em grupo com Bitsy Tuxedo e inspirado no universo de Hora de Aventura. O Rei Gelado roubou a torta da Princesa Jujuba, e o jogador controla o Jake para recuperá-la: explorando salas, conversando com personagens, coletando itens e resolvendo quebra-cabeças de diálogo até o confronto final. Fiquei responsável por programar os personagens e suas interações com os objetos do jogo, além de delegar as tarefas da equipe.',
    imagem: 'edge-of-adventure.webp',
    tecnologias: ['Bitsy', 'Tuxedo'],
    link: 'https://bernardo-filho.itch.io/edge-of-adventure-2026',
    textoLink: 'Jogar no itch.io →'
  }
];