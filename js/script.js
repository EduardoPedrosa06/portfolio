// ============================================
// PROJETOS (HÉLICE)
// ============================================

// ===== 1. ELEMENTOS DA PÁGINA =====
const palco = document.querySelector('.palco');
const helice = document.querySelector('.helice');
const caixa = document.querySelector('.detalhes');
const caixaNumero = document.querySelector('.detalhes__numero');
const caixaNome = document.querySelector('.detalhes__nome');
const caixaImagem = document.querySelector('.detalhes__imagem');
const caixaDescricao = document.querySelector('.detalhes__descricao');
const caixaLink = document.querySelector('.detalhes__link');
const caixaTecnologias = document.querySelector('.detalhes__tecnologias');
if (palco){
// ===== 2. CONFIGURAÇÕES DA ESPIRAL =====
const itensPorVolta = Math.min(8, Math.max(3, projetos.length));
const passoAngulo = 360 / itensPorVolta;
const passoAltura = Math.min(40, 420 / Math.max(1, projetos.length - 1));
let raio = 260; // recalculado conforme o tamanho da tela

// ===== 3. ESTADO DA ANIMAÇÃO =====
let rotacao = 0;
let velocidade = 0.15;
let alvo = null;       // ângulo para onde a hélice deve ir ao selecionar
let arrastando = false;
let moveu = false;
let inicioX = 0;
let ultimoX = 0;

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  velocidade = 0;
}

// ===== 4. CRIAR OS CARDS A PARTIR DOS DADOS =====
projetos.forEach((projeto, i) => {
  const numero = String(i + 1).padStart(2, '0');

  const card = document.createElement('button');
  card.className = 'helice__item';
  card.innerHTML = `
    <span class="helice__numero">${numero}</span>
    <span class="helice__nome">${projeto.nome}</span>
  `;

  // se o projeto tiver imagem, ela vira o fundo do card
  if (projeto.imagem) {
    card.classList.add('helice__item--imagem');
    card.style.backgroundImage =
      `linear-gradient(to top, rgba(2, 10, 23, 0.9), rgba(2, 10, 23, 0.1)),
       url(assets/projetos/${projeto.imagem})`;
  }
  card.dataset.angulo = i * passoAngulo;

  card.addEventListener('click', () => {
    if (moveu) return; // foi um arraste, não um clique
    selecionar(i, card);
  });

  card.addEventListener('focus', () => {
    const angulo = Number(card.dataset.angulo);
    const voltas = Math.round((rotacao - angulo) / 360);
    alvo = angulo + voltas * 360;
  });

  helice.appendChild(card);
});

const cards = document.querySelectorAll('.helice__item');

// Posiciona os cards na espiral (e reposiciona se a tela mudar de tamanho)
function posicionarCards() {
  raio = Math.min(260, palco.clientWidth * 0.42);

  cards.forEach((card, i) => {
    const angulo = Number(card.dataset.angulo);
    const altura = (i - (cards.length - 1) / 2) * passoAltura;
    card.style.transform =
      `translateY(${altura}px) rotateY(${angulo}deg) translateZ(${raio}px)`;
  });
}

posicionarCards();
window.addEventListener('resize', posicionarCards);

// ===== 5. MOSTRAR O PROJETO NA CAIXA =====
function selecionar(indice, card) {
  const projeto = projetos[indice];

  caixaNumero.textContent = `PROJETO ${String(indice + 1).padStart(2, '0')}`;
  caixaNome.textContent = projeto.nome;
  caixaDescricao.textContent = projeto.descricao;

  // tecnologias usadas (etiquetas)
  caixaTecnologias.innerHTML = '';
  (projeto.tecnologias || []).forEach((nome) => {
    const item = document.createElement('li');
    item.className = 'habilidades__item';
    item.textContent = nome;
    caixaTecnologias.appendChild(item);
  });

  // imagem do projeto (só aparece se o projeto tiver uma)
  if (projeto.imagem) {
    caixaImagem.src = `assets/projetos/${projeto.imagem}`;
    caixaImagem.alt = `Imagem do projeto ${projeto.nome}`;
    caixaImagem.hidden = false;
  } else {
    caixaImagem.hidden = true;
  }
  // botão de link (só aparece se o projeto tiver um link)
  if (projeto.link) {
    caixaLink.href = projeto.link;
    caixaLink.textContent = projeto.textoLink || 'Ver código no GitHub →';
    caixaLink.hidden = false;
  } else {
    caixaLink.hidden = true;
  }

  // reinicia a animação de entrada da caixa
  caixa.classList.remove('trocando');
  void caixa.offsetWidth;
  caixa.classList.add('trocando');

  // marca o card ativo
  cards.forEach((c) => c.classList.remove('ativo'));
  card.classList.add('ativo');

  // gira a hélice até o card ficar de frente
  const anguloCard = Number(card.dataset.angulo);
  const voltas = Math.round((rotacao - anguloCard) / 360);
  alvo = anguloCard + voltas * 360;
}

