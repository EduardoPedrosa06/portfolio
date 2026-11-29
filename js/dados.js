// ================================================
// DADOS DO PORTFÓLIO
// Para adicionar ou alterar conteúdo, edite só este arquivo.
// ================================================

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
const certificados = [
  {
    nome: 'Python Essentials',
    instituicao: 'CISCO Academy',
    ano: '2026',
    arquivo: 'Python_Essentials_1.pdf'
  },
  {
    nome: 'Excel',
    instituicao: 'ALURA',
    ano: '2026',
    arquivo: 'Trilha  Excel - Inglês Alura.pdf'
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
    itens: ['Git', 'GitHub', 'VS Code', 'Arduino']
  }
];

// ----- PROJETOS -----
// A ordem da lista é a ordem da hélice (o primeiro vira o 01).
// imagem: nome do arquivo dentro de assets/projetos/ (logo, print ou design)
//         deixe '' (vazio) se o projeto ainda não tiver imagem
const projetos = [
  {
    nome: 'SentinelaLog',
    descricao: 'Sistema de cibersegurança em Python que monitora acessos em laboratórios de informática e classifica cada um como normal, suspeito ou crítico, explicando o motivo. Os registros são imutáveis e protegidos por um selo de integridade encadeado, inspirado em cadeias de hash, que denuncia qualquer alteração. Inclui auditoria completa, bloqueio automático após falhas e um assistente de IA para explicar os riscos.',
    imagem: 'SentinelaLog.jpeg',
    link: 'https://github.com/joaofilipe23/Repositorio-do-Projeto-SentinelaLog'
  },
  { nome: 'Projeto Dois',   
    descricao: 'Descrição do projeto dois.',   
    imagem: '', 
    link: 'https://github.com/EduardoPedrosa06'
   },
  { nome: 'Projeto Três',   descricao: 'Descrição do projeto três.',   link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Quatro', descricao: 'Descrição do projeto quatro.', link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Cinco',  descricao: 'Descrição do projeto cinco.',  link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Seis',   descricao: 'Descrição do projeto seis.',   link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Sete',   descricao: 'Descrição do projeto sete.',   link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Oito',   descricao: 'Descrição do projeto oito.',   link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Nove',   descricao: 'Descrição do projeto nove.',   link: 'https://github.com/EduardoPedrosa06' },
  { nome: 'Projeto Dez',    descricao: 'Descrição do projeto dez.',    link: 'https://github.com/EduardoPedrosa06' }
];