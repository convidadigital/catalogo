/* ============================================================
   CONVIDA DIGITAL — DADOS DOS MODELOS
   Para adicionar um novo convite, basta incluir um novo objeto
   neste array seguindo a mesma estrutura.
============================================================ */
const CONVITES = [
  // ---------- CONVITES INFANTIS ----------
  {
    categoria: "infantil",
    categoriaLabel: "Convites Infantis",
    nome: "Convite Interativo Premium",
    descricao: "Um convite interativo completo, com design personalizado, informações do evento e botões para facilitar a experiência dos convidados.",
    link: "https://convidei.site/givana1aninho"
  },
  {
    categoria: "infantil",
    categoriaLabel: "Convites Infantis",
    nome: "Convite Musical",
    descricao: "Um modelo delicado e envolvente, acompanhado de música para tornar o convite ainda mais especial e emocionante.",
    link: "https://convidei.site/jardimdamaya"
  },
  {
    categoria: "infantil",
    categoriaLabel: "Convites Infantis",
    nome: "Convite Infinito",
    descricao: "Um convite digital com navegação contínua, visual moderno e apresentação dinâmica das informações da festa.",
    link: "https://convidadigital.shop/ana-cec-lia-8-anos"
  },
  {
    categoria: "infantil",
    categoriaLabel: "Convites Infantis",
    nome: "Convite em Vídeo Animado",
    descricao: "Um convite em vídeo com personagens, movimentos e elementos animados, desenvolvido de acordo com o tema da comemoração.",
    link: "https://convidadigital.shop/joaoguilherme"
  },
  {
    categoria: "infantil",
    categoriaLabel: "Convites Infantis",
    nome: "Convite Cinematográfico Infantil",
    descricao: "Uma experiência cinematográfica personalizada, com roteiro, animações, efeitos visuais e uma apresentação emocionante da celebração.",
    link: "https://convidadigital.shop/theo-1-aninho"
  },
  // ---------- CONVITES DE CASAMENTO ----------
  {
    categoria: "casamento",
    categoriaLabel: "Casamentos",
    nome: "Convite Cinematográfico Deluxe",
    descricao: "Uma experiência cinematográfica sofisticada, com abertura marcante, efeitos especiais e apresentação elegante da história e das informações do casamento.",
    link: "https://convidei.site/casamentoespecial"
  },
  {
    categoria: "casamento",
    categoriaLabel: "Casamentos",
    nome: "Convite Estendido",
    descricao: "Um convite digital completo, com mais espaço para apresentar informações, detalhes da cerimônia e orientações importantes aos convidados.",
    link: "https://convidadigital.shop/luziaeherton"
  },
  {
    categoria: "casamento",
    categoriaLabel: "Casamentos",
    nome: "Convite Estendido Musical",
    descricao: "Um convite digital completo e elegante, acompanhado de música para criar uma experiência mais emocionante e personalizada.",
    link: "https://convidadigital.shop/t-r"
  },
  // ---------- CONVITES PARA DEBUTANTES ----------
  {
    categoria: "debutante",
    categoriaLabel: "Debutantes",
    nome: "Debutante Essencial",
    descricao: "Um convite digital elegante e funcional, desenvolvido para apresentar as principais informações da festa de 15 anos de maneira delicada e sofisticada.",
    link: "https://convidadigital.shop/maria-eliza-15-anos"
  },
  {
    categoria: "debutante",
    categoriaLabel: "Debutantes",
    nome: "Debutante Cinematográfico",
    descricao: "Uma produção cinematográfica personalizada para festas de 15 anos, com roteiro, animações, efeitos especiais e uma apresentação emocionante.",
    link: "https://convidei.site/mirela15anos"
  },
  {
    categoria: "debutante",
    categoriaLabel: "Debutantes",
    nome: "Save the Date",
    descricao: "Um anúncio digital elegante para comunicar antecipadamente a data da celebração e criar expectativa entre os convidados.",
    link: "https://convidadigital.shop/dahmk6yoghs"
  }
];

/* ============================================================
   CONTATOS — EDITE AQUI OS DADOS DA MARCA
============================================================ */
const CONTATO = {
  whatsappNumero: "5584991474530",
  whatsappMensagem: "Olá! Tenho interesse em ser parceiro da Convida Digital.",
  instagram: "https://instagram.com/convidadigita_",
  email: "Digitalconvida1@gmail.com"
};

/* Ícones simples por categoria (SVG inline, sem dependências externas) */
const ICONES_CATEGORIA = {
  infantil: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4a3826" stroke-width="1.2"><path d="M12 3l1.5 3 3.3.3-2.5 2.3.7 3.3L12 10.3 9 11.9l.7-3.3-2.5-2.3 3.3-.3L12 3z"/><path d="M5 21c0-3 3-5 7-5s7 2 7 5"/></svg>`,
  casamento: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4a3826" stroke-width="1.2"><circle cx="8.5" cy="14" r="4"/><circle cx="15.5" cy="14" r="4"/></svg>`,
  debutante: `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#4a3826" stroke-width="1.2"><path d="M3 9l4 3 5-6 5 6 4-3-2 10H5L3 9z"/></svg>`
};

/* ============================================================
   RENDERIZAÇÃO DOS CARDS
============================================================ */
const gridConvites = document.getElementById('gridConvites');

function iniciais(nome){
  return nome.trim().charAt(0).toUpperCase();
}