// ===== 6. ANIMAÇÃO =====
function animar() {
  if (alvo !== null) {
    rotacao += (alvo - rotacao) * 0.08;   // aproxima suavemente do alvo
  } else if (!arrastando) {
    rotacao += velocidade;               // giro automático
  }

  helice.style.transform = `rotateX(-10deg) rotateY(${-rotacao}deg)`;

  cards.forEach((card) => {
    const relativo = (Number(card.dataset.angulo) - rotacao) * Math.PI / 180;
    const frente = (Math.cos(relativo) + 1) / 2;
    card.style.opacity = 0.15 + frente * 0.85;
    card.style.pointerEvents = frente > 0.5 ? 'auto' : 'none'; // só os da frente são clicáveis
  });

  if (animando) requestAnimationFrame(animar);
}

// só anima quando a seção de projetos está visível na tela
let animando = false;

new IntersectionObserver(([entrada]) => {
  if (entrada.isIntersecting && !animando) {
    animando = true;
    requestAnimationFrame(animar);
  } else if (!entrada.isIntersecting) {
    animando = false;
  }
}).observe(palco);

// ===== 7. ARRASTAR =====
palco.addEventListener('pointerdown', (e) => {
  arrastando = true;
  moveu = false;
  inicioX = e.clientX;
  ultimoX = e.clientX;
});

window.addEventListener('pointermove', (e) => {
  if (!arrastando) return;

  if (Math.abs(e.clientX - inicioX) > 5) {
    moveu = true;
    alvo = null; // o usuário assumiu o controle: volta ao giro livre
  }

  rotacao -= (e.clientX - ultimoX) * 0.3;
  ultimoX = e.clientX;
});

// pointerup: soltou o mouse/dedo
// pointercancel: o celular "roubou" o toque (ex.: rolagem da página)
['pointerup', 'pointercancel'].forEach((evento) => {
  window.addEventListener(evento, () => {
    arrastando = false;
  });
});
}

// ============================================
// FORMAÇÃO & CERTIFICADOS
// ============================================