function renderizarCards(filtro){
  gridConvites.innerHTML = "";
  const lista = filtro === "todos" ? CONVITES : CONVITES.filter(c => c.categoria === filtro);

  lista.forEach((convite, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.style.animationDelay = `${Math.min(index * 0.08, 0.6)}s`;

    card.innerHTML = `
      <div class="card-capa capa-${convite.categoria}" data-link="${convite.link}" data-nome="${convite.nome}">
        <div class="capa-conteudo">
          <div class="capa-icone">${ICONES_CATEGORIA[convite.categoria]}</div>
          <div class="capa-inicial">${iniciais(convite.nome)}</div>
          <div class="capa-selo">Convida Digital</div>
        </div>
        <div class="overlay-play">
          <div class="overlay-icone">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fffdf9" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </div>
        </div>
      </div>
      <div class="card-corpo">
        <span class="card-categoria">${convite.categoriaLabel}</span>
        <h3 class="card-nome">${convite.nome}</h3>
        <p class="card-desc">${convite.descricao}</p>
        <button class="card-botao" data-link="${convite.link}" data-nome="${convite.nome}">
          Ver modelo completo
          <svg width="14" height="10" viewBox="0 0 16 12" fill="none"><path d="M9.5 1L15 6L9.5 11M15 6H1" stroke="currentColor" stroke-width="1.4"/></svg>
        </button>
      </div>
    `;
    gridConvites.appendChild(card);
  });

  // liga os eventos de clique (capa e botão) para abrir o modal de preview
  gridConvites.querySelectorAll('.card-capa, .card-botao').forEach(el => {
    el.addEventListener('click', () => {
      abrirModal(el.dataset.link, el.dataset.nome);
    });
  });
}

/* ============================================================
   FILTROS POR CATEGORIA
============================================================ */
const filtroBotoes = document.querySelectorAll('.filtro-btn');
filtroBotoes.forEach(btn => {
  btn.addEventListener('click', () => {
    filtroBotoes.forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    renderizarCards(btn.dataset.filtro);
  });
});

renderizarCards('todos'); // renderização inicial

/* ============================================================
   MODAL DE PREVIEW (iframe com fallback elegante)
============================================================ */
const modalOverlay   = document.getElementById('modalOverlay');
const phoneTela      = document.getElementById('phoneTela');
const telaCarregando = document.getElementById('telaCarregando');
const telaFallback   = document.getElementById('telaFallback');
const btnAbrirConvite= document.getElementById('btnAbrirConvite');
const modalNovaAba   = document.getElementById('modalNovaAba');
const modalTitulo    = document.getElementById('modalTitulo');
const modalFechar    = document.getElementById('modalFechar');

let iframeAtivo = null;
let timeoutFallback = null;

function abrirModal(link, nome){
  modalTitulo.textContent = nome;
  btnAbrirConvite.href = link;
  modalNovaAba.href = link;

  // reset visual
  telaFallback.classList.remove('mostrar');
  telaCarregando.style.display = 'flex';

  // garante que nenhum outro convite fique carregado ao mesmo tempo
  if (iframeAtivo){ iframeAtivo.remove(); iframeAtivo = null; }
  clearTimeout(timeoutFallback);

  // cria o iframe somente agora (carregamento sob demanda, ao clicar)
  const iframe = document.createElement('iframe');
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('referrerpolicy', 'no-referrer');
  iframe.title = nome;

  iframe.addEventListener('load', () => {
    telaCarregando.style.display = 'none';
  });

  phoneTela.appendChild(iframe);
  iframeAtivo = iframe;
  iframe.src = link;

  // caso o site bloqueie incorporação por iframe (X-Frame-Options / CSP),
  // não há evento de erro confiável entre domínios — usamos um tempo limite
  // elegante para exibir a alternativa de abrir em nova página.
  timeoutFallback = setTimeout(() => {
    telaCarregando.style.display = 'none';
    telaFallback.classList.add('mostrar');
    if (iframeAtivo){ iframeAtivo.remove(); iframeAtivo = null; }
  }, 3800);

  modalOverlay.classList.add('ativo');
  document.body.style.overflow = 'hidden';
}

function fecharModal(){
  modalOverlay.classList.remove('ativo');
  document.body.style.overflow = '';
  clearTimeout(timeoutFallback);
  if (iframeAtivo){ iframeAtivo.remove(); iframeAtivo = null; }
  telaFallback.classList.remove('mostrar');
}

modalFechar.addEventListener('click', fecharModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) fecharModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') fecharModal();
});

/* ============================================================
   MENU RESPONSIVO
============================================================ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('aberto');
  navLinks.classList.toggle('aberto');
});
document.querySelectorAll('.fechar-menu').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('aberto');
    navLinks.classList.remove('aberto');
  });
});

/* ============================================================
   HEADER COM SOMBRA AO ROLAR
============================================================ */
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 20);
});

/* ============================================================
   LINKS DE CONTATO (WhatsApp / Instagram / E-mail)
============================================================ */
const linkWhatsapp = `https://wa.me/${CONTATO.whatsappNumero}?text=${encodeURIComponent(CONTATO.whatsappMensagem)}`;
document.getElementById('btnParceiro').href = linkWhatsapp;
document.getElementById('linkWhatsappFooter').href = linkWhatsapp;
document.getElementById('linkInstagram').href = CONTATO.instagram;
document.getElementById('linkEmail').href = `mailto:${CONTATO.email}`;