const listaCertificados = document.querySelector('.formacao__lista');
const destaques = document.querySelector('.formacao__destaques');
if (destaques){
// Cria um card em destaque para cada item de "formacao" (dados.js)
formacao.forEach((item) => {
  const card = document.createElement('article');
  card.className = 'formacao__card';

  card.innerHTML = `
    <p class="formacao__status"></p>
    <h3 class="formacao__curso"></h3>
    <p class="formacao__instituicao"></p>
    <p class="formacao__descricao"></p>
  `;
  card.querySelector('.formacao__status').textContent = item.status;
  card.querySelector('.formacao__curso').textContent = item.curso;
  card.querySelector('.formacao__instituicao').textContent = `${item.instituicao} · ${item.periodo}`;
  card.querySelector('.formacao__descricao').textContent = item.descricao;

  destaques.appendChild(card);
});

const modal = document.querySelector('#modal-certificado');
const modalConteudo = document.querySelector('.modal__conteudo');
const botaoFechar = document.querySelector('.modal__fechar');

// Cria uma linha da lista para cada item de "certificados" (dados.js)
certificados.forEach((curso) => {
  const item = document.createElement('li');
  const botao = document.createElement('button');
  botao.className = 'certificado';

  botao.innerHTML = `
    <span class="certificado__nome"></span>
    <span class="certificado__info"></span>
    <span class="certificado__ver">${curso.arquivo ? 'Ver →' : 'Em andamento'}</span>
  `;
  botao.querySelector('.certificado__nome').textContent = curso.nome;
  botao.querySelector('.certificado__info').textContent = `${curso.instituicao} · ${curso.ano}`;

  if (curso.arquivo) {
    botao.addEventListener('click', () => abrirCertificado(curso));
  } else {
    botao.disabled = true; // sem arquivo: não abre nada
  }

  item.appendChild(botao);
  listaCertificados.appendChild(item);
});

// Mostra o certificado: imagem no modal; PDF no modal (computador) ou em nova aba (celular)
function abrirCertificado(curso) {
  const caminho = `assets/certificados/${curso.arquivo}`;

  if (curso.arquivo.endsWith('.pdf')) {
    // no celular, PDF dentro da página não funciona: abre numa aba nova
    if (window.innerWidth < 800) {
      window.open(caminho, '_blank');
      return;
    }
    modalConteudo.innerHTML = `<iframe src="${caminho}" title="${curso.nome}"></iframe>`;
  } else {
    modalConteudo.innerHTML = `<img src="${caminho}" alt="Certificado: ${curso.nome}">`;
  }

  modal.showModal();
}

botaoFechar.addEventListener('click', () => modal.close());

// fecha ao clicar fora do certificado (no fundo escuro)
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});
}
// ============================================
// HABILIDADES
// ============================================

const grade = document.querySelector('.habilidades__grade');
if (grade){
habilidades.forEach((bloco) => {
  const grupo = document.createElement('div');
  grupo.className = 'habilidades__grupo';

  const titulo = document.createElement('h3');
  titulo.className = 'habilidades__titulo';
  titulo.textContent = bloco.grupo;

  const lista = document.createElement('ul');
  lista.className = 'habilidades__lista';

  bloco.itens.forEach((nome) => {
    const item = document.createElement('li');
    item.className = 'habilidades__item';
    item.textContent = nome;
    lista.appendChild(item);
  });

  grupo.appendChild(titulo);
  grupo.appendChild(lista);
  grade.appendChild(grupo);
});
}
// ============================================
// ANIMAÇÃO AO ROLAR
// ============================================

const secoes = document.querySelectorAll('.secao');

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
      observador.unobserve(entrada.target); // anima só uma vez
    }
  });
}, { threshold: 0.15 });

secoes.forEach((secao) => {
  secao.classList.add('revelar');
  observador.observe(secao);
});

// ============================================
// SOBRE MIM
// ============================================

const sobreTexto = document.querySelector('.sobre__texto');
const sobreLista = document.querySelector('.sobre__lista');
if (sobreTexto){
sobre.paragrafos.forEach((texto) => {
  const p = document.createElement('p');
  p.textContent = texto;
  sobreTexto.appendChild(p);
});

sobre.interesses.forEach((interesse) => {
  const item = document.createElement('li');
  item.className = 'sobre__item';
  item.innerHTML = `
    <span class="sobre__item-titulo"></span>
    <span class="sobre__item-descricao"></span>
  `;
  item.querySelector('.sobre__item-titulo').textContent = interesse.titulo;
  item.querySelector('.sobre__item-descricao').textContent = interesse.descricao;
  sobreLista.appendChild(item);
});
}
// ============================================
// COPIAR EMAIL
// ============================================

document.querySelectorAll('.copiar-email').forEach((botao) => {
  const acao = botao.querySelector('.copiar-email__acao');
  const textoOriginal = acao.textContent;
  const status = botao.querySelector('.copiar-email__status');

  botao.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.email);
      acao.textContent = textoOriginal === 'copiar' ? 'copiado ✓' : 'Copiado ✓';
      botao.classList.add('copiado');
    } catch {
      window.location.href = `mailto:${botao.dataset.email}`;
      return;
    }

    setTimeout(() => {
      status.textContent = '';
      acao.textContent = textoOriginal;
      botao.classList.remove('copiado');
      status.textContent = 'E-mail copiado para a área de transferência.';
    }, 2000);
  });
});